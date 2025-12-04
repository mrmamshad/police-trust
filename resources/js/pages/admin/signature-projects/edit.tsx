import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function SignatureProjectsEdit() {
  const { item } = usePage().props as any;
  const existingGallery: string[] = Array.isArray(item?.gallery) ? item.gallery : [];
  const existingMain: string | null = item?.image_url ?? null;

  const { data, setData, post, processing, errors } = useForm({
    _method: 'PUT',
    title: item?.title ?? '',
    location: item?.location ?? '',
    status: item?.status ?? 'ongoing',
    description: item?.description ?? '',
    image_url: item?.image_url ?? '',
    image_file: undefined as File | undefined,
    gallery_files: [] as File[],
    order: item?.order ?? 0,
    is_active: item?.is_active ?? true,
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    post(`/admin/signature-projects/${item.id}`, { forceFormData: true });
  }

  return (
    <AppLayout breadcrumbs={[
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Signature Projects', href: '/admin/signature-projects' },
      { label: 'Edit', href: `/admin/signature-projects/${item.id}/edit` },
    ]}>
      <Head title="Edit Signature Project" />
      
      <div className="max-w-3xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Edit Signature Project</h1>
          <p className="text-gray-600">Update project details</p>
        </div>

        <form onSubmit={submit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700">Project Title</label>
              <input
                type="text"
                value={data.title}
                onChange={(e) => setData('title', e.target.value)}
                className="mt-1 w-full rounded border px-3 py-2"
                placeholder="e.g. POHS Gate & Police Officer's Club"
              />
              {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Location</label>
              <input
                type="text"
                value={data.location}
                onChange={(e) => setData('location', e.target.value)}
                className="mt-1 w-full rounded border px-3 py-2"
                placeholder="e.g. POHS, Dhaka"
              />
              {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700">Status</label>
              <select
                value={data.status}
                onChange={(e) => setData('status', e.target.value as any)}
                className="mt-1 w-full rounded border px-3 py-2"
              >
                <option value="upcoming">Upcoming</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
              </select>
              {errors.status && <p className="mt-1 text-sm text-red-600">{errors.status}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Order</label>
              <input
                type="number"
                value={data.order}
                onChange={(e) => setData('order', parseInt(e.target.value) || 0)}
                className="mt-1 w-full rounded border px-3 py-2"
                placeholder="0"
              />
              {errors.order && <p className="mt-1 text-sm text-red-600">{errors.order}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              value={data.description}
              onChange={(e) => setData('description', e.target.value)}
              rows={4}
              className="mt-1 w-full rounded border px-3 py-2"
              placeholder="Project description..."
            />
            {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700">Main Image URL</label>
              <input
                type="url"
                value={data.image_url}
                onChange={(e) => setData('image_url', e.target.value)}
                className="mt-1 w-full rounded border px-3 py-2"
                placeholder="https://example.com/image.jpg"
              />
              {errors.image_url && <p className="mt-1 text-sm text-red-600">{errors.image_url}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Or Upload New Main Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setData('image_file', e.target.files?.[0])}
                className="mt-1 w-full rounded border px-3 py-2"
              />
              {errors.image_file && <p className="mt-1 text-sm text-red-600">{errors.image_file}</p>}
            </div>
          </div>

          {existingMain && (
            <div>
              <div className="mb-2 text-sm font-medium text-gray-700">Current Main Image</div>
              <img src={existingMain} className="h-36 w-full max-w-sm rounded border object-cover" />
            </div>
          )}

          {existingGallery.length > 0 && (
            <div>
              <div className="mb-2 text-sm font-medium text-gray-700">Existing Gallery Images</div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {existingGallery.map((img, i) => (
                  <div key={i} className="overflow-hidden rounded border">
                    <img src={img} className="h-28 w-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700">Add Gallery Images</label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => setData('gallery_files', Array.from(e.target.files ?? []))}
              className="mt-1 w-full rounded border px-3 py-2"
            />
            {errors.gallery_files && <p className="mt-1 text-sm text-red-600">{errors.gallery_files}</p>}
          </div>

          {(data.gallery_files as File[]).length > 0 && (
            <div>
              <div className="mb-2 text-sm font-medium text-gray-700">New Uploads (not saved yet)</div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {(data.gallery_files as File[]).map((f, i) => (
                  <div key={i} className="overflow-hidden rounded border">
                    <img src={URL.createObjectURL(f)} className="h-28 w-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center">
            <input
              type="checkbox"
              id="is_active"
              checked={data.is_active}
              onChange={(e) => setData('is_active', e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="is_active" className="ml-2 text-sm text-gray-700">
              Active (show on website)
            </label>
          </div>

          <div className="flex items-center justify-end space-x-4">
            <Link
              href="/admin/signature-projects"
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={processing}
              className="rounded-lg bg-blue-700 px-4 py-2 text-white hover:bg-blue-800 disabled:opacity-50"
            >
              {processing ? 'Updating...' : 'Update Project'}
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
