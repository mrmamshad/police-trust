import SiteLayout from '../../layouts/SiteLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import React from 'react';

type BlogView = { id: number; title: string; excerpt?: string | null; body?: string | null; image?: string | null; published_at?: string | null };

export default function BlogPostView() {
  const { props }: any = usePage();
  const post = props.post as BlogView;

  return (
    <SiteLayout>
      <Head title={post?.title ?? 'Blog'} />

      <section className="bg-white">
        <div className="container mx-auto grid grid-cols-1 items-center gap-6 px-4 py-8 sm:grid-cols-2 sm:py-10">
          <div className="space-y-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">{post?.title}</h1>
            {post?.excerpt && (
              <p className="text-gray-700">{post.excerpt}</p>
            )}
          </div>
          <div className="flex items-center justify-end gap-0">
            <img src="/Logo/ptcDL LOGO 14.02.23-2.png" alt="Police Trust Logo" className="h-10 w-auto sm:h-12" />
            <div className="-ml-1 text-right sm:-ml-2">
              <div className="text-sm font-bold leading-tight text-blue-800 sm:text-base">POLICE TRUST</div>
              <div className="text-[10px] leading-tight text-gray-600 sm:text-xs">CONSTRUCTION & DEVELOPMENT LTD</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-8">
        <div className="container mx-auto px-4">
          <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
            {post?.image && (
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
              </div>
            )}
          </div>

          {post?.body && (
            <div className="mt-6 max-w-5xl text-gray-800 whitespace-pre-line">
              {post.body}
            </div>
          )}

          <div className="mt-8">
            <Link href="/blogs" className="inline-block rounded-lg border px-4 py-2">Back to Blogs</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
