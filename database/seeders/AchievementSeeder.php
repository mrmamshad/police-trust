<?php

namespace Database\Seeders;

use App\Models\Achievement;
use Illuminate\Database\Seeder;

class AchievementSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            [
                'title' => 'COMPLETED PROJECTS',
                'value' => 4900,
                'formatter' => 'thousands_k',
                'order' => 1,
            ],
            [
                'title' => 'CERTIFIED EXPERTS',
                'value' => 368,
                'formatter' => 'integer',
                'order' => 2,
            ],
            [
                'title' => 'YEARS IN BUSINESS',
                'value' => 379,
                'formatter' => 'integer',
                'order' => 3,
            ],
            [
                'title' => 'CLIENT SATISFACTION',
                'value' => 347000,
                'formatter' => 'thousands_k_plus',
                'order' => 4,
            ],
        ];

        foreach ($items as $i) {
            Achievement::updateOrCreate(
                ['title' => $i['title']],
                [
                    'value' => $i['value'],
                    'formatter' => $i['formatter'],
                    'order' => $i['order'],
                    'is_active' => true,
                ]
            );
        }
    }
}
