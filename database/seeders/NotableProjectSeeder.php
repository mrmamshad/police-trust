<?php

namespace Database\Seeders;

use App\Models\NotableProject;
use Illuminate\Database\Seeder;

class NotableProjectSeeder extends Seeder
{
    public function run(): void
    {
        $demo = [
            [
                'title' => 'SEMICONDUCTOR',
                'image_url' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1600',
                'stats' => ['$1T Global market by 2033', '$8M+ Exports in 2024', '20K+ Graduates in EEE & CSE'],
                'order' => 1,
            ],
            [
                'title' => 'RENEWABLE ENERGY',
                'image_url' => 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1600',
                'stats' => ['6M+ Solar home systems installed', '7% Annual power demand growth', '20% Renewable target by 2030'],
                'order' => 2,
            ],
            [
                'title' => 'IT & IT-ENABLED SERVICES',
                'image_url' => 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600',
                'stats' => ['#9 Globally in total mobile connections', '$2.1B IT services market by 2025', '650K+ Registered freelancers'],
                'order' => 3,
            ],
            [
                'title' => 'PLASTICS',
                'image_url' => 'https://images.unsplash.com/photo-1520975954732-35dd222996f2?q=80&w=1600',
                'stats' => ['6000+ Factories', '$3B Domestic market', '20% Annual market growth'],
                'order' => 4,
            ],
            [
                'title' => 'LIGHT ENGINEERING',
                'image_url' => 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600',
                'stats' => ['80K Enterprises', '$8.2B Domestic demand', '28.3% CAGR (2017-22)'],
                'order' => 5,
            ],
            [
                'title' => 'LEATHER & FOOTWEAR',
                'image_url' => 'https://images.unsplash.com/photo-1553530979-7ee1b3b1a89d?q=80&w=1600',
                'stats' => ['#8 Largest global producer', '3600+ Units', '45% YoY export growth (CY24)'],
                'order' => 6,
            ],
            [
                'title' => 'AGRIBUSINESS',
                'image_url' => 'https://images.unsplash.com/photo-1447078806655-40579c2520d6?q=80&w=1600',
                'stats' => ['70M+ Metric tons annual agri output', '13% CAGR in agro performance', '$7.3B Packaged food market'],
                'order' => 7,
            ],
        ];

        foreach ($demo as $d) {
            NotableProject::updateOrCreate(
                ['title' => $d['title']],
                [
                    'image_url' => $d['image_url'] ?? null,
                    'stats' => $d['stats'] ?? [],
                    'order' => $d['order'] ?? 0,
                    'is_active' => true,
                ]
            );
        }
    }
}
