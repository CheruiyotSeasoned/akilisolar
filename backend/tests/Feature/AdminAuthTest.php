<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\RateLimiter;
use Laravel\Sanctum\Sanctum;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

/**
 * Signing in, and who is allowed through each door. The admin screens live in
 * the Next.js app and hold the token this returns.
 */
class AdminAuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_correct_credentials_return_a_token(): void
    {
        $user = User::factory()->create([
            'email' => 'editor@chagika.co.ke',
            'password' => 'a-long-enough-password',
            'role' => 'editor',
        ]);

        $response = $this->postJson('/api/v1/auth/login', [
            'email' => 'editor@chagika.co.ke',
            'password' => 'a-long-enough-password',
        ])->assertOk()->assertJsonStructure([
            'data' => ['token', 'expiresAt', 'user' => ['id', 'name', 'email', 'role']],
        ]);

        $this->assertNotEmpty($response->json('data.token'));
        $this->assertSame('editor', $response->json('data.user.role'));
        $this->assertNotNull($user->fresh()->last_login_at);
    }

    public function test_the_token_opens_the_admin(): void
    {
        User::factory()->create([
            'email' => 'editor@chagika.co.ke',
            'password' => 'a-long-enough-password',
        ]);

        $token = $this->postJson('/api/v1/auth/login', [
            'email' => 'editor@chagika.co.ke',
            'password' => 'a-long-enough-password',
        ])->json('data.token');

        $this->withToken($token)
            ->getJson('/api/v1/auth/me')
            ->assertOk()
            ->assertJsonPath('data.email', 'editor@chagika.co.ke');
    }

    public function test_a_wrong_password_is_rejected(): void
    {
        User::factory()->create([
            'email' => 'editor@chagika.co.ke',
            'password' => 'a-long-enough-password',
        ]);

        $this->postJson('/api/v1/auth/login', [
            'email' => 'editor@chagika.co.ke',
            'password' => 'not-the-password',
        ])->assertStatus(422)->assertJsonValidationErrors('email');
    }

    public function test_an_unknown_email_is_rejected(): void
    {
        $this->postJson('/api/v1/auth/login', [
            'email' => 'nobody@chagika.co.ke',
            'password' => 'a-long-enough-password',
        ])->assertStatus(422)->assertJsonValidationErrors('email');
    }

    public function test_guessing_is_throttled_after_five_attempts(): void
    {
        RateLimiter::clear('login:editor@chagika.co.ke|127.0.0.1');

        User::factory()->create([
            'email' => 'editor@chagika.co.ke',
            'password' => 'a-long-enough-password',
        ]);

        foreach (range(1, 5) as $ignored) {
            $this->postJson('/api/v1/auth/login', [
                'email' => 'editor@chagika.co.ke',
                'password' => 'wrong',
            ])->assertStatus(422);
        }

        // Even the right password is refused once the limiter has tripped.
        $this->postJson('/api/v1/auth/login', [
            'email' => 'editor@chagika.co.ke',
            'password' => 'a-long-enough-password',
        ])->assertStatus(422)->assertJsonValidationErrors('email');
    }

    public function test_signing_out_revokes_the_token(): void
    {
        User::factory()->create([
            'email' => 'editor@chagika.co.ke',
            'password' => 'a-long-enough-password',
        ]);

        $token = $this->postJson('/api/v1/auth/login', [
            'email' => 'editor@chagika.co.ke',
            'password' => 'a-long-enough-password',
        ])->json('data.token');

        $this->withToken($token)->postJson('/api/v1/auth/logout')->assertOk();

        // Both requests share one application instance here, and the guard
        // memoises whoever it resolved first; a real second request would not.
        $this->app['auth']->forgetGuards();

        $this->withToken($token)->getJson('/api/v1/auth/me')->assertUnauthorized();
    }

    #[DataProvider('guardedEndpoints')]
    public function test_the_admin_needs_a_token(string $method, string $uri): void
    {
        $this->json($method, $uri)->assertUnauthorized();
    }

    public static function guardedEndpoints(): array
    {
        return [
            'dashboard' => ['get', '/api/v1/admin/dashboard'],
            'enquiries' => ['get', '/api/v1/admin/enquiries'],
            'products' => ['get', '/api/v1/admin/products'],
            'create a product' => ['post', '/api/v1/admin/products'],
            'solutions' => ['get', '/api/v1/admin/solutions'],
            'projects' => ['get', '/api/v1/admin/projects'],
            'posts' => ['get', '/api/v1/admin/posts'],
            'categories' => ['get', '/api/v1/admin/categories'],
            'team' => ['get', '/api/v1/admin/team'],
            'settings' => ['get', '/api/v1/admin/settings'],
            'users' => ['get', '/api/v1/admin/users'],
            'uploads' => ['post', '/api/v1/admin/uploads'],
            'me' => ['get', '/api/v1/auth/me'],
        ];
    }

    public function test_a_browser_that_does_not_ask_for_json_still_gets_a_clean_401(): void
    {
        // There is no login page to redirect to — this app is an API. Asking
        // for HTML must still produce 401 JSON rather than a 500.
        $response = $this->get('/api/v1/admin/products', ['Accept' => 'text/html']);

        $response->assertUnauthorized();
        $this->assertStringStartsWith('application/json', $response->headers->get('Content-Type'));
    }

    #[DataProvider('adminOnlyEndpoints')]
    public function test_editors_are_kept_out_of_the_admin_only_endpoints(string $method, string $uri): void
    {
        Sanctum::actingAs(User::factory()->create(['role' => 'editor']));

        $this->json($method, $uri)->assertForbidden();
    }

    public static function adminOnlyEndpoints(): array
    {
        return [
            'read settings' => ['get', '/api/v1/admin/settings'],
            'write settings' => ['put', '/api/v1/admin/settings'],
            'list users' => ['get', '/api/v1/admin/users'],
            'create a user' => ['post', '/api/v1/admin/users'],
        ];
    }

    public function test_an_editor_may_still_use_the_content_endpoints(): void
    {
        Sanctum::actingAs(User::factory()->create(['role' => 'editor']));

        $this->getJson('/api/v1/admin/dashboard')->assertOk();
        $this->getJson('/api/v1/admin/products')->assertOk();
        $this->getJson('/api/v1/admin/enquiries')->assertOk();
    }

    public function test_an_administrator_reaches_settings_and_users(): void
    {
        Sanctum::actingAs(User::factory()->create(['role' => 'admin']));

        $this->getJson('/api/v1/admin/settings')->assertOk();
        $this->getJson('/api/v1/admin/users')->assertOk();
    }
}
