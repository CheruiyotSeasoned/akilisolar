<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

/**
 * Company details, carried over from the website's src/lib/content.ts so the
 * CMS and the site start out saying the same thing.
 */
class SettingSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            // group, key, label, value, type
            ['company', 'company.name', 'Company name', 'Chagika', 'text'],
            ['company', 'company.tagline', 'Tagline', 'Powering progress through intelligent, scalable solar engineering solutions tailored for modern energy independence.', 'textarea'],
            ['company', 'company.short_tagline', 'Short tagline', 'Driving the Solar Revolution in Kenya.', 'text'],
            ['company', 'company.description', 'Description', 'Empowering East African homes and industries with high-efficiency solar technology. Engineering a sustainable future through innovation and reliability.', 'textarea'],
            ['company', 'company.mission', 'Mission', 'To empower communities and businesses by harnessing the abundant energy of the sun.', 'textarea'],
            ['company', 'company.vision', 'Vision', 'To be the leading solar energy provider in East Africa, recognized for our commitment to quality, innovation, and customer satisfaction.', 'textarea'],

            ['contact', 'contact.phone', 'Phone number', '+254 719 638 128', 'tel'],
            ['contact', 'contact.email', 'Email address', 'info@akilinova.co.ke', 'email'],
            ['contact', 'contact.address', 'Street address', 'Luther Plaza, Nyerere Rd, Nairobi, Kenya', 'text'],
            ['contact', 'contact.hours', 'Opening hours', 'Available 8:00 AM - 5:00 PM', 'text'],
            ['contact', 'contact.whatsapp', 'WhatsApp number', '+254719638128', 'tel'],

            ['financing', 'financing.rate', 'KCB interest rate (% p.a.)', '13.5', 'text'],
            ['financing', 'financing.min_months', 'Minimum tenure (months)', '12', 'text'],
            ['financing', 'financing.max_months', 'Maximum tenure (months)', '60', 'text'],

            ['site', 'site.url', 'Website address', 'https://www.chagika.co.ke', 'url'],
            ['site', 'site.copyright', 'Copyright line', '© 2026 Chagika. All Rights Reserved.', 'text'],
        ];

        foreach ($settings as $i => [$group, $key, $label, $value, $type]) {
            Setting::updateOrCreate(
                ['key' => $key],
                ['group' => $group, 'label' => $label, 'value' => $value, 'type' => $type, 'position' => $i],
            );
        }
    }
}
