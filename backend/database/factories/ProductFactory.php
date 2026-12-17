<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<Product> */
class ProductFactory extends Factory
{
    protected $model = Product::class;

    public function definition(): array
    {
        $name = Str::title($this->faker->unique()->words(3, true));

        return [
            'category_id' => null,
            'name' => $name,
            'slug' => Str::slug($name),
            'variant' => null,
            'description' => $this->faker->sentence(),
            'price' => 'Price on request',
            'image' => null,
            'is_featured' => false,
            'is_published' => true,
            'position' => 0,
        ];
    }

    public function draft(): static
    {
        return $this->state(fn () => ['is_published' => false]);
    }
}
