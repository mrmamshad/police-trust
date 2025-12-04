import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import SiteLayout from '@/layouts/SiteLayout';
import { Download } from 'lucide-react';

export default function CircularsIndex() {
  const { props }: any = usePage();
  const items = props.items?.data ?? props.items ?? [];
  const pagination = props.pagination ?? {};

  return (
    <SiteLayout>
      <Head title="Police Trust Circulars" />
      {/* Hero/Title section */}
      <section
        className="relative overflow-hidden"
        style={{
          backgroundImage: "url('/image/circulerbg.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 mx-auto max-w-8xl px-4 py-20 sm:px-8 md:px-10 lg:px-12">
          <h1 className="text-4xl font-extrabold tracking-wide text-white sm:text-5xl md:text-6xl">
            POLICE TRUST CIRCULAR
          </h1>
        </div>
      </section>

      {/* List section */}
      <section className="bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-8 md:px-10 lg:px-12 py-10 sm:py-12">
          {/* Section header bar like BIDA */}
          <div className="mb-4 flex items-center justify-between rounded-sm bg-neutral-100 px-4 py-3">
            <h2 className="text-lg font-extrabold tracking-wide text-gray-900">NOC / GO</h2>
            <span className="text-xl leading-none">–</span>
          </div>

          {/* Column headings (desktop only) */}
          <div className="hidden md:grid grid-cols-12 border-b border-gray-300 py-4 text-sm font-semibold text-gray-900">
            <div className="col-span-8 flex items-center gap-2">
              <span className="w-2"></span>
              <span>TITLE</span>
            </div>
            <div className="col-span-2">DATE</div>
            <div className="col-span-2 text-center">ACTION</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-gray-200">
            {items.map((it: any) => (
              <div key={it.id} className="py-5 border-b last:border-b-0 md:border-b-0">
                {/* Mobile layout */}
                <div className="md:hidden">
                  <div className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-900" />
                    <div className="min-w-0 flex-1">
                      <div className="text-base font-semibold text-gray-900 leading-snug break-words">{it.title}</div>
                      {it.type && (
                        <div className="mt-1 text-[11px] tracking-wide text-gray-500 uppercase">{it.type}</div>
                      )}
                      <div className="mt-2 flex items-center justify-between text-sm">
                        <span className="text-gray-700">{it.date}</span>
                        <a href={`/circulars/${it.id}/download`} className="shrink-0 inline-flex items-center gap-2 font-semibold text-red-700 hover:underline">
                          <Download className="h-4 w-4" /> Download
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Desktop layout */}
                <div className="hidden md:grid grid-cols-12 items-center gap-2">
                  <div className="col-span-8 flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-900" />
                    <div>
                      <div className="text-lg md:text-xl font-semibold text-gray-900 leading-snug">{it.title}</div>
                      {it.type && (
                        <div className="mt-1 text-[11px] tracking-wide text-gray-500 uppercase">{it.type}</div>
                      )}
                    </div>
                  </div>
                  <div className="col-span-2 text-gray-700">{it.date}</div>
                  <div className="col-span-2 text-center">
                    <a href={`/circulars/${it.id}/download`} className="inline-flex items-center gap-2 text-sm font-semibold text-red-700 hover:underline">
                      <Download className="h-4 w-4" /> Download
                    </a>
                  </div>
                </div>
              </div>
            ))}

            {items.length === 0 && (
              <div className="py-10 text-center text-gray-600">No circulars found.</div>
            )}
          </div>

          {pagination?.last_page > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              {Array.from({ length: pagination.last_page }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={`?page=${p}`}
                  className={`rounded-md px-3 py-1.5 text-sm ${p === pagination.current_page ? 'bg-blue-600 text-white' : 'bg-white border text-gray-800 hover:bg-gray-100'}`}
                >
                  {p}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
