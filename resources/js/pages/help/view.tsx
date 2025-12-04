import React from 'react';
import SiteLayout from '@/layouts/SiteLayout';
import { Head, usePage } from '@inertiajs/react';

export default function HelpViewPage() {
  const { props }: any = usePage();
  const item = props.item ?? {};
  return (
    <SiteLayout>
      <Head title={item.title ? `${item.title} – Services` : 'Services'} />

      {item.image && (
        <section className="relative">
          <div className="h-[260px] w-full overflow-hidden md:h-[340px]">
            <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-0 right-0">
            <div className="container mx-auto px-4">
              <h1 className="text-3xl font-extrabold text-white drop-shadow md:text-4xl">{item.title}</h1>
              {item.subtitle && (
                <p className="mt-1 text-white/90">{item.subtitle}</p>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="bg-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          {!item.image && (
            <>
              <h1 className="text-3xl font-extrabold text-gray-900 md:text-4xl">{item.title}</h1>
              {item.subtitle && (
                <p className="mt-1 text-gray-700">{item.subtitle}</p>
              )}
            </>
          )}
          {item.body && (
            <div className="prose prose-lg mt-6 max-w-4xl text-gray-800">
              <p>{item.body}</p>
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
