<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $categories = Category::kind('project')->pluck('id', 'slug');

        $projects = [
            ['Residential Backup', 'Kiambu County', '5kW System | 10kWh Lithium', 'residential', '/images/inverter-lithium-wall.jpg'],
            ['Estate Street Lighting', 'Nairobi', '200W Solar Floods x 50', 'residential', '/images/workers-sky.jpg'],
            ['Shell Station Power-up', 'Nairobi', '20kW Grid-Tie', 'commercial', '/images/fuel-station-canopy.jpg'],
            ['Community Church Hub', 'Thika Road', '15kW Backup System', 'commercial', '/images/ground-array-assembly.jpg'],
            ['Industrial Warehouse Array', 'Mombasa Road, Nairobi', '150kW Peak Output', 'industrial', '/images/commercial-roof-array.jpg'],
            ['Factory Process Power', 'Industrial Area, Nairobi', '300kW Ground-Mount', 'industrial', '/images/panels-laid-out.jpg'],
        ];

        foreach ($projects as $i => [$title, $location, $spec, $category, $image]) {
            Project::updateOrCreate(
                ['slug' => str($title)->slug()->value()],
                [
                    'title' => $title,
                    'location' => $location,
                    'spec' => $spec,
                    'category_id' => $categories[$category] ?? null,
                    'image' => $image,
                    'position' => $i,
                    'is_published' => true,
                ],
            );
        }
    }
}
