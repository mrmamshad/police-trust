<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Seed admin user
        User::updateOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Administrator',
                'password' => Hash::make('admin123'),
                'email_verified_at' => now(),
                'is_admin' => true,
            ]
        );

        // Seed demo trust reasons for welcome page
        $this->call([
            TrustReasonSeeder::class,
            CoreOfferingSeeder::class,
            NotableProjectSeeder::class,
            BlogPostSeeder::class,
            AchievementSeeder::class,
            RolePermissionSeeder::class,
            ProjectSeeder::class,
            SignatureProjectSeeder::class,
        ]);

        // Ensure seeded admin has the 'admin' role
        $admin = User::where('email', 'admin@example.com')->first();
        if ($admin) {
            $admin->assignRole('admin');
        }
    }
}
