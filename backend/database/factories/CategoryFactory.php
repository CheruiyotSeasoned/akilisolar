<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<Category> */
class CategoryFactory extends Factory
{
    protected $model = Category::class;

    public function definition(): array
    {
        $name = $this->faker->unique()->words(2, true);

        return [
            'kind' => 'product',
            'name' => Str::title($name),
            'slug' => Str::slug($name),
            'body' => null,
            'position' => 0,
            'is_published' => true,
        ];
    }
}
