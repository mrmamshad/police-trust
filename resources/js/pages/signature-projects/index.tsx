import React from 'react';
import SiteLayout from '@/layouts/SiteLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function SignatureProjectsIndexPage() {
  const { props }: any = usePage();
  const items = props.items ?? [];
  
  return (
    <SiteLayout>
      <Head title="Signature Projects" />
      
      {/* Hero Section */}
      <section className="bg-gray-50 py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Signature <span className="text-blue-700">Projects</span>
            </h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-700">
              Discover our most significant construction and development projects that showcase our commitment to excellence and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="bg-white py-12 md:py-20">
        <div className="container mx-auto px-4">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">No signature projects available at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((project: any) => (
                <Link
                  key={project.id}
                  href={`/signature-projects/${project.id}`}
                  className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-500">
                        No Image
                      </div>
                    )}
                  </div>
                  
                  {/* Project Info */}
                  <div className="p-6">
                    <div className="mb-2 flex items-center justify-between">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        project.status === 'completed' ? 'bg-green-100 text-green-800' :
                        project.status === 'ongoing' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="mt-2 text-gray-600">
                      📍 {project.location}
                    </p>
                    
                    {project.description && (
                      <p className="mt-3 line-clamp-3 text-gray-700">
                        {project.description}
                      </p>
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
