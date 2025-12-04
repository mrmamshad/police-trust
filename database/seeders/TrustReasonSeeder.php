<?php

namespace Database\Seeders;

use App\Models\TrustReason;
use Illuminate\Database\Seeder;

class TrustReasonSeeder extends Seeder
{
    public function run(): void
    {
        $demo = [
            [
                'title' => 'Golden Ratio in Design Principles',
                'body' => 'We believe great construction is more than just building structures; it is about creating harmony between functionality and aesthetics. By following globally recognised design concepts such as the golden ratio, our projects maintain timeless balance and proportion. This ensures that every building we deliver is not only durable but also visually appealing and architecturally sound.',
                'image_url' => "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1600&auto=format&fit=crop",
                'order' => 1,
            ],
            [
                'title' => 'Premium Quality Materials',
                'body' => 'The foundation of lasting construction lies in the quality of materials used. We maintain strict control over sourcing, ensuring that only the best construction materials are selected for each project. From reinforced steel to finishing elements, every material is tested for strength, safety, and sustainability, so our clients can trust in the reliability and long-term performance of their investment.',
                'image_url' => "https://plus.unsplash.com/premium_photo-1674273913289-8123021e022e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                'order' => 2,
            ],
            [
                'title' => 'Commitment to Client-Centered Service',
                'body' => 'We recognize that every client has unique needs and aspirations. From the first consultation to the final handover, we maintain open communication and a transparent process to keep clients involved at every stage. By combining technical excellence with personalized service, we not only deliver projects on time and within budget but also exceed expectations in quality and overall experience.',
                'image_url' => "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop",
                'order' => 3,
            ],
            [
                'title' => 'Expert Architectural and Engineering Guidance',
                'body' => 'Our strength lies in the expertise we bring to every project. We consult and collaborate with renowned architects and engineers from institutions such as BUET, who contribute their knowledge and innovative ideas. This academic and professional backing ensures our designs and technical solutions are precise, efficient, and aligned with international standards.',
                'image_url' => "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1600&auto=format&fit=crop",
                'order' => 4,
            ],
        ];

        foreach ($demo as $d) {
            TrustReason::updateOrCreate(
                ['title' => $d['title']],
                [
                    'body' => $d['body'],
                    'image_url' => $d['image_url'],
                    'order' => $d['order'],
                    'is_active' => true,
                ]
            );
        }
    }
}
