import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function AchievementsEdit() {
  const { props }: any = usePage();
  const item = props.item;

  const { data, setData, post, processing, errors } = useForm({
    _method: 'PUT',
    title: item?.title ?? '',
    value: item?.value ?? 0,
    formatter: (item?.formatter ?? 'integer') as 'integer' | 'thousands_k' | 'thousands_k_plus',
    order: item?.order ?? 0,
    is_active: item?.is_active ?? true,
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    post(`/admin/achievements/${item.id}`);
  }

  return (
    <AppLayout breadcrumbs={[{ title: 'Admin', href: '/dashboard' }, { title: 'Achievements', href: '/admin/achievements' }, { title: 'Edit', href: '' }]}>
      <Head title={`Edit: ${item?.title ?? ''}`} />
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Edit Achievement</h1>
      </div>

      <form onSubmit={submit} className="max-w-3xl space-y-4">
        <div>
          <label className="block text-sm font-medium">Title *</label>
          <input type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" required />
          {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="block text-sm font-medium">Value *</label>
            <input type="number" value={data.value} onChange={(e) => setData('value', Number(e.target.value))} className="mt-1 w-full rounded border px-3 py-2" min={0} />
            {errors.value && <p className="mt-1 text-sm text-red-600">{errors.value}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Formatter *</label>
            <select value={data.formatter} onChange={(e) => setData('formatter', e.target.value as any)} className="mt-1 w-full rounded border px-3 py-2">
              <option value="integer">integer</option>
              <option value="thousands_k">thousands_k</option>
              <option value="thousands_k_plus">thousands_k_plus</option>
            </select>
            {errors.formatter && <p className="mt-1 text-sm text-red-600">{errors.formatter}</p>}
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
          <Link href={'/admin/achievements'} className="rounded border px-4 py-2">Cancel</Link>
        </div>
      </form>
    </AppLayout>
  );
}
