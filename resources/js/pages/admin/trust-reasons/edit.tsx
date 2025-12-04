import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm, usePage, router } from '@inertiajs/react';

export default function TrustReasonEdit() {
  const { props }: any = usePage();
  const item = props.item;

  const { data, setData, post, processing, errors } = useForm({
    _method: 'PUT',
    title: item?.title ?? '',
    body: item?.body ?? '',
    image_url: item?.image_url ?? '',
    image_file: undefined as File | undefined,
    order: item?.order ?? 0,
    is_active: item?.is_active ?? true,
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    post(`/admin/trust-reasons/${item.id}`, {
      forceFormData: true,
    });
  }

  return (
    <AppLayout breadcrumbs={[{ title: 'Admin', href: '/dashboard' }, { title: 'Trust Reasons', href: '/admin/trust-reasons' }, { title: 'Edit', href: '' }]}>
      <Head title={`Edit: ${item?.title ?? ''}`} />
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Edit Why Trust Us Item</h1>
      </div>

      <form onSubmit={submit} className="space-y-4 max-w-3xl">
        <div>
          <label className="block text-sm font-medium">Title *</label>
          <input
            type="text"
            value={data.title}
            onChange={(e) => setData('title', e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
            required
          />
          {errors.title && <p className="text-sm text-red-600 mt-1">{errors.title}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Description</label>
          <textarea
            value={data.body}
            onChange={(e) => setData('body', e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
            rows={5}
          />
          {errors.body && <p className="text-sm text-red-600 mt-1">{errors.body}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Image URL</label>
            <input
              type="url"
              value={data.image_url}
              onChange={(e) => setData('image_url', e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2"
              placeholder="https://..."
            />
            {errors.image_url && <p className="text-sm text-red-600 mt-1">{errors.image_url}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Or Upload Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setData('image_file', e.target.files?.[0])}
              className="mt-1 w-full"
            />
            {errors.image_file && <p className="text-sm text-red-600 mt-1">{errors.image_file}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Order</label>
            <input
              type="number"
              value={data.order}
              onChange={(e) => setData('order', Number(e.target.value))}
              className="mt-1 w-full rounded border px-3 py-2"
              min={0}
            />
            {errors.order && <p className="text-sm text-red-600 mt-1">{errors.order}</p>}
          </div>
          <div className="flex items-center gap-2 mt-6">
            <input
              id="is_active"
              type="checkbox"
              checked={data.is_active}
              onChange={(e) => setData('is_active', e.target.checked)}
            />
            <label htmlFor="is_active" className="text-sm">Active</label>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button disabled={processing} className="rounded bg-blue-600 text-white px-4 py-2 disabled:opacity-50">Update</button>
          <Link href={'/admin/trust-reasons'} className="px-4 py-2 rounded border">Cancel</Link>
        </div>
      </form>
    </AppLayout>
  );
}
