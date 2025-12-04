import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function SignatureProjectsIndex() {
  const { items } = usePage().props as any;

  return (
    <AppLayout breadcrumbs={[
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Signature Projects', href: '/admin/signature-projects' },
    ]}>
      <Head title="Signature Projects" />
      
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Signature Projects</h1>
            <p className="text-gray-600">Manage your signature projects showcase</p>
          </div>
          <Link
            href="/admin/signature-projects/create"
            className="rounded-lg bg-blue-700 px-4 py-2 text-white hover:bg-blue-800"
          >
            Add New Project
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.data.map((item: any) => (
            <div key={item.id} className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
              <div className="aspect-[16/10] w-full overflow-hidden">
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-500">
                    No Image
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                  <span className={`rounded-full px-2 py-1 text-xs font-semibold ${
                    item.status === 'completed' ? 'bg-green-100 text-green-800' :
                    item.status === 'ongoing' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-gray-600">{item.location}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                    item.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {item.is_active ? 'Active' : 'Inactive'}
                  </span>
                  <div className="flex space-x-2">
                    <Link
                      href={`/admin/signature-projects/${item.id}/edit`}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {items.data.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No signature projects found.</p>
            <Link
              href="/admin/signature-projects/create"
              className="mt-4 inline-block rounded-lg bg-blue-700 px-4 py-2 text-white hover:bg-blue-800"
            >
              Add Your First Project
            </Link>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
