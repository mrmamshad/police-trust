import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function NotableProjectsCreate() {
  const { data, setData, post, processing, errors } = useForm({
    title: '',
    image_url: '',
    image_file: undefined as File | undefined,
    gallery_files: [] as File[],
    stats: [''],
    order: 0,
    is_active: true,
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    post('/admin/notable-projects', { forceFormData: true });
  }

  function setStat(i: number, v: string) {
    const arr = [...(data.stats as string[])];
    arr[i] = v;
    setData('stats', arr);
  }

  function addStat() {
    setData('stats', ([...(data.stats as string[]), '']) as any);
  }

  function removeStat(i: number) {
    const arr = [...(data.stats as string[])];
    arr.splice(i, 1);
    setData('stats', arr as any);
  }

  return (
    <AppLayout breadcrumbs={[{ title: 'Admin', href: '/dashboard' }, { title: 'Notable Projects', href: '/admin/notable-projects' }, { title: 'Create', href: '' }]}>
      <Head title="Create Notable Project" />
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Add Notable Project</h1>
      </div>

      <form onSubmit={submit} className="max-w-3xl space-y-4">
        <div>
          <label className="block text-sm font-medium">Title *</label>
          <input type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" required />
          {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Main Image URL</label>
            <input type="url" value={data.image_url} onChange={(e) => setData('image_url', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" placeholder="https://..." />
            {errors.image_url && <p className="mt-1 text-sm text-red-600">{errors.image_url}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Or Upload Main Image</label>
            <input type="file" accept="image/*" onChange={(e) => setData('image_file', e.target.files?.[0])} className="mt-1 w-full" />
            {errors.image_file && <p className="mt-1 text-sm text-red-600">{errors.image_file}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Gallery Images (optional)</label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setData('gallery_files', Array.from(e.target.files ?? []))}
            className="mt-1 w-full rounded border px-3 py-2"
          />
          {errors.gallery_files && <p className="mt-1 text-sm text-red-600">{errors.gallery_files}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Stats (one per line)</label>
          {(data.stats as string[]).map((s, i) => (
            <div key={i} className="mt-2 flex items-center gap-2">
              <input type="text" value={s} onChange={(e) => setStat(i, e.target.value)} className="w-full rounded border px-3 py-2" />
              <button type="button" onClick={() => removeStat(i)} className="rounded border px-3 py-2">Remove</button>
            </div>
          ))}
          <button type="button" onClick={addStat} className="mt-2 rounded border px-3 py-2">Add Line</button>
          {errors.stats && <p className="mt-1 text-sm text-red-600">{errors.stats}</p>}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Order</label>
            <input type="number" value={data.order} onChange={(e) => setData('order', Number(e.target.value))} className="mt-1 w-full rounded border px-3 py-2" min={0} />
            {errors.order && <p className="mt-1 text-sm text-red-600">{errors.order}</p>}
          </div>
          <label className="mt-6 inline-flex items-center gap-2"><input type="checkbox" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} /> Active</label>
        </div>

        <div className="flex items-center gap-3">
          <button disabled={processing} className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50">Save</button>
          <Link href={'/admin/notable-projects'} className="rounded border px-4 py-2">Cancel</Link>
        </div>
      </form>
    </AppLayout>
  );
}
