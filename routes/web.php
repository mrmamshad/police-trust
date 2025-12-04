<?php
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\BlogsController;
use App\Http\Controllers\HomeController;
use App\Models\BlogPost;
use App\Models\TrustReason;
use App\Http\Controllers\Admin\TrustReasonController;
use App\Models\NotableProject;
use App\Models\Achievement;
use App\Models\Project;
use App\Models\NotableProject as NPModel;
use App\Models\Profile;
use App\Services\CacheService;

use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Storage;

Route::get('/admin/make-storage-link', function () {
    Artisan::call('storage:link');
    return 'storage:link created';
})->middleware(['auth','admin']);


Route::get('/', [HomeController::class, 'index'])->name('home');
Route::post('/appointments', [\App\Http\Controllers\AppointmentController::class, 'store'])->name('appointments.store');

Route::get('/about', function () {
    return Inertia::render('about');
})->name('about');

Route::get('/contact', function () {
    return Inertia::render('contact');
})->name('contact');

// Core Offerings page
Route::get('/core-offerings', function () {
    $items = \App\Models\CoreOffering::query()
        ->where('is_active', true)
        ->orderBy('order')
        ->get()
        ->map(function ($r) {
            $img = $r->image_path ? asset('storage/'.$r->image_path) : ($r->image_url ?: null);
            return [
                'id' => $r->id,
                'title' => $r->title,
                'body' => $r->body,
                'image' => $img,
            ];
        });
    return Inertia::render('core-offerings', [
        'coreOfferings' => $items,
    ]);
})->name('core.offerings');

// Core Offering details page
Route::get('/core-offerings/{id}', function ($id) {
    $r = \App\Models\CoreOffering::findOrFail($id);
    $img = $r->image_path ? asset('storage/'.$r->image_path) : ($r->image_url ?: null);
    $item = [
        'id' => $r->id,
        'title' => $r->title,
        'body' => $r->body,
        'image' => $img,
    ];
    return Inertia::render('core-offerings/view', [
        'item' => $item,
    ]);
})->name('core.offerings.view');

Route::get('/blogs', [BlogsController::class, 'index'])->name('blogs');

// Blog details view SSR
Route::get('/blogs/{id}', function ($id) {
    $r = BlogPost::findOrFail($id);
    $img = $r->image_path ? asset('storage/'.$r->image_path) : ($r->image_url ?: null);
    return Inertia::render('blogs/view', [
        'post' => [
            'id' => $r->id,
            'title' => $r->title,
            'excerpt' => $r->excerpt,
            'body' => $r->body,
            'image' => $img,
            'published_at' => optional($r->published_at)->toDateString(),
        ],
    ]);
})->name('blogs.view');

// Signature Projects public routes
Route::get('/signature-projects', function () {
    $items = \App\Models\SignatureProject::query()
        ->where('is_active', true)
        ->orderBy('order')
        ->get()
        ->map(function ($r) {
            $img = $r->image_path ? asset('storage/'.$r->image_path) : ($r->image_url ?: null);
            return [
                'id' => $r->id,
                'title' => $r->title,
                'location' => $r->location,
                'status' => $r->status,
                'description' => $r->description,
                'image' => $img,
            ];
        });
    return Inertia::render('signature-projects/index', [
        'items' => $items,
    ]);
})->name('signature.projects');

// Signature Project details page
Route::get('/signature-projects/{id}', function ($id) {
    $r = \App\Models\SignatureProject::findOrFail($id);
    $img = null;
    if ($r->image_path) {
        $img = file_exists(public_path($r->image_path))
            ? asset($r->image_path)
            : asset('storage/'.$r->image_path);
    } else {
        $img = $r->image_url ?: null;
    }
    $gallery = collect($r->gallery_paths ?? [])->filter()->map(function ($p) {
        return file_exists(public_path($p)) ? asset($p) : asset('storage/'.$p);
    })->values()->all();
    $item = [
        'id' => $r->id,
        'title' => $r->title,
        'location' => $r->location,
        'status' => $r->status,
        'description' => $r->description,
        'image' => $img,
        'gallery' => $gallery,
    ];
    return Inertia::render('signature-projects/view', [
        'item' => $item,
    ]);
})->name('signature.projects.view');

