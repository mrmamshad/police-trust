<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\NotableProject;
use App\Services\CacheService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class NotableProjectController extends Controller
{
    public function index()
    {
        $items = NotableProject::query()->orderBy('order')->paginate(12)->through(function ($r) {
            $img = null;
            if ($r->image_path) {
                $img = file_exists(public_path($r->image_path))
                    ? asset($r->image_path)
                    : asset('storage/'.$r->image_path);
            } else {
                $img = $r->image_url ?: null;
            }
            return [
                'id' => $r->id,
                'title' => $r->title,
                'order' => $r->order,
                'is_active' => $r->is_active,
                'image_url' => $img,
                'stats' => $r->stats,
            ];
        });
        return Inertia::render('admin/notable-projects/index', ['items' => $items]);
    }

    public function create()
    {
        return Inertia::render('admin/notable-projects/create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => ['required','string','max:255'],
            'image_url' => ['nullable','url'],
            'image_file' => ['nullable','image','max:4096'],
            'gallery_files' => ['nullable','array'],
            'gallery_files.*' => ['image','max:4096'],
            'stats' => ['nullable','array'],
            'stats.*' => ['string','max:255'],
            'order' => ['nullable','integer'],
            'is_active' => ['boolean'],
        ]);
        $path = null;
        if ($request->hasFile('image_file')) {
            $dir = public_path('notable_projects');
            if (!is_dir($dir)) @mkdir($dir, 0775, true);
            $file = $request->file('image_file');
            $name = time().'_'.uniqid().'.'.$file->getClientOriginalExtension();
            $file->move($dir, $name);
            $path = 'notable_projects/'.$name; // public relative path
        }

        $galleryPaths = [];
        if ($request->hasFile('gallery_files')) {
            $gdir = public_path('notable_projects/gallery');
            if (!is_dir($gdir)) @mkdir($gdir, 0775, true);
            foreach ($request->file('gallery_files') as $file) {
                $name = time().'_'.uniqid().'.'.$file->getClientOriginalExtension();
                $file->move($gdir, $name);
                $galleryPaths[] = 'notable_projects/gallery/'.$name;
            }
        }
        NotableProject::create([
            'title' => $data['title'],
            'image_url' => $data['image_url'] ?? null,
            'image_path' => $path,
            'gallery_paths' => $galleryPaths,
            'stats' => $data['stats'] ?? [],
            'order' => $data['order'] ?? 0,
            'is_active' => $data['is_active'] ?? true,
        ]);

        // Clear cache after creating new notable project
        CacheService::clearModelCache('notable_projects');

        return redirect('/admin/notable-projects');
    }

    public function edit(NotableProject $notableProject)
    {
        $img = null;
        if ($notableProject->image_path) {
            $img = file_exists(public_path($notableProject->image_path))
                ? asset($notableProject->image_path)
                : asset('storage/'.$notableProject->image_path);
        } else {
            $img = $notableProject->image_url ?: null;
        }
        $gallery = collect($notableProject->gallery_paths ?? [])->filter()->map(function ($p) {
            return file_exists(public_path($p)) ? asset($p) : asset('storage/'.$p);
        })->values()->all();
        return Inertia::render('admin/notable-projects/edit', [
            'item' => [
                'id' => $notableProject->id,
                'title' => $notableProject->title,
                'image_url' => $img,
                'stats' => $notableProject->stats,
                'order' => $notableProject->order,
                'is_active' => $notableProject->is_active,
                'gallery' => $gallery,
            ],
        ]);
    }

    public function update(Request $request, NotableProject $notableProject)
    {
        $data = $request->validate([
            'title' => ['required','string','max:255'],
            'image_url' => ['nullable','url'],
            'image_file' => ['nullable','image','max:4096'],
            'gallery_files' => ['nullable','array'],
            'gallery_files.*' => ['image','max:4096'],
            'stats' => ['nullable','array'],
            'stats.*' => ['string','max:255'],
            'order' => ['nullable','integer'],
            'is_active' => ['boolean'],
        ]);
        $path = $notableProject->image_path;
        if ($request->hasFile('image_file')) {
            // delete old
            if ($path) {
                if (file_exists(public_path($path))) @unlink(public_path($path));
                else Storage::disk('public')->delete($path);
            }
            $dir = public_path('notable_projects');
            if (!is_dir($dir)) @mkdir($dir, 0775, true);
            $file = $request->file('image_file');
            $name = time().'_'.uniqid().'.'.$file->getClientOriginalExtension();
            $file->move($dir, $name);
            $path = 'notable_projects/'.$name;
        }

        $galleryPaths = $notableProject->gallery_paths ?? [];
        if ($request->hasFile('gallery_files')) {
            $gdir = public_path('notable_projects/gallery');
            if (!is_dir($gdir)) @mkdir($gdir, 0775, true);
            foreach ($request->file('gallery_files') as $file) {
                $name = time().'_'.uniqid().'.'.$file->getClientOriginalExtension();
                $file->move($gdir, $name);
                $galleryPaths[] = 'notable_projects/gallery/'.$name;
            }
        }
        $notableProject->update([
            'title' => $data['title'],
            'image_url' => $data['image_url'] ?? $notableProject->image_url,
            'image_path' => $path,
            'gallery_paths' => $galleryPaths,
            'stats' => $data['stats'] ?? $notableProject->stats,
            'order' => $data['order'] ?? $notableProject->order,
            'is_active' => $data['is_active'] ?? $notableProject->is_active,
        ]);

        // Clear cache after updating notable project
        CacheService::clearModelCache('notable_projects');

        return redirect('/admin/notable-projects');
    }

    public function destroy(NotableProject $notableProject)
    {
        if ($notableProject->image_path) {
            if (file_exists(public_path($notableProject->image_path))) @unlink(public_path($notableProject->image_path));
            else Storage::disk('public')->delete($notableProject->image_path);
        }
        if (is_array($notableProject->gallery_paths)) {
            foreach ($notableProject->gallery_paths as $p) {
                if (!$p) continue;
                if (file_exists(public_path($p))) @unlink(public_path($p));
                else Storage::disk('public')->delete($p);
            }
        }
        $notableProject->delete();

        // Clear cache after deleting notable project
        CacheService::clearModelCache('notable_projects');

        return back();
    }
}
