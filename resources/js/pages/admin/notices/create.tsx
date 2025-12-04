import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function NoticeCreate() {
  const { data, setData, post, processing, errors, reset } = useForm({
    message: '',
    type: 'urgent' as 'info' | 'warning' | 'urgent',
    is_active: true,
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    post('/admin/notices');
  }

  return (
    <AppLayout breadcrumbs={[{ title: 'Admin', href: '/dashboard' }, { title: 'Circulars', href: '/admin/notices' }, { title: 'Create', href: '' }]}>
      <Head title="Create Circular" />
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Add Circular</h1>
      </div>

      <form onSubmit={submit} className="space-y-4 max-w-3xl">
        <div>
          <label className="block text-sm font-medium">Message *</label>
          <textarea
            value={data.message}
            onChange={(e) => setData('message', e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
            rows={4}
            required
          />
          {errors.message && <p className="text-sm text-red-600 mt-1">{errors.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Type</label>
            <select
              value={data.type}
              onChange={(e) => setData('type', e.target.value as any)}
              className="mt-1 w-full rounded border px-3 py-2"
            >
              <option value="info">Info</option>
              <option value="warning">Warning</option>
              <option value="urgent">Urgent</option>
            </select>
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
          <button disabled={processing} className="rounded bg-blue-600 text-white px-4 py-2 disabled:opacity-50">Save</button>
          <Link href={'/admin/notices'} className="px-4 py-2 rounded border">Cancel</Link>
        </div>
      </form>
    </AppLayout>
  );
}
