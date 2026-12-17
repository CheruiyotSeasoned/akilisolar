<?php

namespace Tests\Feature;

use App\Models\Enquiry;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class EnquiryApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_site_can_submit_an_enquiry(): void
    {
        $this->postJson('/api/v1/enquiries', [
            'name' => 'Mercy Wanjiru',
            'email' => 'mercy@example.com',
            'phone' => '+254700000000',
            'service' => 'Cold Room / Market Storage',
            'location' => 'Gikomba, Nairobi',
            'message' => 'We need shared cold storage for about 40 traders.',
        ])->assertCreated()->assertJsonStructure(['message', 'data' => ['id']]);

        $enquiry = Enquiry::firstOrFail();

        $this->assertSame('Mercy Wanjiru', $enquiry->name);
        $this->assertSame('Cold Room / Market Storage', $enquiry->service);
        $this->assertSame('new', $enquiry->status);
        $this->assertSame('website', $enquiry->source);
        $this->assertNull($enquiry->read_at);
    }

    public function test_a_name_is_required(): void
    {
        $this->postJson('/api/v1/enquiries', ['email' => 'nobody@example.com'])
            ->assertStatus(422)
            ->assertJsonValidationErrors('name');

        $this->assertSame(0, Enquiry::count());
    }

    public function test_some_way_to_reply_is_required(): void
    {
        $this->postJson('/api/v1/enquiries', ['name' => 'No Contact Details'])
            ->assertStatus(422)
            ->assertJsonValidationErrors('email');

        $this->assertSame(0, Enquiry::count());
    }

    public function test_a_phone_number_alone_is_enough(): void
    {
        $this->postJson('/api/v1/enquiries', [
            'name' => 'Peter Otieno',
            'phone' => '+254711111111',
        ])->assertCreated();

        $this->assertSame(1, Enquiry::count());
    }

    public function test_the_honeypot_silently_drops_bots(): void
    {
        $this->postJson('/api/v1/enquiries', [
            'name' => 'Spam Bot',
            'email' => 'bot@example.com',
            'website' => 'http://spam.example',
        ])->assertCreated();

        // Reported as success, but nothing was stored.
        $this->assertSame(0, Enquiry::count());
    }

    public function test_submissions_are_rate_limited(): void
    {
        foreach (range(1, 12) as $i) {
            $this->postJson('/api/v1/enquiries', [
                'name' => "Sender {$i}",
                'phone' => '+254700000000',
            ])->assertCreated();
        }

        $this->postJson('/api/v1/enquiries', [
            'name' => 'One Too Many',
            'phone' => '+254700000000',
        ])->assertStatus(429);
    }
}
