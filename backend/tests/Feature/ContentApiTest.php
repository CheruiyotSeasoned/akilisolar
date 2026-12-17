<?php

namespace Tests\Feature;

use App\Models\Enquiry;
use App\Models\Post;
use App\Models\Product;
use App\Models\Setting;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ContentApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(DatabaseSeeder::class);
    }

    public function test_the_api_is_open_without_signing_in(): void
    {
        $this->getJson('/api/v1/products')->assertOk();
    }

    public function test_products_include_the_new_lines(): void
    {
        $names = collect($this->getJson('/api/v1/products')->json('data'))->pluck('name');

        $this->assertContains('Chagika Market Cold Room', $names);
        $this->assertContains('Itel Power Go', $names);
        $this->assertContains('Itel Power Tanks', $names);
        $this->assertContains('Solar Chest Freezer', $names);
        $this->assertContains('Solar Fridge', $names);
    }

    public function test_products_can_be_filtered_by_category_and_featured(): void
    {
        $backup = collect($this->getJson('/api/v1/products?category=power-backup')->json('data'));

        $this->assertCount(2, $backup);
        $this->assertEqualsCanonicalizing(
            ['Itel Power Go', 'Itel Power Tanks'],
            $backup->pluck('name')->all(),
        );

        $featured = $this->getJson('/api/v1/products?featured=1')->json('data');

        $this->assertNotEmpty($featured);
        foreach ($featured as $product) {
            $this->assertTrue($product['featured']);
        }
    }

    public function test_unpublished_products_are_withheld(): void
    {
        Product::where('slug', 'itel-power-go')->update(['is_published' => false]);

        $names = collect($this->getJson('/api/v1/products')->json('data'))->pluck('name');

        $this->assertNotContains('Itel Power Go', $names);
    }

    public function test_solutions_projects_team_and_categories_respond(): void
    {
        $solutions = collect($this->getJson('/api/v1/solutions')->json('data'));
        $this->assertContains('/cold-rooms', $solutions->pluck('href'));
        $this->assertContains('/power-backup', $solutions->pluck('href'));
        $this->assertContains('/appliances', $solutions->pluck('href'));

        $this->getJson('/api/v1/projects')->assertOk()->assertJsonStructure([
            'data' => [['slug', 'title', 'location', 'spec', 'category', 'image']],
        ]);

        $this->getJson('/api/v1/team')->assertOk()->assertJsonStructure([
            'data' => [['slug', 'name', 'role', 'dept', 'bio']],
        ]);

        $this->getJson('/api/v1/categories?kind=product')->assertOk();
    }

    public function test_only_published_posts_are_served(): void
    {
        Post::query()->update(['published_at' => null]);
        Post::first()->update(['published_at' => now()->subDay()]);

        $this->getJson('/api/v1/posts')->assertOk()->assertJsonCount(1, 'data');
    }

    public function test_a_scheduled_post_is_not_served_yet(): void
    {
        Post::query()->update(['published_at' => now()->addWeek()]);

        $this->getJson('/api/v1/posts')->assertOk()->assertJsonCount(0, 'data');
    }

    public function test_a_single_post_can_be_fetched_by_slug(): void
    {
        $post = Post::published()->first();

        $this->getJson("/api/v1/posts/{$post->slug}")
            ->assertOk()
            ->assertJsonPath('data.title', $post->title);

        $this->getJson('/api/v1/posts/not-a-real-post')->assertNotFound();
    }

    public function test_settings_are_served_as_a_map(): void
    {
        $data = $this->getJson('/api/v1/settings')->assertOk()->json('data');

        $this->assertSame('Chagika', $data['company.name']);
        $this->assertArrayHasKey('contact.phone', $data);
    }

    public function test_a_setting_change_busts_the_cache(): void
    {
        $this->getJson('/api/v1/settings');

        Setting::where('key', 'company.name')->first()->update(['value' => 'Chagika Energy']);

        $this->assertSame(
            'Chagika Energy',
            $this->getJson('/api/v1/settings')->json('data.company\.name')
                ?? $this->getJson('/api/v1/settings')->json('data')['company.name'],
        );
    }
}
