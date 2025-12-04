import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router, usePage } from '@inertiajs/react';

export default function AchievementsIndex() {
  const { props }: any = usePage();
  const items = props.items?.data ?? [];

  return (
    <AppLayout breadcrumbs={[{ title: 'Admin', href: '/dashboard' }, { title: 'Achievements', href: '' }]}>
      <Head title="Achievements" />
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Achievements</h1>
        <Link href={'/admin/achievements/create'} className="rounded bg-blue-600 px-3 py-2 text-white">Add New</Link>
      </div>
      <div className="overflow-x-auto rounded border">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Title</th>
              <th className="p-3">Value</th>
              <th className="p-3">Formatter</th>
              <th className="p-3">Order</th>
              <th className="p-3">Active</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it: any) => (
              <tr key={it.id} className="border-t">
                <td className="p-3">{it.id}</td>
                <td className="p-3">{it.title}</td>
                <td className="p-3">{it.value}</td>
                <td className="p-3">{it.formatter}</td>
                <td className="p-3">{it.order}</td>
                <td className="p-3">{it.is_active ? 'Yes' : 'No'}</td>
                <td className="space-x-2 p-3">
                  <Link href={`/admin/achievements/${it.id}/edit`} className="text-blue-600">Edit</Link>
                  <button
                    onClick={() => {
                      if (confirm('Delete this item?')) {
                        router.delete(`/admin/achievements/${it.id}`);
                      }
                    }}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td className="p-6 text-center text-gray-600" colSpan={7}>No items found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
