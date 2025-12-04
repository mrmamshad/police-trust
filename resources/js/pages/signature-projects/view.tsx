import React, { useState } from 'react';
import SiteLayout from '@/layouts/SiteLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function SignatureProjectViewPage() {
  const { props }: any = usePage();
  const item = props.item ?? {};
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
      <Head title={item.title ? `${item.title} – Signature Project` : 'Signature Project'} />

      {/* Hero Image Slider */}
      {hasImages && currentImage && (
        <section className="relative">
          <div className="relative h-[300px] w-full overflow-hidden md:h-[400px]">
            <img key={currentImage} src={currentImage} alt={item.title} className="h-full w-full object-cover" />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/40 p-2 text-white hover:bg-black/60"
                  onClick={() => setActiveIndex((prev) => (prev - 1 + images.length) % images.length)}
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/40 p-2 text-white hover:bg-black/60"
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
              <h1 className="text-3xl font-extrabold text-white drop-shadow md:text-4xl lg:text-5xl">
                {item.title}
              </h1>
              <p className="mt-2 text-lg text-white/90 drop-shadow">
                📍 {item.location}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Project Details */}
      <section className="bg-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Project Header */}
            <div className="mb-8">
              {!item.image && !hasImages && (
                <h1 className="text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
                  {item.title}
                </h1>
              )}
              
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold ${
                    item.status === 'completed' ? 'bg-green-100 text-green-800' :
                    item.status === 'ongoing' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {item.status}
                  </span>
                  <span className="text-gray-600">
                    📍 {item.location}
                  </span>
                </div>
                
                <Link
                  href="/signature-projects"
                  className="inline-flex items-center text-blue-700 hover:text-blue-800 font-medium"
                >
                  ← Back to All Projects
                </Link>
              </div>
            </div>

            {/* Project Description */}
            <div className="prose prose-lg max-w-none">
              {item.description ? (
                <div className="text-gray-800 leading-relaxed">
                  {item.description.split('\n').map((paragraph: string, index: number) => (
                    <p key={index} className="mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ) : (
                <div className="bg-gray-50 rounded-lg p-8 text-center">
                  <p className="text-gray-600 text-lg">
                    More details about this signature project will be available soon.
                  </p>
                </div>
              )}
            </div>

            {/* Call to Action */}
            <div className="mt-12 bg-blue-50 rounded-xl p-8 text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Interested in Our Services?
              </h3>
              <p className="text-gray-700 mb-6">
                Let us help you bring your construction and development vision to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/core-offerings"
                  className="inline-flex items-center justify-center px-6 py-3 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors"
                >
                  View Our Services
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 border border-blue-700 text-blue-700 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
