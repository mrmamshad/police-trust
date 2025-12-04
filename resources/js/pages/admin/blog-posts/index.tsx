import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router, usePage } from '@inertiajs/react';

export default function BlogPostsIndex() {
  const { props }: any = usePage();
  const items = props.items?.data ?? [];

  return (
    <AppLayout breadcrumbs={[{ title: 'Admin', href: '/dashboard' }, { title: 'Blog Posts', href: '' }]}>
      <Head title="Blog Posts" />
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Blog Posts</h1>
        <Link href={'/admin/blog-posts/create'} className="rounded bg-blue-600 px-3 py-2 text-white">Add New</Link>
      </div>
      <div className="overflow-x-auto rounded border">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Title</th>
              <th className="p-3">Published</th>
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
                <td className="p-3">{it.published_at ?? ''}</td>
                <td className="p-3">{it.order}</td>
                <td className="p-3">{it.is_active ? 'Yes' : 'No'}</td>
                <td className="p-3">
                  {it.image_url && (
                    <img src={it.image_url} className="h-10 w-16 rounded object-cover" />
                  )}
                </td>
                <td className="space-x-2 p-3">
                  <Link href={`/admin/blog-posts/${it.id}/edit`} className="text-blue-600">Edit</Link>
                  <button
                    onClick={() => {
                      if (confirm('Delete this post?')) {
                        router.delete(`/admin/blog-posts/${it.id}`);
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
                <td className="p-6 text-center text-gray-600" colSpan={7}>No posts found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
