<?php

namespace Database\Seeders;

use App\Models\TeamMember;
use Illuminate\Database\Seeder;

class TeamSeeder extends Seeder
{
    public function run(): void
    {
        $team = [
            ['Emmanuel Murunga', 'Project Lead & Founder', 'Executive Leadership', "Leads the organization with a vision to transform the region's energy sector through sustainable solar solutions."],
            ['Derick Ngari', 'Business Developer', 'Executive Leadership', "Focused on expanding the company's renewable energy presence across East Africa through strategic partnerships."],
            ['Joshua Musyoki', 'Chief Technical Officer', 'Executive Leadership', 'Responsible for building digital infrastructure and enhancing customer experience through technology.'],
            ['Gabriel Wanyama', 'Head of Sales', 'Sales', 'Leads sales operations for the organization.'],
            ['Rosslyn Ounah', 'Sales Executive', 'Sales', 'Expertise in customer relations and providing customized solar energy solutions.'],
            ['Zack Burudi', 'Solar Technician', 'Technical Operations', 'Specializes in precision installations and system maintenance.'],
            ['Clarence Meroro', 'Field Technician', 'Technical Operations', 'Ensures installations meet safety and efficiency standards.'],
        ];

        foreach ($team as $i => [$name, $role, $dept, $bio]) {
            TeamMember::updateOrCreate(
                ['slug' => str($name)->slug()->value()],
                [
                    'name' => $name,
                    'role' => $role,
                    'dept' => $dept,
                    'bio' => $bio,
                    'position' => $i,
                    'is_published' => true,
                ],
            );
        }
    }
}
