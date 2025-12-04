import React, { useState } from 'react';
import SiteLayout from '@/layouts/SiteLayout';
import { Head, usePage } from '@inertiajs/react';

export default function NotableProjectViewPage() {
  const { props }: any = usePage();
  const item = props.item ?? {};
  const stats: string[] = Array.isArray(item.stats) ? item.stats : [];
  const gallery: string[] = Array.isArray(item.gallery) ? item.gallery : [];
  const images: string[] = [
    ...(item.image ? [item.image as string] : []),
    ...gallery,
  ];
  const [activeIndex, setActiveIndex] = useState(0);

  const hasImages = images.length > 0;
  const currentImage = hasImages ? images[Math.min(activeIndex, images.length - 1)] : null;
  return (
    <SiteLayout>
      <Head title={item.title ? `${item.title} – Notable Project` : 'Notable Project'} />

      {hasImages && currentImage && (
        <section className="relative">
          <div className="relative h-[280px] w-full overflow-hidden md:h-[430px]">
            <img key={currentImage} src={currentImage} alt={item.title} className="h-full w-full object-cover" />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white hover:bg-black/60 z-10"
                  onClick={() => setActiveIndex((prev) => (prev - 1 + images.length) % images.length)}
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white hover:bg-black/60 z-10"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
                >
                  ›
                </button>

                <div className="absolute bottom-4 left-0 right-0 z-10 flex justify-center gap-2">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      className={`h-2.5 w-2.5 rounded-full border border-white/70 ${
                        i === activeIndex ? 'bg-white' : 'bg-white/30'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none" />
          <div className="absolute bottom-6 left-0 right-0">
            <div className="container mx-auto px-4">
              <h1 className="text-3xl font-extrabold text-white drop-shadow-lg md:text-4xl">{item.title}</h1>
            </div>
          </div>
        </section>
      )}

      <section className="bg-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          {!item.image && !hasImages && (
            <h1 className="text-3xl font-extrabold text-gray-900 md:text-4xl">{item.title}</h1>
          )}
          <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-3">
            <article className="prose prose-gray max-w-none md:col-span-2">
              {item.body ? (
                <p className="text-lg leading-relaxed text-gray-800">{item.body}</p>
              ) : (
                <p className="text-gray-700">Explore highlights and key facts about this notable project.</p>
              )}
            </article>
            <aside className="md:col-span-1">
              {stats.length > 0 && (
                <div className="sticky top-6">
                  <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
                    <div className="border-b border-gray-200 px-6 py-4">
                      <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900">
                        Project Highlights
                      </h3>
                    </div>
                    <div className="divide-y divide-gray-100 p-6">
                      {stats.map((s, i) => (
                        <div key={i} className="flex items-start gap-4 py-3 first:pt-0 last:pb-0">
                          <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border border-gray-300 bg-gray-50 text-xs font-medium text-gray-700">
                            {i + 1}
                          </div>
                          <p className="flex-1 text-sm leading-relaxed text-gray-600">
                            {s}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
