<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

/**
 * The shop catalogue as it stands on the website, including the three lines
 * added in December 2026: Chagika cold rooms, the Itel Power backup ranges and
 * solar appliances.
 *
 * Where a price is "Price on request" it is because the item is quoted on
 * survey — do not invent a figure here; set it in the admin once sales confirm.
 */
class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $categories = Category::kind('product')->pluck('id', 'slug');

        $products = [
            [
                'slug' => 'frameless-bifacial-panels',
                'name' => 'Frameless Bifacial Panels',
                'category' => 'solar-panels',
                'variant' => 'Standard Frameless Panels',
                'description' => 'Frameless panels typically cost 5–10% less than traditional framed counterparts due to reduced material and manufacturing costs, though some premium frameless bifacial models command a price premium. Wholesale pricing for standard frameless bifacial panels ranges from $0.45 to $0.65 per watt in 2025.',
                'price' => 'KES 25,000',
                'image' => '/images/panels-stacked.jpg',
                'is_featured' => true,
            ],
            [
                'slug' => 'chagika-market-cold-room',
                'name' => 'Chagika Market Cold Room',
                'category' => 'cold-rooms-storage',
                'variant' => 'Walk-in, solar-powered',
                'description' => "A walk-in cold room built from insulated panels and run off its own solar array and battery bank, so it holds temperature through the night and through a KPLC outage. Sized on survey against your daily volume and the temperature your produce needs — from a single trader's lock-up to a shared cold room serving a whole market.",
                'price' => 'Price on request',
                'image' => '/images/product-chagika-cold-room.jpg',
                'is_featured' => true,
            ],
            [
                'slug' => 'itel-power-go',
                'name' => 'Itel Power Go',
                'category' => 'power-backup',
                'variant' => 'Portable backup station',
                'description' => 'Portable backup power for the essentials — lights, phones, a router, a laptop and a small TV. Charges from mains or from a solar panel, and carries from room to room, so a kiosk, a bedsitter or a home office keeps working when the grid drops.',
                'price' => 'Price on request',
                'image' => '/images/product-itel-power-go.jpg',
            ],
            [
                'slug' => 'itel-power-tanks',
                'name' => 'Itel Power Tanks',
                'category' => 'power-backup',
                'variant' => 'Fixed storage bank',
                'description' => 'Larger fixed storage for whole-house and small-business backup, and the natural pairing for a rooftop array: solar charges the tank through the day and the tank carries the evening. Installed, wired and commissioned by our engineers.',
                'price' => 'Price on request',
                'image' => '/images/product-itel-power-tanks.jpg',
            ],
            [
                'slug' => 'solar-chest-freezer',
                'name' => 'Solar Chest Freezer',
                'category' => 'solar-appliances',
                'variant' => 'DC / low-draw',
                'description' => 'A chest freezer specified to run on solar rather than retrofitted to it — heavier insulation and a DC or low-draw compressor, so it holds frozen stock on a far smaller array and battery than an ordinary freezer would need. Suits butcheries, fishmongers, bars and shops.',
                'price' => 'Price on request',
                'image' => '/images/product-solar-chest-freezer.jpg',
            ],
            [
                'slug' => 'solar-fridge',
                'name' => 'Solar Fridge',
                'category' => 'solar-appliances',
                'variant' => 'DC / low-draw',
                'description' => 'A household and shop fridge built for solar supply. An ordinary fridge is one of the heaviest loads in a solar home because it cycles all night; a DC fridge cuts that draw so your storage goes further and nothing is lost to a long outage.',
                'price' => 'Price on request',
                'image' => '/images/product-solar-fridge.jpg',
            ],
        ];

        foreach ($products as $i => $product) {
            $slug = $product['category'];
            unset($product['category']);

            Product::updateOrCreate(
                ['slug' => $product['slug']],
                [
                    ...$product,
                    'category_id' => $categories[$slug] ?? null,
                    'position' => $i,
                    'is_published' => true,
                ],
            );
        }
    }
}
