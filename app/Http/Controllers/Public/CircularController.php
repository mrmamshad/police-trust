<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Notice;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Barryvdh\DomPDF\Facade\Pdf; // requires barryvdh/laravel-dompdf

class CircularController extends Controller
{
    public function index()
    {
        $items = Notice::query()
            ->where('is_active', true)
            ->orderByDesc('created_at')
            ->paginate(12);

        // Map to simple fields used by the UI
        $data = $items->through(function (Notice $n) {
            $title = $n->title ?: trim(str($n->message)->limit(90)->toString());
            return [
                'id' => $n->id,
                'title' => $title,
                'date' => optional($n->created_at)->toDateString(),
                'type' => $n->type,
            ];
        });

        return Inertia::render('circulars/index', [
            'items' => $data,
            'pagination' => [
                'current_page' => $items->currentPage(),
                'last_page' => $items->lastPage(),
            ],
        ]);
    }

    public function print(Notice $notice)
    {
        // Simple printable view; replace later with real PDF generation
        return response()->view('circulars.print', [
            'notice' => $notice,
        ]);
    }

    public function download(Notice $notice)
    {
        $company = config('app.name', 'Police Trust');
        // Default logo under public/Logo
        $logoPath = public_path('Logo/ptcDL LOGO 14.02.23-2.png');
        $logoData = null;
        if (is_file($logoPath)) {
            $mime = 'image/png';
            $ext = pathinfo($logoPath, PATHINFO_EXTENSION);
            if (in_array(strtolower($ext), ['jpg','jpeg'])) $mime = 'image/jpeg';
            if (strtolower($ext) === 'svg') $mime = 'image/svg+xml';
            $logoData = 'data:'.$mime.';base64,'.base64_encode(file_get_contents($logoPath));
        }

        // If Dompdf is unavailable, fall back to the print view
        if (!class_exists(\Barryvdh\DomPDF\Facade\Pdf::class)) {
            return response()->view('circulars.print', [
                'notice' => $notice,
            ]);
        }

        $pdf = Pdf::loadView('circulars.pdf', [
            'notice' => $notice,
            'companyName' => 'Police Trust',
            'companySub' => 'Construction & Development Ltd.',
            'logoData' => $logoData,
        ])->setPaper('a4', 'portrait');

        $file = 'police-trust-circular-'.$notice->id.'.pdf';
        return $pdf->download($file);
    }
}
