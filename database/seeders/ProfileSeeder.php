<?php

namespace Database\Seeders;

use App\Models\Profile;
use Illuminate\Database\Seeder;

class ProfileSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            [
                'name' => 'Engr. Mahmudul Hasan',
                'title' => 'Managing Director',
                'avatar_url' => 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&q=60',
                'cover_url' => 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1200&q=60',
                'order' => 1,
            ],
            [
                'name' => 'Ar. Naila Sultana',
                'title' => 'Chief Architect',
                'avatar_url' => 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=300&q=60',
                'cover_url' => 'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?w=1200&q=60',
                'order' => 2,
            ],
            [
                'name' => 'Engr. Shafayat Rahman',
                'title' => 'Head of Engineering',
                'avatar_url' => 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=300&q=60',
                'cover_url' => 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=60',
                'order' => 3,
            ],
        ];

        foreach ($items as $i) {
            Profile::create(array_merge($i, ['is_active' => true]));
        }
    }
}
