import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);

    // scroll listener
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-2 left-1/2 z-50 -translate-x-1/2 transition-all duration-300 ${
                isScrolled
                    ? 'w-full max-w-5xl rounded-2xl duration-300 transition-all border border-gray-300 bg-white/80 px-6 py-2 shadow-md backdrop-blur-md'
                    : 'w-full max-w-6xl px-8 py-4'
            }`}
        >
            <nav className="flex items-center justify-between">
                {/* Logo + App Name */}
                <div className="flex items-center gap-2">
                    <img
                        src="/Logo/ptcDL LOGO 14.02.23-3.png"
                        alt="Logo"
                        className="h-16 w-16"
                    />
                    <span className="text-lg font-bold">BD Police</span>
                </div>

                {/* Nav Items */}
                <div className="text-md flex items-center gap-6 font-semibold">
                    <Link href="/" className="hover:text-blue-600">
                        Home
                    </Link>
                    <Link href="/about" className="hover:text-blue-600">
                        Services
                    </Link>
                    <Link href="/services" className="hover:text-blue-600">
                        Opportunies
                    </Link>
                    <Link href="/contact" className="hover:text-blue-600">
                        Resources
                    </Link>
                    <Link href="/contact" className="hover:text-blue-600">
                        About Police
                    </Link>
                    <Link href="/contact" className="hover:text-blue-600">
                        Notice
                    </Link>
                </div>
            </nav>
        </header>
    );
}
