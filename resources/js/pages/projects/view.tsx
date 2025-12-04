import React from 'react';
import SiteLayout from '@/layouts/SiteLayout';
import { Head, usePage } from '@inertiajs/react';

export default function ProjectViewPage() {
  const { props }: any = usePage();
  const item = props.item ?? {};
  return (
    <SiteLayout>
      <Head title={item.title ? `${item.title} – Project` : 'Project'} />

      {/* Hero/Banner */}
      {item.image && (
        <section className="relative">
          <div className="h-[220px] w-full overflow-hidden md:h-[300px]">
            <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-0 right-0">
            <div className="container mx-auto px-4">
              <h1 className="text-3xl font-extrabold text-white drop-shadow md:text-4xl">{item.title}</h1>
              {item.status && (
                <span className="mt-2 inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-semibold capitalize text-gray-800">
                  {item.status}
                </span>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Body */}
      <section className="bg-white py-10 md:py-14">
        <div className="container mx-auto px-4">
          {!item.image && (
            <h1 className="text-3xl font-extrabold text-gray-900 md:text-4xl">{item.title}</h1>
          )}
          <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-3">
            <article className="prose prose-gray max-w-none md:col-span-2">
              {item.description ? (
                <p className="text-lg leading-relaxed text-gray-800">{item.description}</p>
              ) : (
                <p className="text-gray-600">No description available for this project.</p>
              )}
            </article>
            <aside className="md:col-span-1">
              <div className="rounded-lg border bg-stone-50 p-4">
                <h3 className="mb-2 text-sm font-semibold text-gray-700">Project Info</h3>
                <div className="space-y-2 text-sm text-gray-800">
                  {item.status && (
                    <div>
                      <span className="text-gray-600">Status: </span>
                      <span className="capitalize">{item.status}</span>
                    </div>
                  )}
                  {/* Placeholder for future fields */}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
