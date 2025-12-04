import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function BlogPostsEdit() {
  const { props }: any = usePage();
  const item = props.item;

  const { data, setData, post, processing, errors } = useForm({
    _method: 'PUT',
    title: item?.title ?? '',
    excerpt: item?.excerpt ?? '',
    body: item?.body ?? '',
    image_url: item?.image_url ?? '',
    image_file: undefined as File | undefined,
    published_at: item?.published_at ?? '',
    order: item?.order ?? 0,
    is_active: item?.is_active ?? true,
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    post(`/admin/blog-posts/${item.id}`, { forceFormData: true });
  }

  return (
    <AppLayout breadcrumbs={[{ title: 'Admin', href: '/dashboard' }, { title: 'Blog Posts', href: '/admin/blog-posts' }, { title: 'Edit', href: '' }]}>
      <Head title={`Edit: ${item?.title ?? ''}`} />
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Edit Blog Post</h1>
      </div>

      <form onSubmit={submit} className="max-w-3xl space-y-4">
        <div>
          <label className="block text-sm font-medium">Title *</label>
          <input type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" required />
          {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Excerpt</label>
          <textarea value={data.excerpt} onChange={(e) => setData('excerpt', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" rows={3} />
          {errors.excerpt && <p className="mt-1 text-sm text-red-600">{errors.excerpt}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Body</label>
          <textarea value={data.body} onChange={(e) => setData('body', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" rows={8} />
          {errors.body && <p className="mt-1 text-sm text-red-600">{errors.body}</p>}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Image URL</label>
            <input type="url" value={data.image_url} onChange={(e) => setData('image_url', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" placeholder="https://..." />
            {errors.image_url && <p className="mt-1 text-sm text-red-600">{errors.image_url}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Or Upload Image</label>
            <input type="file" accept="image/*" onChange={(e) => setData('image_file', e.target.files?.[0])} className="mt-1 w-full" />
            {errors.image_file && <p className="mt-1 text-sm text-red-600">{errors.image_file}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Published At</label>
            <input type="date" value={data.published_at} onChange={(e) => setData('published_at', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" />
            {errors.published_at && <p className="mt-1 text-sm text-red-600">{errors.published_at}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Order</label>
            <input type="number" value={data.order} onChange={(e) => setData('order', Number(e.target.value))} className="mt-1 w-full rounded border px-3 py-2" min={0} />
            {errors.order && <p className="mt-1 text-sm text-red-600">{errors.order}</p>}
          </div>
        </div>

        <label className="inline-flex items-center gap-2"><input type="checkbox" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} /> Active</label>

        <div className="flex items-center gap-3">
          <button disabled={processing} className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50">Update</button>
          <Link href={'/admin/blog-posts'} className="rounded border px-4 py-2">Cancel</Link>
        </div>
      </form>
    </AppLayout>
  );
}
