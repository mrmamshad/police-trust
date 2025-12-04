<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\TrustReason;
use App\Services\CacheService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Illuminate\Validation\Rule;

class TrustReasonController extends Controller
{
    public function index()
    {
        $items = TrustReason::query()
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
        return Inertia::render('admin/trust-reasons/index', [
            'items' => $items,
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/trust-reasons/create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => ['required','string','max:255'],
            'body' => ['nullable','string'],
            'image_url' => ['nullable','string','url'],
            'image_file' => ['nullable','image','max:4096'],
            'order' => ['nullable','integer','min:0'],
            'is_active' => ['sometimes','boolean'],
        ]);

        if ($request->hasFile('image_file')) {
            $path = $request->file('image_file')->store('trust_reasons', 'public');
            $data['image_path'] = $path;
        }

        $data['is_active'] = $request->boolean('is_active', true);
        $data['order'] = $data['order'] ?? 0;

        TrustReason::create($data);

        // Clear cache after creating new trust reason
        CacheService::clearModelCache('trust_reasons');

        return redirect()->route('admin.trust-reasons.index')->with('success', 'Created');
    }

    public function edit(TrustReason $trust_reason)
    {
        return Inertia::render('admin/trust-reasons/edit', [
            'item' => $trust_reason,
        ]);
    }

    public function update(Request $request, TrustReason $trust_reason)
    {
        $data = $request->validate([
            'title' => ['required','string','max:255'],
            'body' => ['nullable','string'],
            'image_url' => ['nullable','string','url'],
            'image_file' => ['nullable','image','max:4096'],
            'order' => ['nullable','integer','min:0'],
            'is_active' => ['sometimes','boolean'],
        ]);

        if ($request->hasFile('image_file')) {
            // delete old file if exists
            if ($trust_reason->image_path && Storage::disk('public')->exists($trust_reason->image_path)) {
                Storage::disk('public')->delete($trust_reason->image_path);
            }
            $path = $request->file('image_file')->store('trust_reasons', 'public');
            $data['image_path'] = $path;
        }

        $data['is_active'] = $request->boolean('is_active', $trust_reason->is_active);
        $trust_reason->update($data);

        // Clear cache after updating trust reason
        CacheService::clearModelCache('trust_reasons');

        return redirect()->route('admin.trust-reasons.index')->with('success', 'Updated');
    }

    public function destroy(TrustReason $trust_reason)
    {
        if ($trust_reason->image_path && Storage::disk('public')->exists($trust_reason->image_path)) {
            Storage::disk('public')->delete($trust_reason->image_path);
        }
        $trust_reason->delete();

        // Clear cache after deleting trust reason
        CacheService::clearModelCache('trust_reasons');

        return redirect()->route('admin.trust-reasons.index')->with('success', 'Deleted');
    }
}
