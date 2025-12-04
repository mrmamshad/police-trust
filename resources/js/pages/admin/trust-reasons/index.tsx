import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, usePage, router } from '@inertiajs/react';

export default function TrustReasonIndex() {
  const { props }: any = usePage();
  const items = props.items?.data ?? [];

  return (
    <AppLayout breadcrumbs={[{ title: 'Admin', href: '/dashboard' }, { title: 'Trust Reasons', href: '' }]}>
      <Head title="Trust Reasons" />
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Why Trust Us - Items</h1>
        <Link href={'/admin/trust-reasons/create'} className="px-3 py-2 rounded bg-blue-600 text-white">Add New</Link>
      </div>
      <div className="overflow-x-auto rounded border">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Title</th>
              <th className="p-3">Order</th>
              <th className="p-3">Active</th>
              <th className="p-3">Image</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it: any) => (
              <tr key={it.id} className="border-t">
                <td className="p-3">{it.id}</td>
                <td className="p-3">{it.title}</td>
                <td className="p-3">{it.order}</td>
                <td className="p-3">{it.is_active ? 'Yes' : 'No'}</td>
                <td className="p-3">
                  {it.image_url && (
                    <img src={it.image_url} className="h-10 w-16 object-cover rounded" />
                  )}
                </td>
                <td className="p-3 space-x-2">
                  <Link href={`/admin/trust-reasons/${it.id}/edit`} className="text-blue-600">Edit</Link>
                  <button
                    onClick={() => {
                      if (confirm('Delete this item?')) {
                        router.delete(`/admin/trust-reasons/${it.id}`);
                      }
                    }}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
