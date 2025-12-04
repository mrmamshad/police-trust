import React from 'react';
import SiteLayout from '@/layouts/SiteLayout';
import { Head, usePage, Link } from '@inertiajs/react';

export default function UpcomingProjectsPage() {
  const { props }: any = usePage();
  const items = props.projects ?? [];
  return (
    <SiteLayout>
      <Head title="Upcoming Projects" />
      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <h1 className="mb-8 text-4xl font-extrabold text-gray-900">Upcoming Projects</h1>
          {items.length === 0 ? (
            <p className="text-gray-600">No projects found.</p>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {items.map((it: any) => (
                <Link key={it.id} href={`/projects/${it.id}`} className="group overflow-hidden rounded-xl border bg-white shadow-sm">
                  {it.image && (
                    <img src={it.image} alt={it.title} className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  )}
                  <div className="p-4">
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-red-700">{it.title}</h3>
                    {it.description && (
                      <p className="mt-2 line-clamp-3 text-gray-700">{it.description}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
