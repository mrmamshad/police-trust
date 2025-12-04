import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { BookOpen, Folder, LayoutGrid } from 'lucide-react';
import AppLogo from './app-logo';
 



export function AppSidebar() {
    const { props }: any = usePage();
    const roles: string[] = (props.abilities?.roles ?? []) as string[];
    const perms: string[] = (props.abilities?.permissions ?? []) as string[];
    const isAdmin = roles.includes('admin');
    const can = (p: string) => perms.includes(p) || isAdmin; // admin bypass
    const canAny = (ps: string[]) => ps.some((p) => can(p));

    const mainNavItems: NavItem[] = [];
    // Non-admin landing link
    if (!isAdmin) {
        mainNavItems.push({ title: 'User Dashboard', href: '/user-dashboard', icon: LayoutGrid });
    }
    // Dashboard only for admin (admin dashboard)
    if (isAdmin) {
        mainNavItems.push({ title: 'Dashboard', href: dashboard(), icon: LayoutGrid });
    }
    if (canAny(['trust.create','trust.edit','trust.delete'])) {
        mainNavItems.push({ title: 'Trust Reasons', href: '/admin/trust-reasons', icon: Folder });
    }
    // Core Offerings restricted to admin per routes
    if (isAdmin) {
        mainNavItems.push({ title: 'Core Offerings', href: '/admin/core-offerings', icon: Folder });
    }
    if (isAdmin) {
        mainNavItems.push({ title: 'Appointments', href: '/admin/appointments', icon: Folder });
    }
    if (canAny(['notable.create','notable.edit','notable.delete'])) {
        mainNavItems.push({ title: 'Notable Projects', href: '/admin/notable-projects', icon: Folder });
    }
    if (canAny(['project.create','project.edit','project.delete'])) {
        mainNavItems.push({ title: 'Projects', href: '/admin/projects', icon: Folder });
    }
    if (canAny(['blog.create','blog.edit','blog.delete'])) {
        mainNavItems.push({ title: 'Blog Posts', href: '/admin/blog-posts', icon: Folder });
    }
    // Profiles (admin only)
    if (isAdmin) {
        mainNavItems.push({ title: 'Our Profiles', href: '/admin/profiles', icon: Folder });
    }
    if (canAny(['achievement.create','achievement.edit','achievement.delete'])) {
        mainNavItems.push({ title: 'Achievements', href: '/admin/achievements', icon: Folder });
    }
    // Circulars (admin only)
    if (isAdmin) {
        mainNavItems.push({ title: 'Circulars', href: '/admin/notices', icon: Folder });
    }
    if (canAny(['signature.create','signature.edit','signature.delete'])) {
        mainNavItems.push({ title: 'Signature Projects', href: '/admin/signature-projects', icon: Folder });
    }
    if (can('user.manage')) {
        mainNavItems.push({ title: 'Users', href: '/admin/users', icon: Folder });
    }
    if (isAdmin) {
        mainNavItems.push({ title: 'Settings', href: '/admin/settings', icon: BookOpen });
    }
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                {/* <NavFooter items={footerNavItems} className="mt-auto" /> */}
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
