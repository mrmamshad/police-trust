import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function UsersEdit() {
  const { props }: any = usePage();
  const allPermissions: string[] = (props.permissions ?? []) as string[];
  const item = props.item ?? {};
  const groups = {
    trust: ['trust.create','trust.edit','trust.delete'],
    notable: ['notable.create','notable.edit','notable.delete'],
    achievement: ['achievement.create','achievement.edit','achievement.delete'],
    blog: ['blog.create','blog.edit','blog.delete'],
    user: ['user.manage'],
  } as const;

  const { data, setData, post, processing, errors } = useForm({
    _method: 'PUT',
    name: item.name ?? '',
    email: item.email ?? '',
    username: item.username ?? '',
    mobile_number: item.mobile_number ?? '',
    car_id: item.car_id ?? '',
    registered_at: item.registered_at ?? '',
    is_active: !!item.is_active,
    permissions: (item.permissions || []) as string[],
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    post(`/admin/users/${item.id}`);
  }

  return (
    <AppLayout breadcrumbs={[{ title: 'Admin', href: '/dashboard' }, { title: 'Users', href: '/admin/users' }, { title: 'Edit', href: '' }]}>
      <Head title={`Edit User #${item.id}`} />
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Edit User</h1>
      </div>

      <form onSubmit={submit} className="max-w-3xl space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input type="text" value={data.name} onChange={(e) => setData('name', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="block text-sm font-medium">Username</label>
            <input type="text" value={data.username} onChange={(e) => setData('username', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" />
            {errors.username && <p className="mt-1 text-sm text-red-600">{errors.username}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Mobile Number</label>
            <input type="text" value={data.mobile_number} onChange={(e) => setData('mobile_number', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" />
            {errors.mobile_number && <p className="mt-1 text-sm text-red-600">{errors.mobile_number}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Car ID</label>
            <input type="text" value={data.car_id} onChange={(e) => setData('car_id', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" />
            {errors.car_id && <p className="mt-1 text-sm text-red-600">{errors.car_id}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="block text-sm font-medium">Registered Date</label>
            <input type="date" value={data.registered_at} onChange={(e) => setData('registered_at', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" />
            {errors.registered_at && <p className="mt-1 text-sm text-red-600">{errors.registered_at}</p>}
          </div>
          <div className="flex items-end">
            <label className="inline-flex items-center gap-2"><input type="checkbox" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} /> Active</label>
          </div>
        </div>

        <div>
          <div className="mb-2 text-sm font-medium">Permissions</div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {Object.entries(groups).map(([key, perms]) => (
              <div key={key} className="rounded-lg border p-3">
                <div className="mb-2 text-sm font-semibold capitalize">{key.replace(/_/g,' ')}</div>
                <div className="space-y-2">
                  {perms.map(p => (
                    <label key={p} className="flex items-center gap-2 text-sm">
                      <input type="checkbox" checked={data.permissions.includes(p)} onChange={(e) => {
                        const next = new Set(data.permissions);
                        if (e.target.checked) next.add(p); else next.delete(p);
                        setData('permissions', Array.from(next));
                      }} />
                      <span>{p}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {errors.permissions && <p className="mt-1 text-sm text-red-600">{errors.permissions}</p>}
        </div>

        <div className="flex items-center gap-3">
          <button disabled={processing} className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50">Update</button>
          <Link href={'/admin/users'} className="rounded border px-4 py-2">Cancel</Link>
        </div>
      </form>
    </AppLayout>
  );
}
