<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Services\CacheService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class BlogPostController extends Controller
{
    public function index()
    {
        $items = BlogPost::query()->orderByDesc('published_at')->orderBy('order')->paginate(12)->through(function ($r) {
            $img = $r->image_path ? asset('storage/'.$r->image_path) : ($r->image_url ?: null);
            return [
                'id' => $r->id,
                'title' => $r->title,
                'excerpt' => $r->excerpt,
                'order' => $r->order,
                'is_active' => $r->is_active,
                'image_url' => $img,
                'published_at' => optional($r->published_at)->toDateString(),
            ];
        });
        return Inertia::render('admin/blog-posts/index', ['items' => $items]);
    }

    public function create()
    {
        return Inertia::render('admin/blog-posts/create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => ['required','string','max:255'],
            'excerpt' => ['nullable','string','max:500'],
            'body' => ['nullable','string'],
            'image_url' => ['nullable','url'],
            'image_file' => ['nullable','image','max:4096'],
            'published_at' => ['nullable','date'],
            'order' => ['nullable','integer'],
            'is_active' => ['boolean'],
        ]);
        $path = null;
        if ($request->hasFile('image_file')) {
            $path = $request->file('image_file')->store('blog_posts', 'public');
        }
        BlogPost::create([
            'title' => $data['title'],
            'excerpt' => $data['excerpt'] ?? null,
            'body' => $data['body'] ?? null,
            'image_url' => $data['image_url'] ?? null,
            'image_path' => $path,
            'published_at' => $data['published_at'] ?? now(),
            'order' => $data['order'] ?? 0,
            'is_active' => $data['is_active'] ?? true,
        ]);

        // Clear cache after creating new blog post
        CacheService::clearModelCache('blog_posts');

        return redirect('/admin/blog-posts');
    }

    public function edit(BlogPost $blogPost)
    {
        $img = $blogPost->image_path ? asset('storage/'.$blogPost->image_path) : ($blogPost->image_url ?: null);
        return Inertia::render('admin/blog-posts/edit', [
            'item' => [
                'id' => $blogPost->id,
                'title' => $blogPost->title,
                'excerpt' => $blogPost->excerpt,
                'body' => $blogPost->body,
                'image_url' => $img,
                'published_at' => optional($blogPost->published_at)->format('Y-m-d'),
                'order' => $blogPost->order,
                'is_active' => $blogPost->is_active,
            ],
        ]);
    }

    public function update(Request $request, BlogPost $blogPost)
    {
        $data = $request->validate([
            'title' => ['required','string','max:255'],
            'excerpt' => ['nullable','string','max:500'],
            'body' => ['nullable','string'],
            'image_url' => ['nullable','url'],
            'image_file' => ['nullable','image','max:4096'],
            'published_at' => ['nullable','date'],
            'order' => ['nullable','integer'],
            'is_active' => ['boolean'],
        ]);
        $path = $blogPost->image_path;
        if ($request->hasFile('image_file')) {
            if ($path) Storage::disk('public')->delete($path);
            $path = $request->file('image_file')->store('blog_posts', 'public');
        }
        $blogPost->update([
            'title' => $data['title'],
            'excerpt' => $data['excerpt'] ?? $blogPost->excerpt,
            'body' => $data['body'] ?? $blogPost->body,
            'image_url' => $data['image_url'] ?? $blogPost->image_url,
            'image_path' => $path,
            'published_at' => $data['published_at'] ?? $blogPost->published_at,
            'order' => $data['order'] ?? $blogPost->order,
            'is_active' => $data['is_active'] ?? $blogPost->is_active,
        ]);

        // Clear cache after updating blog post
        CacheService::clearModelCache('blog_posts');

        return redirect('/admin/blog-posts');
    }

    public function destroy(BlogPost $blogPost)
    {
        if ($blogPost->image_path) {
            Storage::disk('public')->delete($blogPost->image_path);
        }
        $blogPost->delete();

        // Clear cache after deleting blog post
        CacheService::clearModelCache('blog_posts');

        return back();
    }
}
