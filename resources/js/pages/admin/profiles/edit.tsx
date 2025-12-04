import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

type ProfileForm = {
  _method: 'put';
  name: string;
  title: string;
  avatar_url: string;
  avatar_file: File | null;
  cover_url: string;
  cover_file: File | null;
  order: number;
  is_active: boolean;
};

export default function ProfilesEdit() {
  const { props }: any = usePage();
  const item = props.item;
  const { data, setData, post, processing, errors } = useForm<ProfileForm>({
    _method: 'put',
    name: item.name ?? '',
    title: item.title ?? '',
    avatar_url: item.avatar_url ?? '',
    avatar_file: null,
    cover_url: item.cover_url ?? '',
    cover_file: null,
    order: item.order ?? 0,
    is_active: item.is_active ?? true,
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    post(`/admin/profiles/${item.id}`, { forceFormData: true });
  }

  return (
    <AppLayout breadcrumbs={[{ title: 'Admin', href: '/dashboard' }, { title: 'Profiles', href: '/admin/profiles' }, { title: 'Edit', href: '' }]}>
      <Head title="Edit Profile" />
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Edit Profile</h1>
      </div>

      <form onSubmit={submit} className="max-w-3xl space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Name *</label>
            <input type="text" value={data.name} onChange={(e) => setData('name', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" required />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Title</label>
            <input type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" />
            {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Avatar URL</label>
            <input type="url" value={data.avatar_url} onChange={(e) => setData('avatar_url', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" placeholder="https://..." />
            {errors.avatar_url && <p className="mt-1 text-sm text-red-600">{errors.avatar_url}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Or Upload Avatar</label>
            <input type="file" accept="image/*" onChange={(e) => setData('avatar_file', e.target.files?.[0] ?? null)} className="mt-1 w-full" />
            {errors.avatar_file && <p className="mt-1 text-sm text-red-600">{errors.avatar_file}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Cover URL</label>
            <input type="url" value={data.cover_url} onChange={(e) => setData('cover_url', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" placeholder="https://..." />
            {errors.cover_url && <p className="mt-1 text-sm text-red-600">{errors.cover_url}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Or Upload Cover</label>
            <input type="file" accept="image/*" onChange={(e) => setData('cover_file', e.target.files?.[0] ?? null)} className="mt-1 w-full" />
            {errors.cover_file && <p className="mt-1 text-sm text-red-600">{errors.cover_file}</p>}
          </div>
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
          <Link href={'/admin/profiles'} className="rounded border px-4 py-2">Cancel</Link>
        </div>
      </form>
    </AppLayout>
  );
}
