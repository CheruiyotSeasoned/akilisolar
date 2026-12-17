<?php

namespace Tests\Feature;

use App\Models\Enquiry;
use App\Models\Post;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class AdminDashboardApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Sanctum::actingAs(User::factory()->create(['role' => 'editor']));
    }

    public function test_the_dashboard_counts_what_is_there(): void
    {
        Enquiry::factory()->count(2)->create(['status' => 'new']);
        Product::factory()->count(3)->create();
        Product::factory()->draft()->create();

        $response = $this->getJson('/api/v1/admin/dashboard')->assertOk();

        $stats = collect($response->json('data.stats'))->keyBy('key');

        $this->assertSame(2, $stats['enquiries-new']['value']);
        $this->assertSame(4, $stats['products']['value']);
        $this->assertSame('3 published', $stats['products']['hint']);
        $this->assertSame(1, $response->json('data.drafts.products'));
    }

    public function test_the_trend_covers_a_fortnight_oldest_first(): void
    {
        Enquiry::factory()->create();

        $trend = $this->getJson('/api/v1/admin/dashboard')->json('data.trend');

        $this->assertCount(14, $trend);
        $this->assertSame(now()->subDays(13)->format('D j M'), $trend[0]['date']);
        $this->assertSame(now()->format('D j M'), $trend[13]['date']);
        $this->assertSame(1, $trend[13]['count']);
    }

    public function test_the_dashboard_lists_the_most_recent_enquiries(): void
    {
        Enquiry::factory()->count(10)->create();

        $recent = $this->getJson('/api/v1/admin/dashboard')->json('data.recent');

        $this->assertCount(8, $recent);
        $this->assertArrayHasKey('statusLabel', $recent[0]);
    }

    public function test_draft_posts_are_counted_as_drafts(): void
    {
        Post::create(['title' => 'Draft', 'slug' => 'draft']);
        Post::create(['title' => 'Live', 'slug' => 'live', 'published_at' => now()->subDay()]);

        $this->getJson('/api/v1/admin/dashboard')
            ->assertOk()
            ->assertJsonPath('data.drafts.posts', 1);
    }
}
