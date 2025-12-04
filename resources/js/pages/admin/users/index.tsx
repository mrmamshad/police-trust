import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router, usePage } from '@inertiajs/react';

export default function UsersIndex() {
  const { props }: any = usePage();
  const items = props.items?.data ?? [];

  return (
    <AppLayout breadcrumbs={[{ title: 'Admin', href: '/dashboard' }, { title: 'Users', href: '' }]}>
      <Head title="Users" />
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Users</h1>
        <Link href={'/admin/users/create'} className="rounded bg-blue-600 px-3 py-2 text-white">Add User</Link>
      </div>
      <div className="overflow-x-auto rounded border">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Name</th>
              <th className="p-3">Username</th>
              <th className="p-3">Mobile</th>
              {/* <th className="p-3">Car ID</th> */}
              <th className="p-3">Registered</th>
              <th className="p-3">Active</th>
              <th className="p-3">Roles</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((u: any) => (
              <tr key={u.id} className="border-t">
                <td className="p-3">{u.id}</td>
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.username}</td>
                <td className="p-3">{u.mobile_number}</td>
                <td className="p-3">{u.car_id}</td>
                <td className="p-3">{u.registered_at}</td>
                <td className="p-3">{u.is_active ? 'Yes' : 'No'}</td>
                <td className="p-3">{(u.roles || []).join(', ')}</td>
                <td className="space-x-2 p-3">
                  <Link href={`/admin/users/${u.id}/edit`} className="text-blue-600">Edit</Link>
                  <button
                    onClick={() => { if (confirm('Delete this user?')) router.delete(`/admin/users/${u.id}`) }}
                    className="text-red-600"
                  >Delete</button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td className="p-6 text-center text-gray-600" colSpan={9}>No users found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
