<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            // kind, name, description
            ['product', 'Solar Panels', 'Tier-1 modules, framed and frameless, for every roof type.'],
            ['product', 'Residential Solar', 'Panels, hybrid inverters and lithium storage sized for the Kenyan home.'],
            ['product', 'Commercial Systems', 'Three-phase inverters, mounting structures and monitoring for business loads.'],
            ['product', 'Solar Water Pumping', 'Pumps, controllers and irrigation kits for farms and greenhouses.'],
            ['product', 'Cold Rooms & Storage', 'Walk-in cold rooms, market storage units and the solar that runs them.'],
            ['product', 'Power Backup', 'Itel Power Go and Itel Power Tanks, plus lithium storage for whole-house backup.'],
            ['product', 'Solar Appliances', 'DC and low-draw fridges, chest freezers, fans, TVs and lighting.'],

            ['project', 'Residential', 'Smart home energy systems designed for comfort and security.'],
            ['project', 'Commercial', 'Business-centric solar engineering for retail, hospitals and educational institutions.'],
            ['project', 'Industrial', 'Heavy-duty power for heavy-duty work.'],
            ['project', 'Cold Chain', 'Cold rooms and market storage delivered for traders and growers.'],

            ['post', 'Regulatory', null],
            ['post', 'System Design', null],
            ['post', 'Market Update', null],
            ['post', 'Company News', null],
        ];

        foreach ($categories as $i => [$kind, $name, $body]) {
            Category::updateOrCreate(
                ['kind' => $kind, 'slug' => str($name)->slug()->value()],
                ['name' => $name, 'body' => $body, 'position' => $i, 'is_published' => true],
            );
        }
    }
}
