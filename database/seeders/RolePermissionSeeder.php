<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RolePermissionSeeder extends Seeder
{
    public function run(): void
    {
        // Define permissions
        $perms = [
            'blog.create','blog.edit','blog.delete',
            'notable.create','notable.edit','notable.delete',
            'trust.create','trust.edit','trust.delete',
            'achievement.create','achievement.edit','achievement.delete',
            'signature.create','signature.edit','signature.delete',
            'user.manage',
        ];

        foreach ($perms as $p) {
            Permission::findOrCreate($p, 'web');
        }

        // Define roles
        $admin = Role::findOrCreate('admin', 'web');
        $editor = Role::findOrCreate('editor', 'web');
        $viewer = Role::findOrCreate('viewer', 'web');

        // Assign permissions
        $admin->givePermissionTo(Permission::all());
        $editor->givePermissionTo([
            'blog.create','blog.edit','blog.delete',
            'notable.create','notable.edit','notable.delete',
            'achievement.create','achievement.edit','achievement.delete',
            'signature.create','signature.edit','signature.delete',
        ]);
        // viewer gets no write permissions
    }
}