// (moved below status routes to avoid collision)

// Admin-only Dashboard
Route::middleware(['auth', 'verified', 'role:admin'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

// Admin area: permission-guarded resources (no blanket role:admin to allow editors with perms)
Route::middleware(['auth', 'verified'])->prefix('admin')->name('admin.')->group(function () {
    Route::resource('trust-reasons', TrustReasonController::class)
        ->middleware('permission:trust.create|trust.edit|trust.delete');

    // Keep Core Offerings restricted to admins for now
    Route::resource('core-offerings', \App\Http\Controllers\Admin\CoreOfferingController::class)
        ->middleware('role:admin');

    Route::resource('notable-projects', \App\Http\Controllers\Admin\NotableProjectController::class)
        ->middleware('permission:notable.create|notable.edit|notable.delete');

    // Projects CRUD (admin only for now)
    Route::resource('projects', \App\Http\Controllers\Admin\ProjectController::class)
        ->middleware('role:admin');

    Route::resource('blog-posts', \App\Http\Controllers\Admin\BlogPostController::class)
        ->middleware('permission:blog.create|blog.edit|blog.delete');

    // Profiles (team/company profiles)
    Route::resource('profiles', \App\Http\Controllers\Admin\ProfileController::class)
        ->middleware('role:admin');

    Route::resource('achievements', \App\Http\Controllers\Admin\AchievementController::class)
        ->middleware('permission:achievement.create|achievement.edit|achievement.delete');

    Route::resource('signature-projects', \App\Http\Controllers\Admin\SignatureProjectController::class)
        ->middleware('permission:signature.create|signature.edit|signature.delete');

    // Notices (admin only for now)
    Route::resource('notices', \App\Http\Controllers\Admin\NoticeController::class)
        ->middleware('role:admin');

    Route::resource('users', \App\Http\Controllers\Admin\UserController::class)
        ->middleware('permission:user.manage');

    // Settings (admin only for now)
    Route::middleware('role:admin')->group(function () {
        Route::get('settings', [\App\Http\Controllers\Admin\SettingController::class, 'index'])->name('settings.index');
        Route::post('settings', [\App\Http\Controllers\Admin\SettingController::class, 'update'])->name('settings.update');
    });

    // Appointments (admin only for now)
    Route::middleware('role:admin')->group(function () {
        Route::get('appointments', [\App\Http\Controllers\Admin\AppointmentController::class, 'index'])->name('appointments.index');
        Route::get('appointments/{id}', [\App\Http\Controllers\Admin\AppointmentController::class, 'show'])->name('appointments.show');
        Route::patch('appointments/{id}', [\App\Http\Controllers\Admin\AppointmentController::class, 'update'])->name('appointments.update');
        Route::delete('appointments/{id}', [\App\Http\Controllers\Admin\AppointmentController::class, 'destroy'])->name('appointments.destroy');
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';

// User Dashboard (non-admin landing)
Route::middleware(['auth'])->get('/user-dashboard', function () {
    return Inertia::render('user-dashboard');
})->name('user.dashboard');

// Public JSON API for Why Trust Us items
Route::get('/api/trust-reasons', function () {
    $items = CacheService::rememberActive('api_trust_reasons', function() {
        return TrustReason::query()
            ->where('is_active', true)
            ->orderBy('order')
            ->select(['id', 'title', 'body', 'image_path', 'image_url'])
            ->get()
            ->map(function ($r) {
                $img = $r->image_path ? asset('storage/'.$r->image_path) : ($r->image_url ?: null);
                return [
                    'id' => $r->id,
                    'title' => $r->title,
                    'body' => $r->body,
                    'bg' => $img ? "url('".$img."')" : null,
                ];
            });
    });

    return response()->json($items);
});

// Public Circulars page and printable view
Route::get('/circulars', [\App\Http\Controllers\Public\CircularController::class, 'index'])->name('circulars.index');
Route::get('/circulars/{notice}/print', [\App\Http\Controllers\Public\CircularController::class, 'print'])->name('circulars.print');
Route::get('/circulars/{notice}/download', [\App\Http\Controllers\Public\CircularController::class, 'download'])->name('circulars.download');

// Public JSON API for Notices (last 24 hours, active)
Route::get('/api/notices', function () {
    $items = \App\Services\CacheService::rememberActive('api_notices_recent', function() {
        $dayAgo = now()->subDay();
        return \App\Models\Notice::query()
            ->where('is_active', true)
            ->where('created_at', '>=', $dayAgo)
            ->orderByDesc('created_at')
            ->select(['id', 'message', 'type', 'created_at'])
            ->get();
    });

    return response()->json($items);
});

// How Can Police Help - details
Route::get('/help/{slug}', function (string $slug) {
    $items = [
        'construction-services' => [
            'title' => 'Construction Services',
            'subtitle' => 'End-to-end guidance for construction projects',
            'image' => 'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop',
            'body' => 'From pre-construction to handover: planning, estimation, tender coordination, procurement, site supervision, quality assurance, safety oversight, progress reporting, and close-out documentation to ensure on-time, on-budget delivery.',
        ],
        'land-development-solutions' => [
            'title' => 'Land Development Solutions',
            'subtitle' => 'Appointment and advisory for land development',
            'image' => 'https://images.unsplash.com/photo-1501862700950-18382cd41497?q=80&w=1600&auto=format&fit=crop',
            'body' => 'We facilitate surveying, layout planning, land vetting, earthwork estimation, roads and drainage planning, utility coordination, and statutory clearances to de-risk development timelines.',
        ],
        'interior-design-consultancy' => [
            'title' => 'Interior Design Consultancy',
            'subtitle' => 'After service, troubleshooting and follow-up',
            'image' => 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop',
            'body' => 'Concept to execution: space planning, mood boards, materials selection, BOQ preparation, contractor onboarding, site coordination, snagging, and warranty support.',
        ],
        'retrofitting-solutions' => [
            'title' => 'Retrofitting Solutions',
            'subtitle' => 'Modernization and compliance upgrades',
            'image' => 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop',
            'body' => 'Structural audit, retrofit design, phasing plan, safety method statements, and compliant execution minimizing operational downtime.',
        ],
        'steel-building-peb-solutions' => [
            'title' => 'Steel Building (PEB) Solutions',
            'subtitle' => 'Design to commissioning',
            'image' => 'https://images.unsplash.com/photo-1532581140115-3e355d1ed1de?q=80&w=1600&auto=format&fit=crop',
            'body' => 'Architectural and structural design, fabrication drawings, MEP integration, erection supervision, QC documentation, and performance testing until handover.',
        ],
        'electro-mechanical-projects' => [
            'title' => 'Electro-Mechanical Projects',
            'subtitle' => 'Technical and operational facilitation',
            'image' => 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
            'body' => 'Turnkey HVAC, firefighting, electrical, ELV, BMS, and utilities with commissioning, as-built documentation, and maintenance advisory.',
        ],
        'salt-test-survey' => [
            'title' => 'Salt Test & Survey',
            'subtitle' => 'Reliable pre-construction testing',
            'image' => 'https://images.unsplash.com/photo-1505575972945-280fb2fbc44e?q=80&w=1600&auto=format&fit=crop',
            'body' => 'Soil and material testing, contaminant checks, site survey, load-bearing assessment, and standards-aligned reports to reduce construction risk.',
        ],
    ];
    abort_unless(isset($items[$slug]), 404);
    return Inertia::render('help/view', [ 'item' => array_merge(['slug' => $slug], $items[$slug]) ]);
})->name('help.view');

// Help listing page
Route::get('/help', function () {
    $items = [
        ['slug' => 'construction-services', 'title' => 'Construction Services', 'subtitle' => 'End-to-end guidance', 'image' => 'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop'],
        ['slug' => 'land-development-solutions', 'title' => 'Land Development Solutions', 'subtitle' => 'Advisory & coordination', 'image' => 'https://images.unsplash.com/photo-1501862700950-18382cd41497?q=80&w=1600&auto=format&fit=crop'],
        ['slug' => 'interior-design-consultancy', 'title' => 'Interior Design Consultancy', 'subtitle' => 'Concept to execution', 'image' => 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop'],
        ['slug' => 'retrofitting-solutions', 'title' => 'Retrofitting Solutions', 'subtitle' => 'Modernization & upgrades', 'image' => 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop'],
        ['slug' => 'steel-building-peb-solutions', 'title' => 'Steel Building (PEB) Solutions', 'subtitle' => 'Design to commissioning', 'image' => 'https://images.unsplash.com/photo-1532581140115-3e355d1ed1de?q=80&w=1600&auto=format&fit=crop'],
        ['slug' => 'electro-mechanical-projects', 'title' => 'Electro-Mechanical Projects', 'subtitle' => 'Technical facilitation', 'image' => 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop'],
        ['slug' => 'salt-test-survey', 'title' => 'Salt Test & Survey', 'subtitle' => 'Reliable pre-construction testing', 'image' => 'https://images.unsplash.com/photo-1505575972945-280fb2fbc44e?q=80&w=1600&auto=format&fit=crop'],
    ];
    return Inertia::render('help/index', ['items' => $items]);
})->name('help.index');

// Notable Projects details view
Route::get('/notable-projects/{id}', function ($id) {
    $r = NPModel::findOrFail($id);
    $img = null;
    if ($r->image_path) {
        $img = file_exists(public_path($r->image_path))
            ? asset($r->image_path)
            : asset('storage/'.$r->image_path);
    } else {
        $img = $r->image_url ?: null;
    }
    $gallery = collect($r->gallery_paths ?? [])->filter()->map(function ($p) {
        return file_exists(public_path($p)) ? asset($p) : asset('storage/'.$p);
    })->values()->all();
    return Inertia::render('notable-projects/view', [
        'item' => [
            'id' => $r->id,
            'title' => $r->title,
            'image' => $img,
            'gallery' => $gallery,
            'stats' => $r->stats ?: [],
        ],
    ]);
})->name('notable.view');

// Notable Projects listing
Route::get('/notable-projects', function () {
    $items = NotableProject::query()
        ->where('is_active', true)
        ->orderBy('order')
        ->get()
        ->map(function ($r) {
            $img = $r->image_path ? asset('storage/'.$r->image_path) : ($r->image_url ?: null);
            return [
                'id' => $r->id,
                'title' => $r->title,
                'image' => $img,
                'stats' => $r->stats ?: [],
            ];
        });
    return Inertia::render('notable-projects/index', ['items' => $items]);
})->name('notable.index');

// Public Project pages
// Our Profile public listing
Route::get('/our-profile', function () {
    $items = Profile::query()
        ->where('is_active', true)
        ->orderBy('order')
        ->get()
        ->map(function ($r) {
            return [
                'id' => $r->id,
                'name' => $r->name,
                'title' => $r->title,
                // avatar_path / cover_path are stored as paths under public/, expose as root-relative
                'avatar' => $r->avatar_path ? '/'.ltrim($r->avatar_path, '/') : ($r->avatar_url ?: null),
                'cover'  => $r->cover_path  ? '/'.ltrim($r->cover_path,  '/') : ($r->cover_url  ?: null),
            ];
        });
    return Inertia::render('profile/index', ['items' => $items]);
})->name('profile.index');
Route::get('/projects/complete', function () {
    try {
        $items = Project::query()
            ->where('status', 'complete')
            ->where('is_active', true)
            ->orderBy('order')
            ->get()
            ->map(function ($r) {
                $img = $r->image_path ? asset('storage/'.$r->image_path) : ($r->image_url ?: null);
                return [
                    'id' => $r->id,
                    'title' => $r->title,
                    'description' => $r->description,
                    'image' => $img,
                ];
            });
    } catch (\Throwable $e) {
        $items = collect();
    }
    return Inertia::render('projects/complete', ['projects' => $items]);
})->name('projects.complete');

Route::get('/projects/ongoing', function () {
    try {
        $items = Project::query()
            ->where('status', 'ongoing')
            ->where('is_active', true)
            ->orderBy('order')
            ->get()
            ->map(function ($r) {
                $img = $r->image_path ? asset('storage/'.$r->image_path) : ($r->image_url ?: null);
                return [
                    'id' => $r->id,
                    'title' => $r->title,
                    'description' => $r->description,
                    'image' => $img,
                ];
            });
    } catch (\Throwable $e) {
        $items = collect();
    }
    return Inertia::render('projects/ongoing', ['projects' => $items]);
})->name('projects.ongoing');

Route::get('/projects/upcoming', function () {
    try {
        $items = Project::query()
            ->where('status', 'upcoming')
            ->where('is_active', true)
            ->orderBy('order')
            ->get()
            ->map(function ($r) {
                $img = $r->image_path ? asset('storage/'.$r->image_path) : ($r->image_url ?: null);
                return [
                    'id' => $r->id,
                    'title' => $r->title,
                    'description' => $r->description,
                    'image' => $img,
                ];
            });
    } catch (\Throwable $e) {
        $items = collect();
    }
    return Inertia::render('projects/upcoming', ['projects' => $items]);
})->name('projects.upcoming');

// Project details view SSR (placed after status routes so they take precedence)
Route::get('/projects/{id}', function ($id) {
    $r = Project::findOrFail($id);
    $img = $r->image_path ? asset('storage/'.$r->image_path) : ($r->image_url ?: null);
    return Inertia::render('projects/view', [
        'item' => [
            'id' => $r->id,
            'title' => $r->title,
            'description' => $r->description,
            'image' => $img,
            'status' => $r->status,
        ],
    ]);
})->name('projects.view');

// Public JSON API for Achievements
Route::get('/api/achievements', function () {
    $items = Achievement::query()
        ->where('is_active', true)
        ->orderBy('order')
        ->select(['id', 'title', 'value', 'formatter'])
        ->get()
        ->map(function ($r) {
            return [
                'id' => $r->id,
                'title' => $r->title,
                'value' => (int) $r->value,
                'formatter' => $r->formatter,
            ];
        });
    return response()->json($items);
});

// Public JSON API for Blog Posts
Route::get('/api/blog-posts', function () {
    $items = CacheService::rememberActive('api_blog_posts', function() {
        return BlogPost::query()
            ->where('is_active', true)
            ->orderByDesc('published_at')
            ->orderBy('order')
            ->select(['id', 'title', 'excerpt', 'image_path', 'image_url', 'published_at'])
            ->get()
            ->map(function ($r) {
                $img = $r->image_path ? asset('storage/'.$r->image_path) : ($r->image_url ?: null);
                return [
                    'id' => $r->id,
                    'title' => $r->title,
                    'excerpt' => $r->excerpt,
                    'image' => $img,
                    'published_at' => optional($r->published_at)->toDateString(),
                ];
            });
    });
    return response()->json($items);
});

// Public JSON API for Notable Projects
Route::get('/api/notable-projects', function () {
    $items = CacheService::rememberActive('api_notable_projects', function() {
        return NotableProject::query()
            ->where('is_active', true)
            ->orderBy('order')
            ->select(['id', 'title', 'image_path', 'image_url', 'stats'])
            ->get()
            ->map(function ($r) {
                $img = $r->image_path ? asset('storage/'.$r->image_path) : ($r->image_url ?: null);
                return [
                    'id' => $r->id,
                    'title' => $r->title,
                    'image' => $img,
                    'stats' => $r->stats ?: [],
                ];
            });
    });
    return response()->json($items);
});
