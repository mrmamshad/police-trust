<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            // Completed
            ['title' => 'Central Police Housing Complex', 'status' => 'complete', 'description' => 'Housing complex with modern amenities for officers and their families.', 'image_url' => 'https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1600&auto=format&fit=crop', 'order' => 1],
            ['title' => 'Metropolitan Training Center', 'status' => 'complete', 'description' => 'State-of-the-art training and simulation facility.', 'image_url' => 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop', 'order' => 2],
            // Ongoing
            ['title' => 'Forensic Research Lab', 'status' => 'ongoing', 'description' => 'Advanced forensic research and testing facility under development.', 'image_url' => 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1600&auto=format&fit=crop', 'order' => 1],
            ['title' => 'Cyber Security Operations Center', 'status' => 'ongoing', 'description' => '24/7 monitoring, detection and response hub.', 'image_url' => 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop', 'order' => 2],
            // Upcoming
            ['title' => 'Coastal Marine Police Base', 'status' => 'upcoming', 'description' => 'Base to strengthen maritime security and rapid response.', 'image_url' => 'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=1600&auto=format&fit=crop', 'order' => 1],
            ['title' => 'Community Policing Outreach Center', 'status' => 'upcoming', 'description' => 'A community-centric hub for public services and outreach.', 'image_url' => 'https://images.unsplash.com/photo-1503377989100-4f69a67639f1?q=80&w=1600&auto=format&fit=crop', 'order' => 2],
        ];

        foreach ($items as $i) {
            Project::updateOrCreate(
                ['title' => $i['title']],
                [
                    'description' => $i['description'] ?? null,
                    'status' => $i['status'],
                    'image_url' => $i['image_url'] ?? null,
                    'order' => $i['order'] ?? 0,
                    'is_active' => true,
                ]
            );
        }
    }
}
