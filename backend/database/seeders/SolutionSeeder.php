<?php

namespace Database\Seeders;

use App\Models\Solution;
use Illuminate\Database\Seeder;

class SolutionSeeder extends Seeder
{
    public function run(): void
    {
        $solutions = [
            [
                'slug' => 'residential',
                'title' => 'Residential Solar',
                'blurb' => 'Slash your KPLC bills with smart home battery systems.',
                'href' => '/residential',
                'image' => '/images/residential-rooftop.jpg',
            ],
            [
                'slug' => 'commercial',
                'title' => 'Commercial & Industrial',
                'blurb' => 'Reliable power for factories and malls.',
                'href' => '/commercial',
                'image' => '/images/commercial-roof-array.jpg',
            ],
            [
                'slug' => 'financing',
                'title' => 'KCB Financing',
                'blurb' => '13.5% per annum with flexible payoff horizons reaching up to 5 years.',
                'href' => '/financing',
                'image' => '/images/financing-desk.jpg',
            ],
            [
                'slug' => 'pumping',
                'title' => 'Solar Water Pumping',
                'blurb' => 'Solar-powered irrigation and greenhouse systems for modern, efficient farming.',
                'href' => '/commercial',
                'image' => '/images/solar-pump.jpg',
            ],
            [
                'slug' => 'cold-rooms',
                'title' => 'Cold Rooms & Market Storage',
                'blurb' => 'Solar-powered cold storage for markets, farms and traders, so stock keeps and prices hold.',
                'href' => '/cold-rooms',
                'image' => '/images/agri-seedlings.jpg',
            ],
            [
                'slug' => 'power-backup',
                'title' => 'Power Backup & Batteries',
                'blurb' => 'Itel Power Go and Itel Power Tanks — backup storage that keeps the essentials running.',
                'href' => '/power-backup',
                'image' => '/images/lithium-battery-pack.jpg',
            ],
            [
                'slug' => 'appliances',
                'title' => 'Solar Appliances',
                'blurb' => 'Fridges, freezers and everyday appliances specified to run on a solar system.',
                'href' => '/appliances',
                'image' => '/images/inverter-lithium-wall.jpg',
            ],
            [
                'slug' => 'maintenance',
                'title' => 'Operation & Upkeep',
                'blurb' => 'Long-term monitoring and maintenance that protects your yield.',
                'href' => '/contact',
                'image' => '/images/technician-commissioning.jpg',
            ],
        ];

        foreach ($solutions as $i => $solution) {
            Solution::updateOrCreate(
                ['slug' => $solution['slug']],
                [...$solution, 'position' => $i, 'is_published' => true],
            );
        }
    }
}
