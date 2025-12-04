import React, { useEffect, useState } from 'react';
import SiteLayout from '../layouts/SiteLayout';
import { Link } from '@inertiajs/react';

type BlogItem = { id: number; title: string; excerpt?: string | null; image?: string | null; published_at?: string | null };

export default function BlogsPage() {
  const [items, setItems] = useState<BlogItem[]>([]);

  useEffect(() => {
    fetch('/api/blog-posts')
      .then(r => r.json())
      .then(json => { if (Array.isArray(json)) setItems(json as BlogItem[]); })
      .catch(() => {});
  }, []);

  return (
    <SiteLayout>
      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h1 className="mb-10 text-4xl font-extrabold text-gray-900 md:text-5xl">Our Blogs</h1>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((b, idx) => (
              <Link key={idx} href={`/blogs/${b.id}`} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  {b.image ? (
                    <img src={b.image} alt={b.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-500">No Image</div>
                  )}
                </div>
                <div className="p-6">
                  <div className="mb-2 text-sm font-semibold text-gray-600">{b.published_at ?? ''}</div>
                  <h3 className="text-xl font-extrabold text-gray-900">{b.title}</h3>
                  <p className="mt-2 text-gray-700">{b.excerpt ?? ''}</p>
                  <span className="mt-4 inline-block text-red-700 font-semibold hover:underline">Read more</span>
                </div>
              </Link>
            ))}
            {items.length === 0 && (
              <div className="col-span-full text-center text-gray-600">No posts available.</div>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
