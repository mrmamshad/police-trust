<?php

namespace Database\Seeders;

use App\Models\CoreOffering;
use Illuminate\Database\Seeder;

class CoreOfferingSeeder extends Seeder
{
    public function run(): void
    {
        $demo = [
            [
                'title' => 'Construction',
                'body' => 'End-to-end structural construction with strict QA and safety compliance.',
                'image_url' => 'https://images.unsplash.com/photo-1581091870622-7c61b214f6f9?q=80&w=1200&auto=format&fit=crop',
                'order' => 1,
            ],
            [
                'title' => 'Land Development',
                'body' => 'Efficient land development and site preparation for sustainable projects.',
                'image_url' => 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop',
                'order' => 2,
            ],
            [
                'title' => 'Interior Design',
                'body' => 'Functional and aesthetic interior planning, design, and finishing.',
                'image_url' => 'https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?q=80&w=1200&auto=format&fit=crop',
                'order' => 3,
            ],
            [
                'title' => 'Retrofitting',
                'body' => 'Strengthening existing structures with modern retrofitting techniques.',
                'image_url' => 'https://images.unsplash.com/photo-1522241112606-402761c4568f?q=80&w=1200&auto=format&fit=crop',
                'order' => 4,
            ],
            [
                'title' => 'Steel Building (PEB)',
                'body' => 'Pre-engineered steel buildings designed for performance and cost efficiency.',
                'image_url' => 'https://images.unsplash.com/photo-1478479474071-8a3014d422c8?q=80&w=1200&auto=format&fit=crop',
                'order' => 5,
            ],
            [
                'title' => 'Electro-Mechanicals',
                'body' => 'Electrical and mechanical systems engineering, installation, and maintenance.',
                'image_url' => 'https://images.unsplash.com/photo-1558346648-9757f2fa4475?q=80&w=1200&auto=format&fit=crop',
                'order' => 6,
            ],
            [
                'title' => 'Soil Test, Survey',
                'body' => 'Geotechnical soil testing and land surveying services for accurate design.',
                'image_url' => 'https://images.unsplash.com/photo-1533142266415-ac591a4c3a19?q=80&w=1200&auto=format&fit=crop',
                'order' => 7,
            ],
        ];

        foreach ($demo as $d) {
            CoreOffering::updateOrCreate(
                ['title' => $d['title']],
                [
                    'body' => $d['body'] ?? null,
                    'image_url' => $d['image_url'] ?? null,
                    'order' => $d['order'] ?? 0,
                    'is_active' => true,
                ]
            );
        }
    }
}
