<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $email = env('ADMIN_EMAIL', 'admin@chagika.co.ke');

        if (User::where('email', $email)->exists()) {
            $this->command?->info("Admin {$email} already exists — left alone.");

            return;
        }

        // A password given in .env is used as-is; otherwise one is generated
        // and printed once, so no account is ever seeded with a known default.
        $password = env('ADMIN_PASSWORD') ?: Str::password(16, symbols: false);

        User::create([
            'name' => env('ADMIN_NAME', 'Chagika Admin'),
            'email' => $email,
            'password' => $password,
            'role' => 'admin',
        ]);

        $this->command?->newLine();
        $this->command?->info('Administrator created.');
        $this->command?->line("  Email:    {$email}");

        if (! env('ADMIN_PASSWORD')) {
            $this->command?->line("  Password: {$password}");
            $this->command?->comment('  Write this down — it is not stored anywhere and will not be shown again.');
        } else {
            $this->command?->line('  Password: the ADMIN_PASSWORD from your .env');
        }

        $this->command?->newLine();
    }
}
