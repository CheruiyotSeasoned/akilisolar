<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Post;
use Illuminate\Database\Seeder;

class PostSeeder extends Seeder
{
    public function run(): void
    {
        $categories = Category::kind('post')->pluck('id', 'slug');

        $posts = [
            [
                'title' => 'Intersolar',
                'label' => 'Nairobi Convention',
                'date_label' => 'Feb 26',
                'category' => 'company-news',
                'image' => '/images/solar-rows-sky.jpg',
                'excerpt' => "Chagika on the floor at the region's largest gathering of solar engineers, distributors and policy makers.",
            ],
            [
                'title' => 'Seven Forks Solar',
                'label' => 'Active',
                'date_label' => 'Ongoing',
                'category' => 'market-update',
                'image' => '/images/hero-solar-farm.jpg',
                'excerpt' => 'Tracking the Seven Forks solar build-out and what added grid capacity means for commercial tariffs.',
            ],
            [
                'title' => 'EPRA Policy',
                'label' => 'Regulatory',
                'date_label' => 'Mar 26',
                'category' => 'regulatory',
                'image' => '/images/consultation.jpg',
                'excerpt' => 'What the latest EPRA guidance changes for grid-tie approvals and system certification in Kenya.',
            ],
            [
                'title' => 'Net Metering',
                'label' => 'System Design',
                'date_label' => 'Mar 26',
                'category' => 'system-design',
                'image' => '/images/engineering-desk.jpg',
                'excerpt' => 'How net metering reshapes payback maths for residential and commercial arrays across the country.',
            ],
        ];

        foreach ($posts as $i => $post) {
            $category = $post['category'];
            unset($post['category']);

            Post::updateOrCreate(
                ['slug' => str($post['title'])->slug()->value()],
                [
                    ...$post,
                    'category_id' => $categories[$category] ?? null,
                    // Staggered so the news grid has a sensible order out of the box.
                    'published_at' => now()->subDays(($i + 1) * 7),
                ],
            );
        }
    }
}
