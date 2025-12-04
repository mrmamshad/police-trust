import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, usePage, router } from '@inertiajs/react';

export default function NoticeIndex() {
  const { props }: any = usePage();
  const items = props.items?.data ?? [];

  return (
    <AppLayout breadcrumbs={[{ title: 'Admin', href: '/dashboard' }, { title: 'Circulars', href: '' }]}>
      <Head title="Circulars" />
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Circulars</h1>
        <Link href={'/admin/notices/create'} className="px-3 py-2 rounded bg-blue-600 text-white">Add New</Link>
      </div>
      <div className="overflow-x-auto rounded border">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Message</th>
              <th className="p-3">Type</th>
              <th className="p-3">Active</th>
              <th className="p-3">Created</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it: any) => (
              <tr key={it.id} className="border-t">
                <td className="p-3">{it.id}</td>
                <td className="p-3 max-w-xl truncate" title={it.message}>{it.message}</td>
                <td className="p-3 uppercase">{it.type}</td>
                <td className="p-3">{it.is_active ? 'Yes' : 'No'}</td>
                <td className="p-3">{new Date(it.created_at).toLocaleString()}</td>
                <td className="p-3 space-x-2">
                  <Link href={`/admin/notices/${it.id}/edit`} className="text-blue-600">Edit</Link>
                  <button
                    onClick={() => {
                      if (confirm('Delete this notice?')) {
                        router.delete(`/admin/notices/${it.id}`);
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
              <tr><td className="p-4" colSpan={6}>No circulars found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
