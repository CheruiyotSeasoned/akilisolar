<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;

/**
 * Create a CMS account, or set a password on one, without going through the
 * admin — the way in when nobody can sign in yet, or when a password is lost.
 *
 *   php artisan chagika:admin                       interactive
 *   php artisan chagika:admin you@chagika.co.ke      set/reset that account
 *   php artisan chagika:admin --list
 */
class ManageAdmin extends Command
{
    protected $signature = 'chagika:admin
        {email? : The account to create or update}
        {--name= : Display name, when creating}
        {--role=admin : admin or editor}
        {--password= : Set this password instead of generating one}
        {--list : List the accounts and exit}';

    protected $description = 'Create a CMS account or reset its password';

    public function handle(): int
    {
        if ($this->option('list')) {
            $users = User::orderBy('name')->get(['name', 'email', 'role', 'last_login_at']);

            if ($users->isEmpty()) {
                $this->warn('No accounts yet. Run this command with an email address to make one.');

                return self::SUCCESS;
            }

            $this->table(
                ['Name', 'Email', 'Role', 'Last signed in'],
                $users->map(fn (User $u) => [
                    $u->name,
                    $u->email,
                    $u->role,
                    $u->last_login_at?->diffForHumans() ?? 'never',
                ])->all(),
            );

            return self::SUCCESS;
        }

        $email = $this->argument('email') ?: $this->ask('Email address');

        $validator = Validator::make(
            ['email' => $email, 'role' => $this->option('role')],
            [
                'email' => ['required', 'email'],
                'role' => ['required', 'in:admin,editor'],
            ],
        );

        if ($validator->fails()) {
            foreach ($validator->errors()->all() as $error) {
                $this->error($error);
            }

            return self::FAILURE;
        }

        // A password given on the command line is still held to the same rule
        // the admin enforces, so this is not a back door around it.
        $password = $this->option('password') ?: Str::password(16, symbols: false);
        $check = Validator::make(['password' => $password], ['password' => [Password::min(10)]]);

        if ($check->fails()) {
            $this->error($check->errors()->first());

            return self::FAILURE;
        }

        $user = User::where('email', $email)->first();

        if ($user) {
            $user->update(['password' => $password, 'role' => $this->option('role')]);
            $this->info("Password reset for {$user->name} <{$email}> (role: {$user->role}).");
        } else {
            $name = $this->option('name') ?: $this->ask('Display name', 'Chagika Admin');

            $user = User::create([
                'name' => $name,
                'email' => $email,
                'password' => $password,
                'role' => $this->option('role'),
            ]);

            $this->info("Created {$user->name} <{$email}> (role: {$user->role}).");
        }

        if (! $this->option('password')) {
            $this->newLine();
            $this->line("  Password: <options=bold>{$password}</>");
            $this->comment('  Shown once. Change it under My profile after signing in.');
            $this->newLine();
        }

        return self::SUCCESS;
    }
}
