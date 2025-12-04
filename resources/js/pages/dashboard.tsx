import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                </div>
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border p-6">
                    <div className="grid gap-6 md:grid-cols-3">
                        <Link href="/admin/trust-reasons" className="group block rounded-xl border p-5 hover:bg-muted/30">
                            <div className="mb-2 text-sm text-muted-foreground">Content</div>
                            <div className="text-lg font-semibold">Manage "Why Trust Us" Items</div>
                            <div className="text-sm text-muted-foreground">Create, edit, delete and order cards shown on the home page.</div>
                        </Link>
                        <Link href="/admin/core-offerings" className="group block rounded-xl border p-5 hover:bg-muted/30">
                            <div className="mb-2 text-sm text-muted-foreground">Content</div>
                            <div className="text-lg font-semibold">Manage Core Offerings</div>
                            <div className="text-sm text-muted-foreground">Create, edit, delete and order services shown on the Core Offerings page.</div>
                        </Link>
                        <Link href="/admin/notable-projects" className="group block rounded-xl border p-5 hover:bg-muted/30">
                            <div className="mb-2 text-sm text-muted-foreground">Content</div>
                            <div className="text-lg font-semibold">Manage Notable Projects</div>
                            <div className="text-sm text-muted-foreground">Create, edit, delete and order projects shown on the home page.</div>
                        </Link>
                        <Link href="/admin/profiles" className="group block rounded-xl border p-5 hover:bg-muted/30">
                            <div className="mb-2 text-sm text-muted-foreground">Content</div>
                            <div className="text-lg font-semibold">Manage Our Profiles</div>
                            <div className="text-sm text-muted-foreground">Add, edit, delete and order items shown on the Our Profile page.</div>
                        </Link>
                        <Link href="/admin/blog-posts" className="group block rounded-xl border p-5 hover:bg-muted/30">
                            <div className="mb-2 text-sm text-muted-foreground">Content</div>
                            <div className="text-lg font-semibold">Manage Blog Posts</div>
                            <div className="text-sm text-muted-foreground">Publish and manage articles shown on the Blogs page.</div>
                        </Link>
                        <Link href="/admin/achievements" className="group block rounded-xl border p-5 hover:bg-muted/30">
                            <div className="mb-2 text-sm text-muted-foreground">Content</div>
                            <div className="text-lg font-semibold">Manage Achievements</div>
                            <div className="text-sm text-muted-foreground">Counters displayed in the Achievements section on the home page.</div>
                        </Link>
                        <Link href="/admin/users" className="group block rounded-xl border p-5 hover:bg-muted/30">
                            <div className="mb-2 text-sm text-muted-foreground">Administration</div>
                            <div className="text-lg font-semibold">Manage Users & Roles</div>
                            <div className="text-sm text-muted-foreground">Create users, assign roles/permissions, and view invoices.</div>
                        </Link>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
