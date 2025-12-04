<?php

namespace Database\Seeders;

use App\Models\BlogPost;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class BlogPostSeeder extends Seeder
{
    public function run(): void
    {
        $demo = [
            [
                'title' => 'Engineering Excellence in Modern Construction',
                'excerpt' => 'How advanced methods and strict QA deliver long-lasting outcomes.',
                'image_url' => 'https://images.unsplash.com/photo-1487956382158-bb926046304a?q=80&w=1600&auto=format&fit=crop',
                'published_at' => now()->subDays(15)->toDateString(),
            ],
            [
                'title' => 'Choosing Premium Materials: A Field Guide',
                'excerpt' => 'Key considerations for steel, concrete, and finishing elements.',
                'image_url' => 'https://plus.unsplash.com/premium_photo-1674747086512-5f73de8f7350?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
                'published_at' => now()->subDays(25)->toDateString(),
            ],
            [
                'title' => 'Client-Centered Delivery Playbook',
                'excerpt' => 'Stakeholder alignment, transparency, and delivery discipline.',
                'image_url' => 'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop',
                'published_at' => now()->subDays(45)->toDateString(),
            ],
            [
                'title' => 'Safety First: Building a Zero-Incident Culture',
                'excerpt' => 'Practical steps to implement safety standards across sites.',
                'image_url' => 'https://images.unsplash.com/photo-1566870210123-8f4544a1e4c1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
                'published_at' => now()->subDays(60)->toDateString(),
            ],
            [
                'title' => 'Sustainable Design for Bangladesh',
                'excerpt' => 'Blending efficiency and aesthetics for tropical environments.',
                'image_url' => 'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1600&auto=format&fit=crop',
                'published_at' => now()->subDays(75)->toDateString(),
            ],
        ];

        foreach ($demo as $i => $d) {
            BlogPost::updateOrCreate(
                ['title' => $d['title']],
                [
                    'excerpt' => $d['excerpt'] ?? null,
                    'body' => $d['excerpt'] ?? null,
                    'image_url' => $d['image_url'] ?? null,
                    'published_at' => $d['published_at'] ?? now(),
                    'order' => $i + 1,
                    'is_active' => true,
                ]
            );
        }
    }
}
