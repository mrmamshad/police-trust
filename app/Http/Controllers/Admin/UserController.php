<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Invoice;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class UserController extends Controller
{
    public function index()
    {
        $items = User::query()
            ->when(auth()->check(), function ($q) {
                $q->where('id', '!=', auth()->id());
            })
            ->orderByDesc('id')
            ->paginate(20)
            ->through(function (User $u) {
                return [
                    'id' => $u->id,
                    'name' => $u->name,
                    'email' => $u->email,
                    'username' => $u->username,
                    'mobile_number' => $u->mobile_number,
                    'car_id' => $u->car_id,
                    'registered_at' => optional($u->registered_at)->toDateString(),
                    'is_active' => (bool) $u->is_active,
                    'roles' => $u->getRoleNames(),
                ];
            });
        $roles = Role::query()->orderBy('name')->get(['id','name']);
        return Inertia::render('admin/users/index', [
            'items' => $items,
            'roles' => $roles,
        ]);
    }

    public function create()
    {
        $roles = Role::query()->orderBy('name')->get(['id','name']);
        $permissions = Permission::query()->orderBy('name')->pluck('name');
        return Inertia::render('admin/users/create', [
            'roles' => $roles,
            'permissions' => $permissions,
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['nullable','string','max:255'],
            'email' => ['nullable','email','max:255','unique:users,email'],
            'username' => ['nullable','string','max:255','unique:users,username'],
            'mobile_number' => ['nullable','string','max:50'],
            'car_id' => ['nullable','string','max:100'],
            'registered_at' => ['nullable','date'],
            'is_active' => ['boolean'],
            'roles' => ['array'],
            'roles.*' => ['string'], // role names
            'permissions' => ['array'],
            'permissions.*' => ['string'],
        ]);

        $password = str()->random(12);
        $user = User::create([
            'name' => $data['name'] ?? ($data['username'] ?? 'User'),
            'email' => $data['email'] ?? null,
            'password' => Hash::make($password),
            'username' => $data['username'] ?? null,
            'mobile_number' => $data['mobile_number'] ?? null,
            'car_id' => $data['car_id'] ?? null,
            'registered_at' => $data['registered_at'] ?? now()->toDateString(),
            'is_active' => $data['is_active'] ?? true,
        ]);

        // Sync roles by name
        if (!empty($data['roles'])) {
            $user->syncRoles($data['roles']);
        }
        // Sync direct permissions
        if (!empty($data['permissions'])) {
            $user->syncPermissions($data['permissions']);
        }

        // Generate invoice
        $invoiceNo = 'INV-'.now()->format('Ymd').'-'.$user->id;
        Invoice::create([
            'user_id' => $user->id,
            'invoice_no' => $invoiceNo,
            'amount' => 0,
            'issued_at' => now()->toDateString(),
            'meta' => [
                'created_by' => $request->user()->id,
            ],
        ]);

        return redirect('/admin/users')->with('success', 'User created successfully and invoice generated.');
    }

    public function edit(User $user)
    {
        $roles = Role::query()->orderBy('name')->get(['id','name']);
        $permissions = Permission::query()->orderBy('name')->pluck('name');
        $item = [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'username' => $user->username,
            'mobile_number' => $user->mobile_number,
            'car_id' => $user->car_id,
            'registered_at' => optional($user->registered_at)->toDateString(),
            'is_active' => (bool) $user->is_active,
            'roles' => $user->getRoleNames(),
            'permissions' => $user->getAllPermissions()->pluck('name'),
        ];
        return Inertia::render('admin/users/edit', [
            'item' => $item,
            'roles' => $roles,
            'permissions' => $permissions,
        ]);
    }

    public function update(Request $request, User $user)
    {
        $data = $request->validate([
            'name' => ['required','string','max:255'],
            'email' => ['nullable','email','max:255','unique:users,email,'.$user->id],
            'username' => ['nullable','string','max:255','unique:users,username,'.$user->id],
            'mobile_number' => ['nullable','string','max:50'],
            'car_id' => ['nullable','string','max:100'],
            'registered_at' => ['nullable','date'],
            'is_active' => ['boolean'],
            'roles' => ['array'],
            'roles.*' => ['string'],
            'permissions' => ['array'],
            'permissions.*' => ['string'],
        ]);

        $user->update([
            'name' => $data['name'] ?? $user->name,
            'email' => $data['email'] ?? null,
            'username' => $data['username'] ?? null,
            'mobile_number' => $data['mobile_number'] ?? null,
            'car_id' => $data['car_id'] ?? null,
            'registered_at' => $data['registered_at'] ?? $user->registered_at,
            'is_active' => $data['is_active'] ?? $user->is_active,
        ]);

        if (isset($data['roles'])) {
            $user->syncRoles($data['roles']);
        }
        if (isset($data['permissions'])) {
            $user->syncPermissions($data['permissions']);
        }

        return redirect('/admin/users');
    }

    public function destroy(User $user)
    {
        $user->delete();
        return back()->with('success', 'User deleted successfully.');
    }
}
