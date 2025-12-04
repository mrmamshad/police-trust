import { Link, usePage } from '@inertiajs/react';
import ShadToaster from '@/components/ShadToaster';
import AppointmentModal from '@/components/AppointmentModal';
import React, { useEffect, useState } from 'react';
import { Facebook, Linkedin, Twitter, Youtube } from 'lucide-react';
import NoticeTrigger from '@/components/NoticeTrigger';

interface Props {
    children: React.ReactNode;
}

export default function SiteLayout({ children }: Props) {
    const [menuOpen, setMenuOpen] = useState(false);
    const { props }: any = usePage();
    const roles: string[] = (props?.abilities?.roles ?? []) as string[];
    const isAdmin = roles.includes('admin');
    const isLoggedIn = !!props?.auth?.user;
    const [aptOpen, setAptOpen] = useState(false);
    useEffect(() => {
        const handler = () => setAptOpen(true);
        window.addEventListener('open-appointment', handler as any);
        return () => window.removeEventListener('open-appointment', handler as any);
    }, []);
    const ss = (props?.siteSettings ?? {}) as any;
    const appLogo = ss.app_logo ?? '/Logo/ptcDL LOGO 14.02.23-2.png';
    const appName = ss.app_name ?? 'Police Trust';
    const appSlogan = ss.app_slogan ?? 'Construction & Development Ltd.';
    const facebook = ss.facebook_link ?? '#';
    const whatsapp = ss.whatsapp_link ?? '#';
    return (
        <div className="min-h-screen bg-white">
            <ShadToaster />
            <AppointmentModal open={aptOpen} onClose={() => setAptOpen(false)} />
            {/* Header (BIDA style) */}
            <header className="bg-stone-50">
                {/* Top row (sticky) */}
                <div className="sticky top-0 z-50 bg-stone-50">
                    <div className="container mx-auto flex items-center justify-between px-4 py-4 md:py-6">
                        {/* Logo + Title */}
                        <Link href="/">
                            <div className="flex items-center gap-3 md:gap-0">
                                {/* Logo */}
                                <img
                                    src={appLogo}
                                    alt="Logo"
                                    className="h-12 w-auto md:h-20"
                                />
                                <div className="leading-[1.05]">
                                    <div className="font-['Roboto'] text-lg leading-[1.02] font-bold tracking-wide text-gray-900 drop-shadow-[0_4px_10px_rgba(0,0,0,0.05)] md:text-4xl">
                                        {appName}
                                    </div>
                                    {appSlogan && (
                                        <div className="mt-0.5 max-w-[260px] truncate text-[10px] font-semibold leading-tight text-gray-700 sm:max-w-none sm:text-xs md:text-lg">
                                            {appSlogan}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Link>
                        {/* Desktop right area: Appointment */}
                        <div className="hidden items-center gap-5 lg:flex">
                            <button onClick={() => setAptOpen(true)} className="rounded-md bg-gradient-to-r cursor-pointer from-blue-400 to-blue-800 px-6 py-3 text-base font-semibold text-white hover:bg-red-900 md:text-lg">
                                BOOK AN APPOINTMENT
                            </button>
                            <NoticeTrigger />
                        </div>
                        {/* Mobile/Tablet hamburger (show below lg) */}
                        <button
                            className="inline-flex items-center justify-center rounded-md border border-gray-300 p-2 text-gray-800 lg:hidden"
                            aria-label="Toggle menu"
                            onClick={() => setMenuOpen((v) => !v)}
                        >
                            {/* simple burger icon */}
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="h-6 w-6"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
                                />
                            </svg>
                        </button>
                    </div>
                    {/* Divider (inside sticky) */}
                    <div className="border-b-2 border-black/40" />
                </div>
            </header>

            {/* Bottom nav row (not sticky) */}
            <nav className="bg-stone-50">
                <div className="container mx-auto px-4">
                    {/* Desktop nav (from lg and up) */}
                    <ul className="hidden items-center justify-between py-5 lg:flex lg:justify-start lg:gap-8">
                        {[
                            { label: 'HOME', href: '/' },
                            { label: 'PROJECTS', href: '#' },
                            { label: 'OUR PROFILE', href: '/our-profile' },
                            { label: 'ABOUT US', href: '/about' },
                            { label: 'CONTACT US', href: '/contact' },
                            { label: 'BLOGS', href: '/blogs' },
                            // show user dashboard link only for logged-in non-admins
                            ...(isLoggedIn && !isAdmin
                                ? ([{ label: 'USER DASHBOARD', href: '/user-dashboard' }] as const)
                                : ([] as const)),
                        ].map((item, idx, arr) => {
                            const isActive =
                                typeof window !== 'undefined' &&
                                window.location.pathname === item.href;
                            const isProjects = item.label === 'PROJECTS';
                            return (
                                <li
                                    key={item.label}
                                    className="relative flex items-center gap-8 group"
                                >
                                    {item.href === '#' ? (
                                        <span className="text-lg font-semibold tracking-wide text-gray-900 hover:text-blue-600">
                                            {item.label}
                                        </span>
                                    ) : (
                                        <Link
                                            href={item.href}
                                            className={`${isActive ? 'text-blue-600' : 'text-gray-900 hover:text-blue-600'} text-lg font-semibold tracking-wide`}
                                        >
                                            {item.label}
                                        </Link>
                                    )}
                                    {isProjects && (
                                        <div
                                            className="absolute left-0 top-full z-50 min-w-[220px] origin-top rounded-md border bg-white py-2 shadow-lg invisible opacity-0 translate-y-2 scale-95 transition-all duration-200 ease-out group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 pointer-events-none group-hover:pointer-events-auto"
                                        >
                                            <Link href="/projects/complete" className="block px-4 py-2 text-gray-800 hover:bg-blue-50 hover:text-blue-700">Completed</Link>
                                            <Link href="/projects/upcoming" className="block px-4 py-2 text-gray-800 hover:bg-blue-50 hover:text-blue-700">Upcoming</Link>
                                            <Link href="/projects/ongoing" className="block px-4 py-2 text-gray-800 hover:bg-blue-50 hover:text-blue-700">Ongoing</Link>
                                        </div>
                                    )}
                                    
                                    {idx < arr.length - 1 && (
                                        <span
                                            className="hidden h-7 w-px bg-black/30 md:block"
                                            aria-hidden="true"
                                        />
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                    {/* Mobile/Tablet nav dropdown */}
                    <div
                        className={`lg:hidden ${menuOpen ? 'block' : 'hidden'}`}
                    >
                        <ul className="space-y-2 py-4">
                            {[
                                { label: 'HOME', href: '/' },
                                { label: 'Complete Projects', href: '/projects/complete' },
                                { label: 'Ongoing Projects', href: '/projects/ongoing' },
                                { label: 'Upcoming Projects', href: '/projects/upcoming' },
                                { label: 'OUR PROFILE', href: '/our-profile' },
                                { label: 'ABOUT US', href: '/about' },
                                { label: 'BLOGS', href: '/blogs' },
                                { label: 'CONTACT US', href: '/contact' },
                                { label: 'Circulars', href: '/circulars' },
                                ...(isLoggedIn && !isAdmin
                                    ? ([{ label: 'USER DASHBOARD', href: '/user-dashboard' }] as const)
                                    : ([] as const)),
                            ].map((item) => {
                                const isActive =
                                    typeof window !== 'undefined' &&
                                    window.location.pathname === item.href;
                                return item.href === '#' ? (
                                    <li key={item.label} className="px-1">
                                        <span className="block rounded-md px-2 py-1.5 text-xs sm:text-base font-medium text-gray-900">
                                            {item.label}
                                        </span>
                                    </li>
                                ) : (
                                    <li key={item.label} className="px-1">
                                        <Link
                                            href={item.href}
                                            onClick={() => setMenuOpen(false)}
                                            className={`block rounded-md px-2 py-1.5 text-xs sm:text-base font-medium ${isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-900 hover:bg-blue-50 hover:text-blue-700'}`}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                        <div className="flex items-center gap-2 pb-4">
                            <button onClick={() => { setAptOpen(true); setMenuOpen(false); }} className="flex-1 rounded-md bg-gradient-to-r from-blue-400 to-blue-800 px-3 py-2 text-xs font-semibold text-white hover:from-blue-500 hover:to-blue-900">
                                BOOK AN APPOINTMENT
                            </button>
                            {/* Notice ticker hidden on small screens to keep drawer simple */}
                        </div>
                    </div>
                </div>
                <div className="border-b-2 border-black/40" />
            </nav>

            <main>{children}</main>

            {/* Footer */}
            <footer className="bg-stone-50 pt-12 text-gray-900">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-3">
                        {/* Left: Brand + Address */}
                        <div>
                            <div className="mb-6 flex items-start gap-1">
                                <img
                                    src={appLogo}
                                    alt="Logo"
                                    className="h-20 w-auto"
                                />
                                <div>
                                    <h3 className="text-2xl leading-tight font-extrabold md:text-3xl">
                                        {appName}
                                    </h3>
                                    {appSlogan && (
                                        <div className="mt-0.5 max-w-[260px] truncate text-[10px] font-semibold leading-tight text-gray-700 sm:max-w-none sm:text-xs md:text-lg">
                                            {appSlogan}
                                        </div>
                                    )}
                                </div>
                            </div>
                            {/* Socials */}
                            <div className="mb-6 flex items-center gap-3">
                                <a
                                    href={facebook}
                                    className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-black text-white hover:bg-black/90"
                                    aria-label="LinkedIn"
                                >
                                    <Linkedin size={20} />
                                </a>
                                <a
                                    href={facebook}
                                    className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-black text-white hover:bg-black/90"
                                    aria-label="Facebook"
                                >
                                    <Facebook size={20} />
                                </a>
                                <a
                                    href={whatsapp}
                                    className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-black text-white hover:bg-black/90"
                                    aria-label="X"
                                >
                                    <Twitter size={20} />
                                </a>
                                <a
                                    href="#"
                                    className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-black text-white hover:bg-black/90"
                                    aria-label="YouTube"
                                >
                                    <Youtube size={20} />
                                </a>
                            </div>
                        </div>

                        {/* Middle: Contact Information and Our Services */}
                        <div>
                            <h4 className="mb-4 text-xl font-extrabold md:text-2xl">
                                CONTACT
                            </h4>
                            <div className="space-y-2 text-[15px]">
                                <div>13/1, Topkhana Road ( 2 & 3</div>
                                <div>Floor), Segunbagicha, Dhaka-1000</div>
                                <div>+88 02-226637600</div>
                                <div>+8801321142100-20</div>
                                <div>policetrust2021@gmail.com</div>
                            </div>
                            

                        </div>

                        {/* Right: Important Links */}
                        <div>
                            <h4 className="mb-4 text-xl font-extrabold md:text-2xl">
                                IMPORTANT LINKS
                            </h4>
                            <ul className="space-y-3 text-[15px]">
                                <li>
                                    <a href="#" className="hover:underline">
                                        Company Resources
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:underline">
                                        Key Information
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:underline">
                                        Project Resources
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:underline">
                                        Our Services
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                {/* Bottom Blue Bar */}
                <div className="mt-8 bg-blue-600 text-white">
                    <div className="container mx-auto px-4 py-5 text-center text-sm font-medium md:text-base">
                        © 2025 {appName}. All
                        rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}
