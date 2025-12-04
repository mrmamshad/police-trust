<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Achievement;
use App\Services\CacheService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AchievementController extends Controller
{
    public function index()
    {
        $items = Achievement::query()->orderBy('order')->paginate(20)->through(function ($r) {
            return [
                'id' => $r->id,
                'title' => $r->title,
                'value' => $r->value,
                'formatter' => $r->formatter,
                'order' => $r->order,
                'is_active' => $r->is_active,
            ];
        });
        return Inertia::render('admin/achievements/index', ['items' => $items]);
    }

    public function create()
    {
        return Inertia::render('admin/achievements/create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => ['required','string','max:255'],
            'value' => ['required','integer','min:0'],
            'formatter' => ['required','in:integer,thousands_k,thousands_k_plus'],
            'order' => ['nullable','integer','min:0'],
            'is_active' => ['boolean'],
        ]);
        Achievement::create([
            'title' => $data['title'],
            'value' => $data['value'],
            'formatter' => $data['formatter'],
            'order' => $data['order'] ?? 0,
            'is_active' => $data['is_active'] ?? true,
        ]);

        // Clear cache after creating new achievement
        CacheService::clearModelCache('achievements');

        return redirect('/admin/achievements');
    }

    public function edit(Achievement $achievement)
    {
        return Inertia::render('admin/achievements/edit', [
            'item' => $achievement,
        ]);
    }

    public function update(Request $request, Achievement $achievement)
    {
        $data = $request->validate([
            'title' => ['required','string','max:255'],
            'value' => ['required','integer','min:0'],
            'formatter' => ['required','in:integer,thousands_k,thousands_k_plus'],
            'order' => ['nullable','integer','min:0'],
            'is_active' => ['boolean'],
        ]);
        $achievement->update($data);

        // Clear cache after updating achievement
        CacheService::clearModelCache('achievements');

        return redirect('/admin/achievements');
    }

    public function destroy(Achievement $achievement)
    {
        $achievement->delete();

        // Clear cache after deleting achievement
        CacheService::clearModelCache('achievements');

        return back();
    }
}
