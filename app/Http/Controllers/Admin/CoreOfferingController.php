<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CoreOffering;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class CoreOfferingController extends Controller
{
    public function index()
    {
        $items = CoreOffering::query()
            ->orderBy('order')
            ->paginate(12)
            ->through(function ($r) {
                $img = $r->image_path ? asset('storage/'.$r->image_path) : ($r->image_url ?: null);
                return [
                    'id' => $r->id,
                    'title' => $r->title,
                    'order' => $r->order,
                    'is_active' => $r->is_active,
                    'image_url' => $img,
                ];
            });

        return Inertia::render('admin/core-offerings/index', [
            'items' => $items,
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/core-offerings/create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => ['required','string','max:255'],
            'body' => ['nullable','string'],
            'image_url' => ['nullable','url'],
            'image_file' => ['nullable','image','max:4096'],
            'order' => ['nullable','integer'],
            'is_active' => ['boolean'],
        ]);

        $path = null;
        if ($request->hasFile('image_file')) {
            $path = $request->file('image_file')->store('core_offerings', 'public');
        }

        CoreOffering::create([
            'title' => $data['title'],
            'body' => $data['body'] ?? null,
            'image_url' => $data['image_url'] ?? null,
            'image_path' => $path,
            'order' => $data['order'] ?? 0,
            'is_active' => $data['is_active'] ?? true,
        ]);

        return redirect()->route('admin.core-offerings.index')->with('success', 'Created');
    }

    public function edit(CoreOffering $coreOffering)
    {
        $img = $coreOffering->image_path ? asset('storage/'.$coreOffering->image_path) : ($coreOffering->image_url ?: null);
        return Inertia::render('admin/core-offerings/edit', [
            'item' => [
                'id' => $coreOffering->id,
                'title' => $coreOffering->title,
                'body' => $coreOffering->body,
                'order' => $coreOffering->order,
                'is_active' => $coreOffering->is_active,
                'image_url' => $img,
            ],
        ]);
    }

    public function update(Request $request, CoreOffering $coreOffering)
    {
        $data = $request->validate([
            'title' => ['required','string','max:255'],
            'body' => ['nullable','string'],
            'image_url' => ['nullable','url'],
            'image_file' => ['nullable','image','max:4096'],
            'order' => ['nullable','integer'],
            'is_active' => ['boolean'],
        ]);

        $path = $coreOffering->image_path;
        if ($request->hasFile('image_file')) {
            if ($path) Storage::disk('public')->delete($path);
            $path = $request->file('image_file')->store('core_offerings', 'public');
        }

        $coreOffering->update([
            'title' => $data['title'],
            'body' => $data['body'] ?? null,
            'image_url' => $data['image_url'] ?? $coreOffering->image_url,
            'image_path' => $path,
            'order' => $data['order'] ?? $coreOffering->order,
            'is_active' => $data['is_active'] ?? $coreOffering->is_active,
        ]);

        return redirect()->route('admin.core-offerings.index')->with('success', 'Updated');
    }

    public function destroy(CoreOffering $coreOffering)
    {
        if ($coreOffering->image_path) {
            Storage::disk('public')->delete($coreOffering->image_path);
        }
        $coreOffering->delete();
        return back()->with('success', 'Deleted');
    }
}
