<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Setting;
use App\Models\TrustReason;
use App\Models\NotableProject;
use App\Models\BlogPost;
use App\Models\Achievement;
use App\Models\SignatureProject;
use App\Services\CacheService;

class HomeController extends Controller
{
    public function index()
    {
        // Load site settings with cache
        $siteSettings = CacheService::rememberActive('home_site_settings', function() {
            $appName = Setting::get('app_name');
            $appSlogan = Setting::get('app_slogan');
            $logoPath = Setting::get('app_logo_path');
            $videoPath = Setting::get('landing_video_path');
            $landingTitle = Setting::get('landing_title');
            $landingHeading = Setting::get('landing_heading');
            $metaTitle = Setting::get('meta_title');
            $metaDescription = Setting::get('meta_description');
            $metaKeywords = Setting::get('meta_keywords');

            return [
                'app_name' => $appName,
                'app_slogan' => $appSlogan,
                'logo_url' => $logoPath ? asset('storage/' . $logoPath) : null,
                'video_url' => $videoPath ? asset('storage/' . $videoPath) : null,
                'landing_title' => $landingTitle,
                'landing_heading' => $landingHeading,
                'meta_title' => $metaTitle,
                'meta_description' => $metaDescription,
                'meta_keywords' => $metaKeywords,
            ];
        });

        $appName = $siteSettings['app_name'];
        $appSlogan = $siteSettings['app_slogan'];
        $logoUrl = $siteSettings['logo_url'];
        $videoUrl = $siteSettings['video_url'];
        $landingTitle = $siteSettings['landing_title'];
        $landingHeading = $siteSettings['landing_heading'];
        $trustReasons = CacheService::rememberActive('home_trust_reasons', function() {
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

        $homeBlogs = CacheService::rememberActive('home_blog_posts', function() {
            return BlogPost::query()
                ->where('is_active', true)
                ->orderByDesc('published_at')
                ->orderBy('order')
                ->limit(4)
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

        $notableProjects = CacheService::rememberActive('home_notable_projects', function() {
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

        return Inertia::render('welcome', [
            'siteSettings' => [
                'app_name' => $appName,
                'app_slogan' => $appSlogan,
                'app_logo' => $logoUrl,
                'landing_video' => $videoUrl,
                'landing_title' => $landingTitle,
                'landing_heading' => $landingHeading,
                'meta_title' => $siteSettings['meta_title'],
                'meta_description' => $siteSettings['meta_description'],
                'meta_keywords' => $siteSettings['meta_keywords'],
            ],
            'trustReasons' => $trustReasons,
            'homeBlogs' => $homeBlogs,
            'notableProjects' => $notableProjects,
            'achievements' => CacheService::rememberActive('home_achievements', function() {
                return Achievement::query()
                    ->where('is_active', true)
                    ->orderBy('order')
                    ->select(['id', 'title', 'value', 'formatter'])
                    ->get()
                    ->map(function ($a) {
                        return [
                            'id' => $a->id,
                            'title' => $a->title,
                            'value' => (int) $a->value,
                            'formatter' => $a->formatter,
                        ];
                    });
            }),
            'signatureProjects' => CacheService::rememberActive('home_signature_projects', function() {
                return SignatureProject::query()
                    ->where('is_active', true)
                    ->orderBy('order')
                    ->select(['id', 'title', 'location', 'status', 'image_path', 'image_url'])
                    ->get()
                    ->map(function ($p) {
                        $img = $p->image_path ? asset('storage/'.$p->image_path) : ($p->image_url ?: null);
                        return [
                            'id' => $p->id,
                            'title' => $p->title,
                            'location' => $p->location,
                            'status' => $p->status,
                            'image' => $img,
                        ];
                    });
            }),
        ]);
    }
}
