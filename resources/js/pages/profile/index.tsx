import React from 'react';
import SiteLayout from '@/layouts/SiteLayout';
import { Head, usePage } from '@inertiajs/react';

// Normalize image URL: accepts absolute URL or a path relative to the public root
const resolveImg = (val?: string) => {
  if (!val) return '';
  if (/^(https?:)?\/\//i.test(val) || val.startsWith('data:')) return val; // absolute or data URI
  if (val.startsWith('/')) return val; // already a root-relative path
  return `/${val.replace(/^\/+/, '')}`; // make relative paths root-relative (e.g. profiles/avatars/...)
};

export default function PublicProfilesPage() {
  const { props }: any = usePage();
  const items = Array.isArray(props.items) ? props.items : [];
  return (
    <SiteLayout>
      <Head title="Our Profile" />
      <section className="bg-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="mb-8 text-3xl font-extrabold text-gray-900 md:text-4xl">Our Profile</h1>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p: any) => (
              <div key={p.id} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                {p.cover ? (
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <img src={resolveImg(p.cover)} alt={p.name} className="h-full w-full object-cover" />
                  </div>
                ) : (
                  <div className="aspect-[16/9] w-full bg-gray-100" />
                )}
                <div className="-mt-4 flex items-end gap-3 px-5 pb-3">
                  {p.avatar ? (
                    <img src={resolveImg(p.avatar)} alt={p.name} className="h-20 w-20 rounded-full border-4 border-white object-cover" />
                  ) : (
                    <div className="h-20 w-20 rounded-full border-4 border-white bg-gray-200" />
                  )}
                  <div className="pb-2">
                    <h3 className="text-xl font-extrabold text-gray-900">{p.name}</h3>
                    {p.title && <div className="text-sm text-gray-700">{p.title}</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
