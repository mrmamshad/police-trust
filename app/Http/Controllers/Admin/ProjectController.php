<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ProjectController extends Controller
{
    public function index()
    {
        $items = Project::query()->orderBy('order')->paginate(12)->through(function ($r) {
            $img = $r->image_path ? asset('storage/'.$r->image_path) : ($r->image_url ?: null);
            return [
                'id' => $r->id,
                'title' => $r->title,
                'status' => $r->status,
                'order' => $r->order,
                'is_active' => $r->is_active,
                'image_url' => $img,
            ];
        });
        return Inertia::render('admin/projects/index', ['items' => $items]);
    }

    public function create()
    {
        return Inertia::render('admin/projects/create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => ['required','string','max:255'],
            'description' => ['nullable','string'],
            'status' => ['required','in:upcoming,ongoing,complete'],
            'image_url' => ['nullable','url'],
            'image_file' => ['nullable','image','max:4096'],
            'order' => ['nullable','integer'],
            'is_active' => ['boolean'],
        ]);
        $path = null;
        if ($request->hasFile('image_file')) {
            $path = $request->file('image_file')->store('projects', 'public');
        }
        Project::create([
            'title' => $data['title'],
            'description' => $data['description'] ?? null,
            'status' => $data['status'],
            'image_url' => $data['image_url'] ?? null,
            'image_path' => $path,
            'order' => $data['order'] ?? 0,
            'is_active' => $data['is_active'] ?? true,
        ]);
        return redirect('/admin/projects');
    }

    public function edit(Project $project)
    {
        $img = $project->image_path ? asset('storage/'.$project->image_path) : ($project->image_url ?: null);
        return Inertia::render('admin/projects/edit', [
            'item' => [
                'id' => $project->id,
                'title' => $project->title,
                'description' => $project->description,
                'status' => $project->status,
                'image_url' => $img,
                'order' => $project->order,
                'is_active' => $project->is_active,
            ],
        ]);
    }

    public function update(Request $request, Project $project)
    {
        $data = $request->validate([
            'title' => ['required','string','max:255'],
            'description' => ['nullable','string'],
            'status' => ['required','in:upcoming,ongoing,complete'],
            'image_url' => ['nullable','url'],
            'image_file' => ['nullable','image','max:4096'],
            'order' => ['nullable','integer'],
            'is_active' => ['boolean'],
        ]);
        $path = $project->image_path;
        if ($request->hasFile('image_file')) {
            if ($path) Storage::disk('public')->delete($path);
            $path = $request->file('image_file')->store('projects', 'public');
        }
        $project->update([
            'title' => $data['title'],
            'description' => $data['description'] ?? $project->description,
            'status' => $data['status'],
            'image_url' => $data['image_url'] ?? $project->image_url,
            'image_path' => $path,
            'order' => $data['order'] ?? $project->order,
            'is_active' => $data['is_active'] ?? $project->is_active,
        ]);
        return redirect('/admin/projects');
    }

    public function destroy(Project $project)
    {
        if ($project->image_path) {
            Storage::disk('public')->delete($project->image_path);
        }
        $project->delete();
        return back();
    }
}
