import React from 'react';
import SiteLayout from '@/layouts/SiteLayout';
import { Head, usePage, Link } from '@inertiajs/react';

export default function UserDashboard() {
  const { props }: any = usePage();
  const user = props.auth?.user;
  const roles: string[] = (props.abilities?.roles ?? []) as string[];
  const permissions: string[] = (props.abilities?.permissions ?? []) as string[];

  type Card = { title: string; href: string; desc: string; managePerms: string[]; viewOnlyHref?: string };
  const cards: Card[] = [
    { title: 'Trust Reasons', href: '/admin/trust-reasons', desc: 'Manage why-trust-us items for the home page.', managePerms: ['trust.create','trust.edit','trust.delete'] },
    { title: 'Blogs', href: '/admin/blog-posts', desc: 'Create, edit, and delete blog posts.', managePerms: ['blog.create','blog.edit','blog.delete'], viewOnlyHref: '/blogs' },
    { title: 'Notable Projects', href: '/admin/notable-projects', desc: 'Manage notable projects displayed on home.', managePerms: ['notable.create','notable.edit','notable.delete'] },
    { title: 'Achievements', href: '/admin/achievements', desc: 'Manage achievement counters on home.', managePerms: ['achievement.create','achievement.edit','achievement.delete'] },
  ];

  const can = (perm: string) => permissions.includes(perm);
  const canAny = (perms: string[]) => perms.some((p) => can(p));
  const isAdmin = roles.includes('admin');

  return (
    <SiteLayout>
      <Head title="User Dashboard" />
      <section className="bg-white py-10">
        <div className="container mx-auto px-4">
          <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <h1 className="text-2xl font-bold">Welcome, {user?.name || user?.username}</h1>
            <div className="flex items-center gap-3">
              <Link href="/logout" method="post" as="button" className="rounded-md border px-3 py-2 text-sm font-medium hover:bg-gray-50">
                Log out
              </Link>
            </div>
          </div>

          <p className="mb-6 text-gray-700">You can access the following pages/sections based on your role and permissions.</p>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {cards
              .filter((c) => isAdmin || canAny(c.managePerms) || c.viewOnlyHref)
              .map((c) => {
                const manage = isAdmin || canAny(c.managePerms);
                const link = manage ? c.href : (c.viewOnlyHref ?? c.href);
                return (
                  <Link key={c.title} href={link} className="rounded border p-5 hover:bg-gray-50">
                    <div className="mb-1 flex items-center justify-between">
                      <div className="text-lg font-semibold">{c.title}</div>
                      <span className={`rounded px-2 py-0.5 text-xs ${manage ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                        {manage ? 'Manage' : 'View only'}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">{c.desc}</div>
                    <div className="mt-2 text-xs text-gray-500">{link}</div>
                  </Link>
                );
              })}
          </div>

          {(cards.filter((c) => isAdmin || canAny(c.managePerms) || c.viewOnlyHref).length === 0) && (
            <div className="mt-6 rounded border bg-yellow-50 p-4 text-sm text-yellow-800">No sections available for your account yet. Please contact an administrator.</div>
          )}

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">

            <div className="rounded-lg border bg-white p-5">
              <div className="mb-3 text-sm font-semibold text-gray-900">Your permissions</div>
              <div className="flex max-h-40 flex-wrap gap-2 overflow-auto">
                {Array.isArray(permissions) && permissions.length ? (
                  permissions.map((p) => (
                    <span key={p} className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                      {p}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-gray-500">No explicit permissions</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
