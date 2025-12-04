<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Notice;
use App\Services\CacheService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class NoticeController extends Controller
{
    public function index()
    {
        $items = Notice::query()
            ->orderByDesc('created_at')
            ->paginate(12);

        return Inertia::render('admin/notices/index', [
            'items' => $items,
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/notices/create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'message' => ['required','string','max:2000'],
            'type' => ['nullable','in:info,warning,urgent'],
            'is_active' => ['sometimes','boolean'],
        ]);
        $data['type'] = $data['type'] ?? 'urgent';
        $data['is_active'] = $request->boolean('is_active', true);

        Notice::create($data);
        CacheService::clearModelCache('notices');

        return redirect()->route('admin.notices.index')->with('success', 'Notice created');
    }

    public function edit(Notice $notice)
    {
        return Inertia::render('admin/notices/edit', [
            'item' => $notice,
        ]);
    }

    public function update(Request $request, Notice $notice)
    {
        $data = $request->validate([
            'message' => ['required','string','max:2000'],
            'type' => ['nullable','in:info,warning,urgent'],
            'is_active' => ['sometimes','boolean'],
        ]);
        $data['type'] = $data['type'] ?? 'urgent';
        $data['is_active'] = $request->boolean('is_active', $notice->is_active);

        $notice->update($data);
        CacheService::clearModelCache('notices');

        return redirect()->route('admin.notices.index')->with('success', 'Notice updated');
    }

    public function destroy(Notice $notice)
    {
        $notice->delete();
        CacheService::clearModelCache('notices');

        return redirect()->route('admin.notices.index')->with('success', 'Notice deleted');
    }
}
