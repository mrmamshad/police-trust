import React from 'react';
import SiteLayout from '@/layouts/SiteLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function HelpIndexPage() {
  const { props }: any = usePage();
  const items = props.items ?? [];
  return (
    <SiteLayout>
      <Head title="How Can Police Help" />
      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <h1 className="mb-8 text-4xl font-extrabold text-gray-900">How Can Police Help</h1>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((it: any, i: number) => (
              <Link key={i} href={`/help/${it.slug}`} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img src={it.image} alt={it.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-extrabold text-gray-900 group-hover:text-blue-700">{it.title}</h3>
                  {it.subtitle && <p className="mt-1 text-gray-700">{it.subtitle}</p>}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
