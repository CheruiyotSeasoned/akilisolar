<?php

namespace Tests\Feature;

use App\Models\Enquiry;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

/** The sales inbox: filtering, the pipeline, read state and the CSV. */
class AdminEnquiryApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Sanctum::actingAs(User::factory()->create(['role' => 'editor']));
    }

    public function test_the_inbox_lists_enquiries_with_its_counts(): void
    {
        Enquiry::factory()->count(3)->create(['status' => 'new']);
        Enquiry::factory()->create(['status' => 'won', 'read_at' => now()]);

        $this->getJson('/api/v1/admin/enquiries')
            ->assertOk()
            ->assertJsonCount(4, 'data')
            ->assertJsonPath('meta.unread', 3)
            ->assertJsonPath('meta.counts.new', 3)
            ->assertJsonPath('meta.counts.won', 1);
    }

    public function test_the_inbox_can_be_searched(): void
    {
        Enquiry::factory()->create(['name' => 'Mercy Wanjiru']);
        Enquiry::factory()->create(['name' => 'Peter Otieno']);

        $this->getJson('/api/v1/admin/enquiries?q=mercy')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.name', 'Mercy Wanjiru');
    }

    public function test_the_inbox_can_be_filtered_by_status_and_read_state(): void
    {
        Enquiry::factory()->create(['status' => 'quoted', 'read_at' => now()]);
        Enquiry::factory()->create(['status' => 'new']);

        $this->getJson('/api/v1/admin/enquiries?status=quoted')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.status', 'quoted');

        $this->getJson('/api/v1/admin/enquiries?unread=1')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.status', 'new');
    }

    public function test_opening_an_enquiry_marks_it_read(): void
    {
        $enquiry = Enquiry::factory()->create();
        $this->assertNull($enquiry->read_at);

        $this->getJson("/api/v1/admin/enquiries/{$enquiry->id}")
            ->assertOk()
            ->assertJsonPath('data.isRead', true);

        $this->assertNotNull($enquiry->fresh()->read_at);
    }

    public function test_the_unread_count_endpoint_feeds_the_sidebar_badge(): void
    {
        Enquiry::factory()->count(2)->create();

        $this->getJson('/api/v1/admin/enquiries/unread-count')
            ->assertOk()
            ->assertJsonPath('data.unread', 2);
    }

    public function test_the_team_can_move_an_enquiry_through_the_pipeline(): void
    {
        $enquiry = Enquiry::factory()->create();

        $this->putJson("/api/v1/admin/enquiries/{$enquiry->id}", [
            'status' => 'quoted',
            'notes' => 'Quote sent 16 Dec for a 3-door cold room.',
        ])->assertOk()->assertJsonPath('data.statusLabel', 'Quoted');

        $enquiry->refresh();

        $this->assertSame('quoted', $enquiry->status);
        $this->assertStringContainsString('3-door cold room', $enquiry->notes);
    }

    public function test_an_unknown_status_is_rejected(): void
    {
        $enquiry = Enquiry::factory()->create(['status' => 'new']);

        $this->putJson("/api/v1/admin/enquiries/{$enquiry->id}", ['status' => 'invented'])
            ->assertStatus(422)
            ->assertJsonValidationErrors('status');

        $this->assertSame('new', $enquiry->fresh()->status);
    }

    public function test_an_enquiry_can_be_deleted(): void
    {
        $enquiry = Enquiry::factory()->create();

        $this->deleteJson("/api/v1/admin/enquiries/{$enquiry->id}")->assertOk();

        $this->assertSame(0, Enquiry::count());
    }

    public function test_enquiries_export_as_csv(): void
    {
        Enquiry::factory()->create([
            'name' => 'Mercy Wanjiru',
            'service' => 'Cold Room / Market Storage',
        ]);

        $response = $this->get('/api/v1/admin/enquiries/export');

        $response->assertOk();
        $this->assertStringStartsWith('text/csv', $response->headers->get('Content-Type'));

        $csv = $response->streamedContent();

        $this->assertStringContainsString('Received,Name,Email', $csv);
        $this->assertStringContainsString('Mercy Wanjiru', $csv);
    }

    public function test_the_export_honours_the_status_filter(): void
    {
        Enquiry::factory()->create(['name' => 'Kept', 'status' => 'won']);
        Enquiry::factory()->create(['name' => 'Filtered Out', 'status' => 'new']);

        $csv = $this->get('/api/v1/admin/enquiries/export?status=won')->streamedContent();

        $this->assertStringContainsString('Kept', $csv);
        $this->assertStringNotContainsString('Filtered Out', $csv);
    }
}
