<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SignatureProject;
use App\Services\CacheService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class SignatureProjectController extends Controller
{
    public function index()
    {
        $items = SignatureProject::query()
            ->orderBy('order')
            ->paginate(12)
            ->through(function ($r) {
                $img = $r->image_path ? asset('storage/'.$r->image_path) : ($r->image_url ?: null);
                return [
                    'id' => $r->id,
                    'title' => $r->title,
                    'location' => $r->location,
                    'status' => $r->status,
                    'order' => $r->order,
                    'is_active' => $r->is_active,
                    'image_url' => $img,
                ];
            });
        
        return Inertia::render('admin/signature-projects/index', ['items' => $items]);
    }

    public function create()
    {
        return Inertia::render('admin/signature-projects/create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'location' => ['required', 'string', 'max:255'],
            'status' => ['required', 'in:upcoming,ongoing,completed'],
            'description' => ['nullable', 'string'],
            'image_url' => ['nullable', 'url'],
            'image_file' => ['nullable', 'image', 'max:4096'],
            'gallery_files' => ['nullable','array'],
            'gallery_files.*' => ['image','max:4096'],
            'order' => ['nullable', 'integer'],
            'is_active' => ['boolean'],
        ]);

        $path = null;
        if ($request->hasFile('image_file')) {
            $dir = public_path('signature_projects');
            if (!is_dir($dir)) @mkdir($dir, 0775, true);
            $file = $request->file('image_file');
            $name = time().'_'.uniqid().'.'.$file->getClientOriginalExtension();
            $file->move($dir, $name);
            $path = 'signature_projects/'.$name; // public relative path
        }

        $galleryPaths = [];
        if ($request->hasFile('gallery_files')) {
            $gdir = public_path('signature_projects/gallery');
            if (!is_dir($gdir)) @mkdir($gdir, 0775, true);
            foreach ($request->file('gallery_files') as $file) {
                $name = time().'_'.uniqid().'.'.$file->getClientOriginalExtension();
                $file->move($gdir, $name);
                $galleryPaths[] = 'signature_projects/gallery/'.$name;
            }
        }

        SignatureProject::create([
            'title' => $data['title'],
            'location' => $data['location'],
            'status' => $data['status'],
            'description' => $data['description'] ?? null,
            'image_url' => $data['image_url'] ?? null,
            'image_path' => $path,
            'gallery_paths' => $galleryPaths,
            'order' => $data['order'] ?? 0,
            'is_active' => $data['is_active'] ?? true,
        ]);

        // Clear cache after creating new signature project
        CacheService::clearModelCache('signature_projects');

        return redirect('/admin/signature-projects');
    }

    public function edit(SignatureProject $signatureProject)
    {
        $img = null;
        if ($signatureProject->image_path) {
            $img = file_exists(public_path($signatureProject->image_path))
                ? asset($signatureProject->image_path)
                : asset('storage/'.$signatureProject->image_path);
        } else {
            $img = $signatureProject->image_url ?: null;
        }
        $gallery = collect($signatureProject->gallery_paths ?? [])->filter()->map(function ($p) {
            return file_exists(public_path($p)) ? asset($p) : asset('storage/'.$p);
        })->values()->all();
        
        return Inertia::render('admin/signature-projects/edit', [
            'item' => [
                'id' => $signatureProject->id,
                'title' => $signatureProject->title,
                'location' => $signatureProject->location,
                'status' => $signatureProject->status,
                'description' => $signatureProject->description,
                'image_url' => $img,
                'gallery' => $gallery,
                'order' => $signatureProject->order,
                'is_active' => $signatureProject->is_active,
            ],
        ]);
    }

    public function update(Request $request, SignatureProject $signatureProject)
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'location' => ['required', 'string', 'max:255'],
            'status' => ['required', 'in:upcoming,ongoing,completed'],
            'description' => ['nullable', 'string'],
            'image_url' => ['nullable', 'url'],
            'image_file' => ['nullable', 'image', 'max:4096'],
            'gallery_files' => ['nullable','array'],
            'gallery_files.*' => ['image','max:4096'],
            'order' => ['nullable', 'integer'],
            'is_active' => ['boolean'],
        ]);

        $path = $signatureProject->image_path;
        if ($request->hasFile('image_file')) {
            // Delete old image if exists
            if ($signatureProject->image_path) {
                if (file_exists(public_path($signatureProject->image_path))) @unlink(public_path($signatureProject->image_path));
                else Storage::disk('public')->delete($signatureProject->image_path);
            }
            $dir = public_path('signature_projects');
            if (!is_dir($dir)) @mkdir($dir, 0775, true);
            $file = $request->file('image_file');
            $name = time().'_'.uniqid().'.'.$file->getClientOriginalExtension();
            $file->move($dir, $name);
            $path = 'signature_projects/'.$name;
        }

        $galleryPaths = $signatureProject->gallery_paths ?? [];
        if ($request->hasFile('gallery_files')) {
            $gdir = public_path('signature_projects/gallery');
            if (!is_dir($gdir)) @mkdir($gdir, 0775, true);
            foreach ($request->file('gallery_files') as $file) {
                $name = time().'_'.uniqid().'.'.$file->getClientOriginalExtension();
                $file->move($gdir, $name);
                $galleryPaths[] = 'signature_projects/gallery/'.$name;
            }
        }

        $signatureProject->update([
            'title' => $data['title'],
            'location' => $data['location'],
            'status' => $data['status'],
            'description' => $data['description'] ?? null,
            'image_url' => $data['image_url'] ?? null,
            'image_path' => $path,
            'gallery_paths' => $galleryPaths,
            'order' => $data['order'] ?? 0,
            'is_active' => $data['is_active'] ?? true,
        ]);

        // Clear cache after updating signature project
        CacheService::clearModelCache('signature_projects');

        return redirect('/admin/signature-projects');
    }

    public function destroy(SignatureProject $signatureProject)
    {
        // Delete image if exists
        if ($signatureProject->image_path) {
            if (file_exists(public_path($signatureProject->image_path))) @unlink(public_path($signatureProject->image_path));
            else Storage::disk('public')->delete($signatureProject->image_path);
        }
        if (is_array($signatureProject->gallery_paths)) {
            foreach ($signatureProject->gallery_paths as $p) {
                if (!$p) continue;
                if (file_exists(public_path($p))) @unlink(public_path($p));
                else Storage::disk('public')->delete($p);
            }
        }

        $signatureProject->delete();

        // Clear cache after deleting signature project
        CacheService::clearModelCache('signature_projects');

        return redirect('/admin/signature-projects');
    }
}