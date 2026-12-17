<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Post;
use App\Models\Product;
use App\Models\Project;
use App\Models\Solution;
use App\Models\TeamMember;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

/**
 * Creating, editing and deleting content through the admin API.
 */
class AdminContentApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Sanctum::actingAs(User::factory()->create(['role' => 'editor']));
    }

    #[DataProvider('listEndpoints')]
    public function test_every_list_endpoint_answers(string $uri): void
    {
        $this->getJson($uri)->assertOk()->assertJsonStructure(['data']);
    }

    public static function listEndpoints(): array
    {
        return [
            'products' => ['/api/v1/admin/products'],
            'solutions' => ['/api/v1/admin/solutions'],
            'projects' => ['/api/v1/admin/projects'],
            'posts' => ['/api/v1/admin/posts'],
            'categories' => ['/api/v1/admin/categories'],
            'team' => ['/api/v1/admin/team'],
        ];
    }

    public function test_a_product_can_be_created_edited_and_deleted(): void
    {
        $category = Category::factory()->create(['kind' => 'product', 'name' => 'Power Backup']);

        $created = $this->postJson('/api/v1/admin/products', [
            'name' => 'Itel Power Tank 5kWh',
            'category_id' => $category->id,
            'variant' => '5kWh / 51.2V',
            'description' => 'Wall-mounted lithium storage.',
            'price' => 'Price on request',
            'is_published' => true,
            'is_featured' => true,
        ])->assertCreated()->assertJsonPath('data.name', 'Itel Power Tank 5kWh');

        $id = $created->json('data.id');
        $product = Product::findOrFail($id);

        $this->assertSame('itel-power-tank-5kwh', $product->slug);
        $this->assertSame('Power Backup', $created->json('data.category'));
        $this->assertTrue($product->is_featured);

        $this->putJson("/api/v1/admin/products/{$id}", [
            'name' => 'Itel Power Tank 10kWh',
            'price' => 'KES 000,000',
            'is_published' => false,
        ])->assertOk()->assertJsonPath('data.isPublished', false);

        $product->refresh();
        $this->assertSame('Itel Power Tank 10kWh', $product->name);
        $this->assertFalse($product->is_published);

        $this->deleteJson("/api/v1/admin/products/{$id}")->assertOk();
        $this->assertNull(Product::find($id));
    }

    public function test_a_product_needs_a_name(): void
    {
        $this->postJson('/api/v1/admin/products', ['price' => 'Price on request'])
            ->assertStatus(422)
            ->assertJsonValidationErrors('name');

        $this->assertSame(0, Product::count());
    }

    public function test_a_product_cannot_join_a_category_that_does_not_exist(): void
    {
        $this->postJson('/api/v1/admin/products', [
            'name' => 'Orphan',
            'category_id' => 9999,
        ])->assertStatus(422)->assertJsonValidationErrors('category_id');
    }

    public function test_slugs_do_not_collide(): void
    {
        foreach (range(1, 3) as $ignored) {
            $this->postJson('/api/v1/admin/products', ['name' => 'Solar Fridge'])->assertCreated();
        }

        $this->assertSame(
            ['solar-fridge', 'solar-fridge-2', 'solar-fridge-3'],
            Product::orderBy('id')->pluck('slug')->all(),
        );
    }

    public function test_a_solution_round_trips(): void
    {
        $created = $this->postJson('/api/v1/admin/solutions', [
            'title' => 'Cold Rooms & Market Storage',
            'blurb' => 'Solar-powered cold storage for markets.',
            'href' => '/cold-rooms',
            'is_published' => true,
        ])->assertCreated();

        $id = $created->json('data.id');
        $this->assertSame('cold-rooms-market-storage', Solution::find($id)->slug);

        $this->putJson("/api/v1/admin/solutions/{$id}", [
            'title' => 'Cold Rooms & Market Storage',
            'href' => '/cold-rooms',
            'blurb' => 'Shared cold storage, priced per crate.',
            'is_published' => true,
        ])->assertOk()->assertJsonPath('data.blurb', 'Shared cold storage, priced per crate.');

        $this->deleteJson("/api/v1/admin/solutions/{$id}")->assertOk();
        $this->assertSame(0, Solution::count());
    }

    public function test_a_project_round_trips(): void
    {
        $created = $this->postJson('/api/v1/admin/projects', [
            'title' => 'Gikomba Market Cold Room',
            'location' => 'Nairobi',
            'spec' => '3 x 20ft, 2-8°C',
            'is_published' => true,
        ])->assertCreated();

        $id = $created->json('data.id');

        $this->putJson("/api/v1/admin/projects/{$id}", [
            'title' => 'Gikomba Market Cold Room',
            'location' => 'Gikomba, Nairobi',
            'is_published' => true,
        ])->assertOk()->assertJsonPath('data.location', 'Gikomba, Nairobi');

        $this->deleteJson("/api/v1/admin/projects/{$id}")->assertOk();
        $this->assertSame(0, Project::count());
    }

    public function test_a_post_starts_as_a_draft_and_publish_now_dates_it(): void
    {
        $created = $this->postJson('/api/v1/admin/posts', [
            'title' => 'Chagika opens cold storage in Gikomba',
            'excerpt' => 'Traders can now keep stock overnight.',
        ])->assertCreated()->assertJsonPath('data.isPublished', false);

        $id = $created->json('data.id');
        $this->assertNull(Post::find($id)->published_at);

        $this->putJson("/api/v1/admin/posts/{$id}", [
            'title' => 'Chagika opens cold storage in Gikomba',
            'publish_now' => true,
        ])->assertOk()->assertJsonPath('data.isPublished', true);

        $this->assertNotNull(Post::find($id)->published_at);
    }

    public function test_a_post_can_be_scheduled_ahead(): void
    {
        $created = $this->postJson('/api/v1/admin/posts', [
            'title' => 'Not yet',
            'published_at' => now()->addWeek()->format('Y-m-d\TH:i'),
        ])->assertCreated();

        // Dated, but not live: the public API must not show it.
        $this->assertFalse($created->json('data.isPublished'));
        $this->assertSame(0, Post::published()->count());
    }

    public function test_a_team_member_round_trips(): void
    {
        $created = $this->postJson('/api/v1/admin/team', [
            'name' => 'Grace Njeri',
            'role' => 'Cold chain lead',
            'dept' => 'Operations',
            'is_published' => true,
        ])->assertCreated();

        $id = $created->json('data.id');

        $this->getJson('/api/v1/admin/team')
            ->assertOk()
            ->assertJsonPath('meta.departments', ['Operations']);

        $this->deleteJson("/api/v1/admin/team/{$id}")->assertOk();
        $this->assertSame(0, TeamMember::count());
    }

    public function test_categories_are_unique_per_kind_not_globally(): void
    {
        $this->postJson('/api/v1/admin/categories', ['kind' => 'product', 'name' => 'Storage'])
            ->assertCreated()
            ->assertJsonPath('data.slug', 'storage');

        // A project category may reuse the slug; a second product one may not.
        $this->postJson('/api/v1/admin/categories', ['kind' => 'project', 'name' => 'Storage'])
            ->assertCreated()
            ->assertJsonPath('data.slug', 'storage');

        $this->postJson('/api/v1/admin/categories', ['kind' => 'product', 'name' => 'Storage'])
            ->assertCreated()
            ->assertJsonPath('data.slug', 'storage-2');
    }

    public function test_an_invented_category_kind_is_rejected(): void
    {
        $this->postJson('/api/v1/admin/categories', ['kind' => 'invented', 'name' => 'Nope'])
            ->assertStatus(422)
            ->assertJsonValidationErrors('kind');
    }

    public function test_deleting_a_category_leaves_its_products_alone(): void
    {
        $category = Category::factory()->create(['kind' => 'product']);
        $product = Product::factory()->create(['category_id' => $category->id]);

        $this->deleteJson("/api/v1/admin/categories/{$category->id}")->assertOk();

        $this->assertNotNull($product->fresh());
        $this->assertNull($product->fresh()->category_id);
    }

    public function test_an_image_upload_returns_a_stored_path(): void
    {
        Storage::fake('public');

        $response = $this->postJson('/api/v1/admin/uploads', [
            'file' => UploadedFile::fake()->image('Cold Room Front.jpg'),
            'folder' => 'products',
        ])->assertCreated();

        $path = $response->json('data.path');

        $this->assertStringStartsWith('/storage/uploads/products/cold-room-front-', $path);
        Storage::disk('public')->assertExists(str_replace('/storage/', '', $path));
    }

    public function test_an_upload_must_name_a_known_folder(): void
    {
        Storage::fake('public');

        $this->postJson('/api/v1/admin/uploads', [
            'file' => UploadedFile::fake()->image('x.jpg'),
            'folder' => '../../etc',
        ])->assertStatus(422)->assertJsonValidationErrors('folder');
    }

    public function test_replacing_a_picture_removes_the_file_it_replaced(): void
    {
        Storage::fake('public');

        $first = $this->postJson('/api/v1/admin/uploads', [
            'file' => UploadedFile::fake()->image('first.jpg'),
            'folder' => 'products',
        ])->json('data.path');

        $product = $this->postJson('/api/v1/admin/products', [
            'name' => 'Solar Chest Freezer',
            'image' => $first,
        ])->json('data');

        $second = $this->postJson('/api/v1/admin/uploads', [
            'file' => UploadedFile::fake()->image('second.jpg'),
            'folder' => 'products',
        ])->json('data.path');

        $this->putJson("/api/v1/admin/products/{$product['id']}", [
            'name' => 'Solar Chest Freezer',
            'image' => $second,
        ])->assertOk();

        Storage::disk('public')->assertMissing(str_replace('/storage/', '', $first));
        Storage::disk('public')->assertExists(str_replace('/storage/', '', $second));
    }

    public function test_the_sites_own_photography_is_never_deleted(): void
    {
        Storage::fake('public');

        $product = $this->postJson('/api/v1/admin/products', [
            'name' => 'Solar Fridge',
            'image' => '/images/product-solar-fridge.jpg',
        ])->json('data');

        // Stored verbatim, and offered to the admin as a URL on the site.
        $this->assertSame('/images/product-solar-fridge.jpg', $product['image']);
        $this->assertStringEndsWith('/images/product-solar-fridge.jpg', $product['imageUrl']);

        $this->deleteJson("/api/v1/admin/products/{$product['id']}")->assertOk();

        // Nothing was removed from our own disk, because it was never ours.
        $this->assertEmpty(Storage::disk('public')->allFiles());
    }

    public function test_drafts_stay_out_of_the_public_api(): void
    {
        $this->postJson('/api/v1/admin/products', [
            'name' => 'Still A Draft',
            'is_published' => false,
        ])->assertCreated();

        $this->getJson('/api/v1/products')->assertOk()->assertJsonCount(0, 'data');
    }
}
