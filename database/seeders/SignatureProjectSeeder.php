<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\SignatureProject;

class SignatureProjectSeeder extends Seeder
{
    public function run(): void
    {
        $projects = [
            [
                'title' => "POHS Gate & Police Officer's Club",
                'location' => 'POHS, Dhaka',
                'status' => 'ongoing',
                'description' => 'Modern gate construction and officer club facility development.',
                'image_url' => 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop',
                'order' => 1,
                'is_active' => true,
            ],
            [
                'title' => 'College Gate & Boundary',
                'location' => 'Shaheed Police Smrity College, Mirpur',
                'status' => 'completed',
                'description' => 'Complete boundary wall and main gate construction for the college.',
                'image_url' => 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1600&auto=format&fit=crop',
                'order' => 2,
                'is_active' => true,
            ],
            [
                'title' => 'Convention Hall',
                'location' => 'Eskaton, Dhaka',
                'status' => 'completed',
                'description' => 'State-of-the-art convention hall with modern facilities.',
                'image_url' => 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1600&auto=format&fit=crop',
                'order' => 3,
                'is_active' => true,
            ],
            [
                'title' => 'Bosila Gate',
                'location' => 'Bosila, Dhaka',
                'status' => 'ongoing',
                'description' => 'Main entrance gate construction for Bosila area.',
                'image_url' => 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=1600&auto=format&fit=crop',
                'order' => 4,
                'is_active' => true,
            ],
            [
                'title' => 'Bosila Workshop',
                'location' => 'Bosila, Dhaka',
                'status' => 'ongoing',
                'description' => 'Workshop facility construction and equipment installation.',
                'image_url' => 'https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1600&auto=format&fit=crop',
                'order' => 5,
                'is_active' => true,
            ],
            [
                'title' => 'POHS Sports Club',
                'location' => 'POHS, Dhaka',
                'status' => 'upcoming',
                'description' => 'Sports club facility with modern amenities.',
                'image_url' => 'https://images.unsplash.com/photo-1511735111819-9a3f7709049c?q=80&w=1600&auto=format&fit=crop',
                'order' => 6,
                'is_active' => true,
            ],
        ];

        foreach ($projects as $project) {
            SignatureProject::create($project);
        }
    }
}