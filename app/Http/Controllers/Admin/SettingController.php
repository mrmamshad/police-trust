<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Services\CacheService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class SettingController extends Controller
{
    public function index()
    {
        $keys = [
            'app_name',
            'app_slogan',
            'landing_title',
            'landing_heading',
            'app_logo_path',
            'landing_video_path',
            'meta_title',
            'meta_description',
            'meta_keywords',
            'canonical_url',
            'facebook_link',
            'whatsapp_link',
        ];

        $values = [];
        foreach ($keys as $k) {
            $values[$k] = Setting::get($k);
        }

        $logoUrl = $values['app_logo_path'] ? asset('storage/' . $values['app_logo_path']) : null;
        $videoUrl = $values['landing_video_path'] ? asset('storage/' . $values['landing_video_path']) : null;

        return Inertia::render('admin/settings/index', [
            'settings' => [
                'app_name' => $values['app_name'],
                'app_slogan' => $values['app_slogan'],
                'landing_title' => $values['landing_title'],
                'landing_heading' => $values['landing_heading'],
                'app_logo' => $logoUrl,
                'landing_video' => $videoUrl,
                // SEO
                'meta_title' => $values['meta_title'],
                'meta_description' => $values['meta_description'],
                'meta_keywords' => $values['meta_keywords'],
                'canonical_url' => $values['canonical_url'],
                // Social
                'facebook_link' => $values['facebook_link'],
                'whatsapp_link' => $values['whatsapp_link'],
            ],
        ]);
    }

    public function update(Request $request)
    {
        $data = $request->validate([
            'app_name' => ['nullable','string','max:255'],
            'app_slogan' => ['nullable','string','max:255'],
            'landing_title' => ['nullable','string','max:255'],
            'landing_heading' => ['nullable','string','max:255'],
            'app_logo' => ['nullable','file','mimes:png,jpg,jpeg,webp','max:2048'],
            'landing_video' => ['nullable','file','mimes:mp4,webm,ogg','max:40960'], // up to ~40MB
            'remove_logo' => ['nullable','boolean'],
            'remove_video' => ['nullable','boolean'],
            // SEO
            'meta_title' => ['nullable','string','max:255'],
            'meta_description' => ['nullable','string','max:2000'],
            'meta_keywords' => ['nullable','string','max:1000'],
            'canonical_url' => ['nullable','url','max:255'],
            // Social
            'facebook_link' => ['nullable','string','max:255'],
            'whatsapp_link' => ['nullable','string','max:255'],
        ]);

        if (array_key_exists('app_name', $data)) {
            Setting::set('app_name', $data['app_name']);
        }
        if (array_key_exists('app_slogan', $data)) {
            Setting::set('app_slogan', $data['app_slogan']);
        }
        if (array_key_exists('landing_title', $data)) {
            Setting::set('landing_title', $data['landing_title']);
        }
        if (array_key_exists('landing_heading', $data)) {
            Setting::set('landing_heading', $data['landing_heading']);
        }
        // SEO
        if (array_key_exists('meta_title', $data)) {
            Setting::set('meta_title', $data['meta_title']);
        }
        if (array_key_exists('meta_description', $data)) {
            Setting::set('meta_description', $data['meta_description']);
        }
        if (array_key_exists('meta_keywords', $data)) {
            Setting::set('meta_keywords', $data['meta_keywords']);
        }
        if (array_key_exists('canonical_url', $data)) {
            Setting::set('canonical_url', $data['canonical_url']);
        }
        // Social
        if (array_key_exists('facebook_link', $data)) {
            Setting::set('facebook_link', $data['facebook_link']);
        }
        if (array_key_exists('whatsapp_link', $data)) {
            Setting::set('whatsapp_link', $data['whatsapp_link']);
        }

        // Files
        if (!empty($data['remove_logo'])) {
            Setting::set('app_logo_path', null);
        }
        if (!empty($data['remove_video'])) {
            Setting::set('landing_video_path', null);
        }

        if ($request->hasFile('app_logo')) {
            $path = $request->file('app_logo')->store('uploads/settings', 'public');
            Setting::set('app_logo_path', $path);
        }
        if ($request->hasFile('landing_video')) {
            $path = $request->file('landing_video')->store('uploads/settings', 'public');
            Setting::set('landing_video_path', $path);
        }

        // Clear all site caches after updating settings
        CacheService::clearModelCache('settings');
        CacheService::clearModelCache('site_settings');

        return redirect()->back()->with('success', 'Settings saved.');
    }
}
