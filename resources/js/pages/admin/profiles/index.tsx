import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, usePage, router } from '@inertiajs/react';

const resolveImg = (val?: string) => {
  if (!val) return '';
  if (/^(https?:)?\/\//i.test(val) || val.startsWith('data:')) return val; // absolute or data URI
  if (val.startsWith('/')) return val; // already a root-relative path
  return `/${val.replace(/^\/+/, '')}`; // relative path under public (e.g. profiles/avatars/...)
};

export default function ProfilesIndex() {
  const { props }: any = usePage();
  const items = props.items?.data ?? [];

  return (
    <AppLayout breadcrumbs={[{ title: 'Admin', href: '/dashboard' }, { title: 'Profiles', href: '' }]}> 
      <Head title="Profiles" />
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Profiles</h1>
        <Link href={'/admin/profiles/create'} className="rounded bg-blue-600 px-3 py-2 text-white">Add New</Link>
      </div>
      <div className="overflow-x-auto rounded border">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Name</th>
              <th className="p-3">Title</th>
              <th className="p-3">Order</th>
              <th className="p-3">Active</th>
              <th className="p-3">Avatar</th>
              <th className="p-3">Cover</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it: any) => (
              <tr key={it.id} className="border-t">
                <td className="p-3">{it.id}</td>
                <td className="p-3">{it.name}</td>
                <td className="p-3">{it.title}</td>
                <td className="p-3">{it.order}</td>
                <td className="p-3">{it.is_active ? 'Yes' : 'No'}</td>
                <td className="p-3">{it.avatar && <img src={resolveImg(it.avatar)} className="h-10 w-10 rounded-full object-cover" />}</td>
                <td className="p-3">{it.cover && <img src={resolveImg(it.cover)} className="h-10 w-16 rounded object-cover" />}</td>
                <td className="space-x-2 p-3">
                  <Link href={`/admin/profiles/${it.id}/edit`} className="text-blue-600">Edit</Link>
                  <button
                    onClick={() => {
                      if (confirm('Delete this item?')) {
                        router.delete(`/admin/profiles/${it.id}`);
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
