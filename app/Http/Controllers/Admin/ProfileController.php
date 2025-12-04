<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Profile;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ProfileController extends Controller
{
    public function index()
    {
        $items = Profile::query()->orderBy('order')->paginate(15)->through(function ($r) {
            return [
                'id' => $r->id,
                'name' => $r->name,
                'title' => $r->title,
                'order' => $r->order,
                'is_active' => $r->is_active,
                // Store avatar_path/cover_path as paths under public/, expose as root-relative
                'avatar' => $r->avatar_path ? '/'.ltrim($r->avatar_path, '/') : ($r->avatar_url ?: null),
                'cover'  => $r->cover_path  ? '/'.ltrim($r->cover_path,  '/') : ($r->cover_url  ?: null),
            ];
        });
        return Inertia::render('admin/profiles/index', ['items' => $items]);
    }

    public function create()
    {
        return Inertia::render('admin/profiles/create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required','string','max:255'],
            'title' => ['nullable','string','max:255'],
            'avatar_url' => ['nullable','url'],
            'avatar_file' => ['nullable','image','max:4096'],
            'cover_url' => ['nullable','url'],
            'cover_file' => ['nullable','image','max:6144'],
            'order' => ['nullable','integer'],
            'is_active' => ['boolean'],
        ]);
        $avatarPath = null; $coverPath = null;
        if ($request->hasFile('avatar_file')) {
            $avatarFile = $request->file('avatar_file');
            $dir = public_path('profiles/avatars');
            File::ensureDirectoryExists($dir);
            $filename = time().'_'.Str::random(20).'.'.$avatarFile->getClientOriginalExtension();
            $avatarFile->move($dir, $filename);
            $avatarPath = 'profiles/avatars/'.$filename;
        }
        if ($request->hasFile('cover_file')) {
            $coverFile = $request->file('cover_file');
            $dir = public_path('profiles/covers');
            File::ensureDirectoryExists($dir);
            $filename = time().'_'.Str::random(20).'.'.$coverFile->getClientOriginalExtension();
            $coverFile->move($dir, $filename);
            $coverPath = 'profiles/covers/'.$filename;
        }
        Profile::create([
            'name' => $data['name'],
            'title' => $data['title'] ?? null,
            'avatar_url' => $data['avatar_url'] ?? null,
            'avatar_path' => $avatarPath,
            'cover_url' => $data['cover_url'] ?? null,
            'cover_path' => $coverPath,
            'order' => $data['order'] ?? 0,
            'is_active' => $data['is_active'] ?? true,
        ]);
        return redirect()->route('admin.profiles.index');
    }

    public function edit(Profile $profile)
    {
        return Inertia::render('admin/profiles/edit', [
            'item' => [
                'id' => $profile->id,
                'name' => $profile->name,
                'title' => $profile->title,
                'order' => $profile->order,
                'is_active' => $profile->is_active,
                'avatar' => $profile->avatar_path ? '/'.ltrim($profile->avatar_path, '/') : ($profile->avatar_url ?: null),
                'cover'  => $profile->cover_path  ? '/'.ltrim($profile->cover_path,  '/') : ($profile->cover_url  ?: null),
                'avatar_url' => $profile->avatar_url,
                'cover_url' => $profile->cover_url,
            ],
        ]);
    }

    public function update(Request $request, Profile $profile)
    {
        $data = $request->validate([
            'name' => ['required','string','max:255'],
            'title' => ['nullable','string','max:255'],
            'avatar_url' => ['nullable','url'],
            'avatar_file' => ['nullable','image','max:4096'],
            'cover_url' => ['nullable','url'],
            'cover_file' => ['nullable','image','max:6144'],
            'order' => ['nullable','integer'],
            'is_active' => ['boolean'],
        ]);
        $avatarPath = $profile->avatar_path; $coverPath = $profile->cover_path;
        if ($request->hasFile('avatar_file')) {
            if ($avatarPath) File::delete(public_path($avatarPath));
            $avatarFile = $request->file('avatar_file');
            $dir = public_path('profiles/avatars');
            File::ensureDirectoryExists($dir);
            $filename = time().'_'.Str::random(20).'.'.$avatarFile->getClientOriginalExtension();
            $avatarFile->move($dir, $filename);
            $avatarPath = 'profiles/avatars/'.$filename;
        }
        if ($request->hasFile('cover_file')) {
            if ($coverPath) File::delete(public_path($coverPath));
            $coverFile = $request->file('cover_file');
            $dir = public_path('profiles/covers');
            File::ensureDirectoryExists($dir);
            $filename = time().'_'.Str::random(20).'.'.$coverFile->getClientOriginalExtension();
            $coverFile->move($dir, $filename);
            $coverPath = 'profiles/covers/'.$filename;
        }
        $profile->update([
            'name' => $data['name'],
            'title' => $data['title'] ?? $profile->title,
            'avatar_url' => $data['avatar_url'] ?? $profile->avatar_url,
            'avatar_path' => $avatarPath,
            'cover_url' => $data['cover_url'] ?? $profile->cover_url,
            'cover_path' => $coverPath,
            'order' => $data['order'] ?? $profile->order,
            'is_active' => $data['is_active'] ?? $profile->is_active,
        ]);
        return redirect()->route('admin.profiles.index');
    }

    public function destroy(Profile $profile)
    {
        if ($profile->avatar_path) File::delete(public_path($profile->avatar_path));
        if ($profile->cover_path) File::delete(public_path($profile->cover_path));
        $profile->delete();
        return back();
    }
}
