import React, { useMemo, useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

type TabKey = 'basic' | 'media' | 'seo' | 'social';

type SettingsForm = {
  app_name: string;
  landing_title: string;
  landing_heading: string;
  app_logo: File | null;
  landing_video: File | null;
  remove_logo: boolean;
  remove_video: boolean;
};

export default function AdminSettingsIndex() {
  const { props }: any = usePage();
  const preset = props.settings || {};

  const { data, setData, post, processing, errors } = useForm<SettingsForm>({
    app_name: preset.app_name || '',
    // app slogan stored separately but not required in form type; we will set via setData with any cast where needed
    landing_title: preset.landing_title || '',
    landing_heading: preset.landing_heading || '',
    app_logo: null as File | null,
    landing_video: null as File | null,
    remove_logo: false,
    remove_video: false,
  });

  const [active, setActive] = useState<TabKey>('basic');

  const tabs = useMemo(() => (
    [
      { key: 'basic', label: 'Basic Information' },
      { key: 'media', label: 'Media' },
      { key: 'seo', label: 'SEO' },
      { key: 'social', label: 'Social Links' },
    ] as Array<{ key: TabKey; label: string; disabled?: boolean }>
  ), []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    post('/admin/settings', { forceFormData: true });
  }

  return (
    <AppLayout breadcrumbs={[{ title: 'Admin', href: '/dashboard' }, { title: 'Settings', href: '' }]}> 
      <Head title="Settings" />
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Settings</h1>
        <Link href={'/dashboard'} className="rounded border px-3 py-2">Back</Link>
      </div>

      <form onSubmit={submit} className="">
        {/* Card container */}
        <div className="rounded-lg border bg-white shadow-sm">
          {/* Card header */}
          <div className="border-b px-4 py-3 text-lg font-semibold">{tabs.find(t => t.key === active)?.label}</div>
          <div className="grid grid-cols-1 gap-0 md:grid-cols-[240px_1fr]">
            {/* Left sidebar tabs */}
            <aside className="border-r bg-gray-50/60 p-4">
              <ul className="space-y-2">
                {tabs.map(t => (
                  <li key={t.key}>
                    <button
                      type="button"
                      disabled={t.disabled}
                      onClick={() => setActive(t.key)}
                      className={`w-full rounded-md px-3 py-2 text-left text-sm font-medium ${active === t.key ? 'bg-blue-600 text-white' : 'bg-white text-gray-800 border'} ${t.disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
                    >
                      {t.label}
                    </button>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Right content area */}
            <section className="p-6">
              {active === 'basic' && (
                <div className="max-w-3xl grid grid-cols-1 gap-5">
                  <div>
                    <label className="block text-sm font-medium">App Name</label>
                    <input type="text" value={data.app_name}
                      onChange={(e) => setData('app_name', e.target.value)}
                      className="mt-1 w-full rounded border px-3 py-2" />
                    {errors.app_name && <p className="mt-1 text-sm text-red-600">{errors.app_name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium">App Slogan</label>
                    <input type="text" defaultValue={props.settings?.app_slogan || ''}
                      onChange={(e) => setData('app_slogan' as any, e.target.value as any)}
                      placeholder="e.g. Building Trust, Shaping Future"
                      className="mt-1 w-full rounded border px-3 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium">Home Page Title</label>
                    <input type="text" value={data.landing_title}
                      onChange={(e) => setData('landing_title', e.target.value)}
                      className="mt-1 w-full rounded border px-3 py-2" />
                    {errors.landing_title && <p className="mt-1 text-sm text-red-600">{errors.landing_title}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium">Home Page Heading</label>
                    <input type="text" value={data.landing_heading}
                      onChange={(e) => setData('landing_heading', e.target.value)}
                      className="mt-1 w-full rounded border px-3 py-2" />
                    {errors.landing_heading && <p className="mt-1 text-sm text-red-600">{errors.landing_heading}</p>}
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium">Facebook Link</label>
                      <input type="text" defaultValue={props.settings?.facebook_link || ''}
                        onChange={(e) => setData('facebook_link' as any, e.target.value as any)}
                        className="mt-1 w-full rounded border px-3 py-2" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium">WhatsApp Link</label>
                      <input type="text" defaultValue={props.settings?.whatsapp_link || ''}
                        onChange={(e) => setData('whatsapp_link' as any, e.target.value as any)}
                        className="mt-1 w-full rounded border px-3 py-2" />
                    </div>
                  </div>
                </div>
              )}

              {active === 'media' && (
                <div className="max-w-4xl grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="rounded border p-4">
                    <div className="mb-2 text-sm font-semibold">App Logo</div>
                    {props.settings?.app_logo && !data.remove_logo && (
                      <div className="mb-3">
                        <img src={props.settings.app_logo} alt="Current Logo" className="h-16 w-auto" />
                      </div>
                    )}
                    <input type="file" accept="image/*" onChange={(e) => setData('app_logo', e.target.files?.[0] || null)} />
                    <label className="mt-2 flex items-center gap-2 text-sm">
                      <input type="checkbox" checked={data.remove_logo}
                        onChange={(e) => setData('remove_logo', e.target.checked)} /> Remove current logo
                    </label>
                    {errors.app_logo && <p className="mt-1 text-sm text-red-600">{errors.app_logo}</p>}
                  </div>

                  <div className="rounded border p-4">
                    <div className="mb-2 text-sm font-semibold">Landing Video</div>
                    {props.settings?.landing_video && !data.remove_video && (
                      <video src={props.settings.landing_video} controls className="mb-3 h-32 w-full rounded" />
                    )}
                    <input type="file" accept="video/mp4,video/webm,video/ogg" onChange={(e) => setData('landing_video', e.target.files?.[0] || null)} />
                    <label className="mt-2 flex items-center gap-2 text-sm">
                      <input type="checkbox" checked={data.remove_video}
                        onChange={(e) => setData('remove_video', e.target.checked)} /> Remove current video
                    </label>
                    {errors.landing_video && <p className="mt-1 text-sm text-red-600">{errors.landing_video}</p>}
                  </div>
                </div>
              )}

              {active === 'seo' && (
                <div className="max-w-3xl grid grid-cols-1 gap-5">
                  <div>
                    <label className="block text-sm font-medium">Meta Title</label>
                    <input type="text" defaultValue={props.settings?.meta_title || ''}
                      onChange={(e) => setData('meta_title' as any, e.target.value as any)}
                      className="mt-1 w-full rounded border px-3 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium">Meta Description</label>
                    <textarea defaultValue={props.settings?.meta_description || ''}
                      onChange={(e) => setData('meta_description' as any, e.target.value as any)}
                      className="mt-1 w-full rounded border px-3 py-2" rows={4} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium">Meta Keywords (comma separated)</label>
                    <input type="text" defaultValue={props.settings?.meta_keywords || ''}
                      onChange={(e) => setData('meta_keywords' as any, e.target.value as any)}
                      className="mt-1 w-full rounded border px-3 py-2" />
                  </div>
                </div>
              )}

              {active === 'social' && (
                <div className="max-w-3xl grid grid-cols-1 gap-5">
                  <div>
                    <label className="block text-sm font-medium">Facebook Link</label>
                    <input type="text" defaultValue={props.settings?.facebook_link || ''}
                      onChange={(e) => setData('facebook_link' as any, e.target.value as any)}
                      className="mt-1 w-full rounded border px-3 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium">WhatsApp Link</label>
                    <input type="text" defaultValue={props.settings?.whatsapp_link || ''}
                      onChange={(e) => setData('whatsapp_link' as any, e.target.value as any)}
                      className="mt-1 w-full rounded border px-3 py-2" />
                  </div>
                </div>
              )}

              <div className="mt-8 flex items-center gap-3">
                <button disabled={processing} className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50">Save</button>
                <Link href={'/dashboard'} className="rounded border px-4 py-2">Cancel</Link>
              </div>
            </section>
          </div>
        </div>
      </form>
    </AppLayout>
  );
}
