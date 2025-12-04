import React from 'react';
import SiteLayout from '@/layouts/SiteLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function NotableIndexPage() {
  const { props }: any = usePage();
  const items = props.items ?? [];
  return (
    <SiteLayout>
      <Head title="Notable Projects" />
      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <h1 className="mb-8 text-4xl font-extrabold text-gray-900">Notable Projects</h1>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((it: any) => (
              <Link key={it.id} href={`/notable-projects/${it.id}`} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  {it.image ? (
                    <img src={it.image} alt={it.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-500">No Image</div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-extrabold text-gray-900 group-hover:text-blue-700">{it.title}</h3>
                  {Array.isArray(it.stats) && it.stats.length > 0 && (
                    <ul className="mt-2 list-disc pl-5 text-sm text-gray-700">
                      {it.stats.slice(0, 3).map((s: string, i: number) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
