<?php

namespace Database\Factories;

use App\Models\Enquiry;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<Enquiry> */
class EnquiryFactory extends Factory
{
    protected $model = Enquiry::class;

    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->safeEmail(),
            'phone' => '+2547'.fake()->numerify('########'),
            'service' => fake()->randomElement([
                'Cold Room / Market Storage',
                'Power Backup (Itel Power Go / Power Tanks)',
                'Solar Appliances (Fridge / Freezer)',
                'Full Solar Backup (Lithium)',
            ]),
            'location' => fake()->randomElement(['Nairobi', 'Kiambu', 'Thika', 'Mombasa Road']),
            'message' => fake()->paragraph(),
            'source' => 'website',
            'status' => 'new',
        ];
    }

    public function read(): static
    {
        return $this->state(fn () => ['read_at' => now()]);
    }
}
