<?php

namespace Tests\Feature;

use App\Models\Setting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

/** Site settings and who may sign in — both administrator-only. */
class AdminSettingsAndUsersApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Sanctum::actingAs(User::factory()->create(['role' => 'admin']));
    }

    public function test_settings_are_grouped_and_saved(): void
    {
        Setting::create([
            'key' => 'contact_email',
            'group' => 'Contact',
            'label' => 'Email address',
            'type' => 'email',
            'value' => 'old@chagika.co.ke',
            'position' => 1,
        ]);

        $this->getJson('/api/v1/admin/settings')
            ->assertOk()
            ->assertJsonPath('data.0.key', 'contact_email')
            ->assertJsonPath('data.0.group', 'Contact');

        $this->putJson('/api/v1/admin/settings', [
            'values' => ['contact_email' => 'hello@chagika.co.ke'],
        ])->assertOk();

        $this->assertSame('hello@chagika.co.ke', Setting::get('contact_email'));
    }

    public function test_a_typed_setting_is_validated(): void
    {
        Setting::create([
            'key' => 'contact_email',
            'group' => 'Contact',
            'label' => 'Email address',
            'type' => 'email',
            'value' => 'good@chagika.co.ke',
            'position' => 1,
        ]);

        $this->putJson('/api/v1/admin/settings', [
            'values' => ['contact_email' => 'not-an-email'],
        ])->assertStatus(422);

        $this->assertSame('good@chagika.co.ke', Setting::get('contact_email'));
    }

    public function test_an_unknown_setting_key_is_ignored_rather_than_created(): void
    {
        $this->putJson('/api/v1/admin/settings', [
            'values' => ['nothing_like_this' => 'x'],
        ])->assertOk();

        $this->assertSame(0, Setting::where('key', 'nothing_like_this')->count());
    }

    public function test_an_account_can_be_created(): void
    {
        $this->postJson('/api/v1/admin/users', [
            'name' => 'Grace Njeri',
            'email' => 'grace@chagika.co.ke',
            'role' => 'editor',
            'password' => 'a-long-enough-password',
            'password_confirmation' => 'a-long-enough-password',
        ])->assertCreated()->assertJsonPath('data.roleLabel', 'Editor');

        $this->assertSame(1, User::where('email', 'grace@chagika.co.ke')->count());
    }

    public function test_a_short_password_is_refused(): void
    {
        $this->postJson('/api/v1/admin/users', [
            'name' => 'Grace Njeri',
            'email' => 'grace@chagika.co.ke',
            'role' => 'editor',
            'password' => 'short',
            'password_confirmation' => 'short',
        ])->assertStatus(422)->assertJsonValidationErrors('password');
    }

    public function test_an_account_keeps_its_password_when_the_field_is_left_blank(): void
    {
        $user = User::factory()->create([
            'email' => 'grace@chagika.co.ke',
            'password' => 'a-long-enough-password',
            'role' => 'editor',
        ]);

        $before = $user->password;

        $this->putJson("/api/v1/admin/users/{$user->id}", [
            'name' => 'Grace W. Njeri',
            'email' => 'grace@chagika.co.ke',
            'role' => 'editor',
        ])->assertOk();

        $user->refresh();

        $this->assertSame('Grace W. Njeri', $user->name);
        $this->assertSame($before, $user->password);
    }

    public function test_the_last_administrator_cannot_demote_themselves(): void
    {
        $admin = User::where('role', 'admin')->sole();

        $this->putJson("/api/v1/admin/users/{$admin->id}", [
            'name' => $admin->name,
            'email' => $admin->email,
            'role' => 'editor',
        ])->assertStatus(422)->assertJsonValidationErrors('role');

        $this->assertTrue($admin->fresh()->isAdmin());
    }

    public function test_an_administrator_cannot_delete_their_own_account(): void
    {
        $admin = User::where('role', 'admin')->sole();

        $this->deleteJson("/api/v1/admin/users/{$admin->id}")
            ->assertStatus(422)
            ->assertJsonValidationErrors('user');

        $this->assertNotNull($admin->fresh());
    }

    public function test_another_account_can_be_deleted(): void
    {
        $other = User::factory()->create(['role' => 'editor']);

        $this->deleteJson("/api/v1/admin/users/{$other->id}")->assertOk();

        $this->assertNull(User::find($other->id));
    }

    public function test_the_signed_in_editor_can_change_their_own_details(): void
    {
        $user = User::factory()->create([
            'email' => 'grace@chagika.co.ke',
            'password' => 'a-long-enough-password',
            'role' => 'editor',
        ]);

        Sanctum::actingAs($user);

        $this->putJson('/api/v1/admin/profile', [
            'name' => 'Grace Njeri',
            'email' => 'g.njeri@chagika.co.ke',
        ])->assertOk()->assertJsonPath('data.email', 'g.njeri@chagika.co.ke');

        $this->putJson('/api/v1/admin/profile/password', [
            'current_password' => 'a-long-enough-password',
            'password' => 'another-long-password',
            'password_confirmation' => 'another-long-password',
        ])->assertOk();

        $this->assertTrue(
            \Illuminate\Support\Facades\Hash::check('another-long-password', $user->fresh()->password)
        );
    }

    public function test_changing_a_password_needs_the_current_one(): void
    {
        $user = User::factory()->create([
            'password' => 'a-long-enough-password',
            'role' => 'editor',
        ]);

        Sanctum::actingAs($user);

        $this->putJson('/api/v1/admin/profile/password', [
            'current_password' => 'not-it',
            'password' => 'another-long-password',
            'password_confirmation' => 'another-long-password',
        ])->assertStatus(422)->assertJsonValidationErrors('current_password');
    }
}
