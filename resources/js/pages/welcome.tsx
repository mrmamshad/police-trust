import { Head, Link, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Building2,
    MapPin,
    RefreshCcw,
    Ruler,
    Settings,
    TestTube,
    Warehouse,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import SiteLayout from '../layouts/SiteLayout';
import { whyInvestCards, signatureProjects, homeBlogs, opportunities, heroHighlights } from '../data/demoData';


// Static showcase: Signature Projects (swap URLs with your own images)
type SignatureProject = {
    id?: number | null;
    title: string;
    location: string;
    status: string;
    image: string;
};

// কাউন্ট-আপ কম্পোনেন্ট (ডিপেনডেন্সি ছাড়া স্মুথ অ্যানিমেশন)
const AnimatedCounter: React.FC<{
    target: number;
    duration?: number; // ms
    format?: (v: number) => string;
}> = ({ target, duration = 1200, format }) => {
    const [value, setValue] = useState(0);
    const ref = useRef<HTMLSpanElement | null>(null);
    const started = useRef(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !started.current) {
                        started.current = true;
                        const start = performance.now();
                        const startVal = 0;
                        const animate = (t: number) => {
                            const p = Math.min((t - start) / duration, 1);
                            const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
                            const current =
                                startVal + (target - startVal) * eased;
                            setValue(current);
                            if (p < 1) requestAnimationFrame(animate);
                        };
                        requestAnimationFrame(animate);
                    }
                });
            },
            { threshold: 0.3 },
        );
        io.observe(el);
        return () => io.disconnect();
    }, [target, duration]);

    const display = format ? format(value) : Math.floor(value).toString();
    return (
        <span ref={ref} className="tabular-nums">
            {display}
        </span>
    );
};

const bidaHelps = [
    {
        slug: 'construction-services',
        title1: 'CONSTRUCTION',
        title2: 'SERVICES',
        desc: 'নির্মাণ সংক্রান্ত সব ধাপ নিয়ে তাৎক্ষণিক দিকনির্দেশনা ও সাপোর্ট পান।',
        icon: Building2,
        iconBg: 'bg-blue-50',
    },
    {
        slug: 'land-development-solutions',
        title1: 'LAND DEVELOPMENT',
        title2: 'SOLUTIONS',
        desc: 'ভূমি উন্নয়ন সংক্রান্ত অ্যাপয়েন্টমেন্ট ও পরামর্শ সেবা সহজে বুক করুন।',
        icon: MapPin,
        iconBg: 'bg-blue-50',
    },
    {
        slug: 'interior-design-consultancy',
        title1: 'INTERIOR DESIGN',
        title2: 'CONSULTANCY',
        desc: 'ইন্টেরিয়র প্রজেক্টের পর সার্ভিস, ট্রাবলশুট ও ফলো-আপ সাপোর্ট পান।',
        icon: Ruler,
        iconBg: 'bg-blue-50',
    },
    {
        slug: 'retrofitting-solutions',
        title1: 'RETROFITTING',
        title2: 'SOLUTIONS',
        desc: 'বিদ্যমান ভবনের আধুনিকায়ন ও কমার্শিয়াল সেটআপে পূর্ণ সহায়তা।',
        icon: RefreshCcw,
        iconBg: 'bg-blue-50',
    },
    {
        slug: 'steel-building-peb-solutions',
        title1: 'STEEL BUILDING',
        title2: '(PEB) SOLUTIONS',
        desc: 'ডমেস্টিক স্টিল বিল্ডিং প্রজেক্টে পরিকল্পনা থেকে বাস্তবায়ন পর্যন্ত সাপোর্ট।',
        icon: Warehouse,
        iconBg: 'bg-blue-50',
    },
    {
        slug: 'electro-mechanical-projects',
        title1: 'ELECTRO-MECHANICALS',
        title2: 'PROJECTS',
        desc: 'ইলেকট্রো-মেকানিক্যাল প্রজেক্টে পূর্ণাঙ্গ টেকনিক্যাল ও অপারেশনাল ফ্যাসিলিটেশন।',
        icon: Settings,
        iconBg: 'bg-blue-50',
    },
    {
        slug: 'salt-test-survey',
        title1: 'SALT TEST',
        title2: 'SURVEY',
        desc: 'নির্মাণের পূর্বে নির্ভরযোগ্য সল্ট টেস্ট ও সার্ভে সেবা গ্রহণ করুন।',
        icon: TestTube,
        iconBg: 'bg-blue-50',
    },
];

type Opportunity = {
    title: string;
    img: string; // background-image url('...')
    stats: string[]; // hover details
};

// Why Trust Us: dynamic data fetched from API
type TrustReasonView = {
    id: number;
    title: string;
    body?: string;
    bg?: string | null;
};

// Notable Projects: dynamic data
type NotableProjectView = {
    id: number;
    title: string;
    image?: string | null;
    stats: string[];
};

// Achievements: dynamic data
type AchievementView = {
    id: number;
    title: string;
    value: number;
    formatter: 'integer' | 'thousands_k' | 'thousands_k_plus';
};


const LandingPage = () => {
    const { props }: any = usePage();
    const [trustReasons, setTrustReasons] = useState<TrustReasonView[]>(
        Array.isArray(props?.trustReasons) ? props.trustReasons : [],
    );
    const [notableProjects, setNotableProjects] = useState<
        NotableProjectView[]
    >(
        Array.isArray(props?.notableProjects)
            ? (props.notableProjects as NotableProjectView[])
            : [],
    );
    const [achievements, setAchievements] = useState<AchievementView[]>(
        Array.isArray(props?.achievements)
            ? (props.achievements as AchievementView[])
            : [],
    );
    const ss = (props?.siteSettings ?? {}) as any;
    const landingVideo: string = ss.landing_video ?? '/Videos/video.mp4';
    const landingTitle: string = ss.landing_title ?? 'BANGLADESH';
    const landingHeading: string =
        ss.landing_heading ?? 'THE RISING STAR OF ASIA';
    const metaTitle: string = ss.meta_title ?? '';
    const metaDescription: string = ss.meta_description ?? '';
    const metaKeywords: string = ss.meta_keywords ?? '';

    useEffect(() => {
        let active = true;
        fetch('/api/trust-reasons')
            .then((r) => r.json())
            .then((json) => {
                if (!active) return;
                if (Array.isArray(json))
                    setTrustReasons(json as TrustReasonView[]);
            })
            .catch(() => {
                // ignore; keep existing state (possibly from SSR)
            });
        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        let active = true;
        fetch('/api/notable-projects')
            .then((r) => r.json())
            .then((json) => {
                if (!active) return;
                if (Array.isArray(json))
                    setNotableProjects(json as NotableProjectView[]);
            })
            .catch(() => {
                // ignore; keep SSR
            });
        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        let active = true;
        fetch('/api/achievements')
            .then((r) => r.json())
            .then((json) => {
                if (!active) return;
                if (Array.isArray(json))
                    setAchievements(json as AchievementView[]);
            })
            .catch(() => {
                // ignore; keep existing state (possibly from SSR)
            });
        return () => {
            active = false;
        };
    }, []);
    return (
        <SiteLayout>
            <Head>
                {metaTitle && <title>{metaTitle}</title>}
                {metaDescription && <meta name="description" content={metaDescription} />}
                {metaKeywords && <meta name="keywords" content={metaKeywords} />}
            </Head>
            {/* Header & Nav are provided by SiteLayout */}

            {/* Hero Section (Video background) */}
            <section className="relative overflow-hidden text-white">
                {/* Background video */}
                <video
                    className="absolute inset-0 z-0 h-full w-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    poster="/Videos/video-poster.jpg"
                    src={landingVideo}
                />
                <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />

                <div className="relative z-10 container mx-auto px-4 py-16 sm:py-24 md:py-32 lg:py-36">
                    <div className="max-w-5xl">
                        <h1
                            className="mb-2 text-2xl leading-tight font-extrabold tracking-wide text-white uppercase drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)] sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl"
                            style={{ textShadow: '0 3px 8px rgba(0,0,0,.55)' }}
                        >
                            {landingTitle}
                        </h1>
                        <h2
                            className="mb-6 text-lg leading-tight font-black tracking-wider text-white uppercase drop-shadow-[0_3px_8px_rgba(0,0,0,0.6)] sm:mb-8 sm:text-xl md:text-2xl lg:text-3xl"
                            style={{ textShadow: '0 2px 6px rgba(0,0,0,.6)' }}
                        >
                            {landingHeading}
                        </h2>

                        <div className="mb-6 flex flex-col items-start gap-3 sm:mb-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 md:mb-10 md:gap-6">
                            {heroHighlights.map((t, i) => (
                                <div
                                    key={i}
                                    className="flex w-full items-center sm:w-auto"
                                >
                                    {i !== 0 && (
                                        <span className="mx-4 hidden h-6 w-px bg-white/70 sm:inline-block" />
                                    )}
                                    <span className="w-full rounded-full bg-white/10 px-3 py-2 text-center text-xs font-semibold tracking-wide backdrop-blur sm:w-auto sm:text-sm sm:whitespace-nowrap">
                                        {t}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                            <Link
                                href="/core-offerings"
                                className="w-full rounded-lg bg-blue-700 px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-800 sm:w-auto sm:text-base"
                            >
                                CORE OFFERINGS
                            </Link>
                            <button
                                onClick={() =>
                                    window.dispatchEvent(
                                        new Event('open-appointment'),
                                    )
                                }
                                className="w-full rounded-lg border border-white/80 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white hover:text-black sm:w-auto sm:text-base"
                            >
                                BOOK AN APPOINTMENT
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Investment Impact Stats */}
            <section className="bg-gray-50 py-12 sm:py-12">
                <div className="mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-12 text-center">
                        <h2 className="mb-3 text-2xl font-extrabold text-gray-900 sm:text-3xl md:text-4xl">
                            OUR ACHIEVEMENTS SO FAR
                        </h2>
                        <div className="inline-flex flex-wrap items-center gap-2 rounded-full border bg-white px-3 py-1.5 text-xs text-gray-700 shadow-sm sm:gap-3 sm:px-5 sm:py-2 sm:text-sm">
                            <span className="whitespace-nowrap">
                            Transforming Visions into Reality
                            </span>
                            <span className="hidden h-5 w-[1px] bg-gray-300 sm:inline-block" />
                            <span className="hidden font-semibold text-gray-900 sm:inline">
                            Delivering on Our Promise
                            </span>
                        </div>
                    </div>
                    <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 sm:gap-8 md:grid-cols-4 md:gap-10">
                        {(achievements.length ? achievements : []).map(
                            (a, i) => (
                                <div key={a.id ?? i} className="text-center">
                                    <div className="mb-1 text-3xl font-extrabold text-[#1447e6] sm:text-4xl md:text-6xl">
                                        <AnimatedCounter
                                            target={a.value}
                                            format={(v) => {
                                                switch (a.formatter) {
                                                    case 'thousands_k':
                                                        return `${(v / 1000).toFixed(1)}K`;
                                                    case 'thousands_k_plus':
                                                        return `${Math.round(v / 1000)}K+`;
                                                    default:
                                                        return `${Math.floor(v)}`;
                                                }
                                            }}
                                        />
                                    </div>
                                    <div className="text-xs tracking-wide text-gray-700 uppercase sm:text-sm">
                                        {a.title}
                                    </div>
                                </div>
                            ),
                        )}
                        {achievements.length === 0 && (
                            <div className="col-span-4 text-center text-gray-600">
                                No achievements found.
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Why trust us */}
            <section className="bg-white py-8 sm:py-12">
                <div className="mx-auto px-4 sm:px-8 md:px-12 lg:px-20">
                    <div className="mb-8 sm:mb-12 text-center">
                        <h2 className="mb-6 text-2xl font-extrabold text-gray-800 sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
                            WHY TRUST US ?
                        </h2>
                    </div>
                    <div className="mx-auto grid max-w-8xl grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {trustReasons.map((item: any, idx: number) => (
                            <div
                                key={idx}
                                className="group relative h-[14rem] overflow-hidden rounded-xl border border-gray-200 shadow-sm sm:h-[16rem] md:h-[18rem] lg:h-[20rem] xl:h-[24rem]"
                            >
                                {/* Background Image */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    style={{
                                        backgroundImage:
                                            item.bg ||
                                            (whyInvestCards[idx] &&
                                                whyInvestCards[idx].bg),
                                    }}
                                />
                                {/* Overlay for readability */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                                {/* Content */}
                                <div className="relative z-10 flex h-full flex-col justify-end p-4 text-white sm:p-6 md:p-8 lg:p-10">
                                    {/* Title always visible */}
                                    <h3 className="text-lg leading-tight font-extrabold drop-shadow-[0_3px_6px_rgba(0,0,0,0.6)] sm:text-xl md:text-2xl lg:text-3xl">
                                        {item.title}
                                    </h3>
                                    {/* Description appears on hover */}
                                    <p className="mt-2 translate-y-3 text-xs opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:text-sm md:text-base">
                                        {item.body}
                                    </p>
                                </div>
                            </div>
                        ))}
                        {trustReasons.length === 0 && (
                            <div className="text-center text-gray-600">
                                No items available.
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* How Can BIDA Help */}

            <section className="bg-stone-50 py-8 sm:py-12">
                <div className="mx-auto px-4 sm:px-8 md:px-12 lg:px-20">
                    <div className="mb-8 sm:mb-12 text-center">
                        <h2 className="mb-3 text-xl font-extrabold text-gray-900 sm:text-2xl md:text-3xl lg:text-4xl">
                            Our Services
                        </h2>
                        <p className="text-base sm:text-lg md:text-xl text-gray-700">
                            Your Vision, Our Expertise—Delivered Together.
                        </p>
                    </div>
                    <div className="mx-auto grid max-w-8xl grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {bidaHelps.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    href={`/help/${item.slug}`}
                                    key={idx}
                                    className={`group relative overflow-hidden rounded-[20px] border border-gray-200 bg-white transition-all duration-500 ease-out hover:-translate-y-1 hover:bg-blue-800 hover:shadow-xl ${
                                        idx % 3 === 0 || idx % 3 === 2
                                            ? 'rounded-tr-[120px]'
                                            : ''
                                    }`}
                                >
                                    <div className="flex min-h-[240px] flex-col p-6 sm:p-8 lg:p-10">
                                        <div className="mb-4 sm:mb-5">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-blue-700 text-blue-700 transition-all duration-300 ease-out group-hover:border-white group-hover:text-white sm:h-14 sm:w-14">
                                                <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                                            </div>
                                        </div>
                                        <div className="mt-auto">
                                            <h3 className="text-lg font-extrabold tracking-wide text-gray-900 transition-colors duration-300 ease-out group-hover:text-white sm:text-xl">
                                                {item.title1}
                                            </h3>
                                            <h4 className="text-lg font-extrabold tracking-wide text-gray-900 transition-colors duration-300 ease-out group-hover:text-white sm:text-xl">
                                                {item.title2}
                                            </h4>
                                            <p className="mt-2 text-sm text-gray-600 transition-colors duration-300 ease-out group-hover:text-blue-50 sm:text-base">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                    <div className="mt-8 sm:mt-10 text-center">
                        <Link
                            href="/help"
                            className="rounded-lg bg-blue-700 px-6 py-2 font-medium text-white transition-colors hover:bg-blue-800 sm:px-8 sm:py-3"
                        >
                            EXPLORE ALL
                        </Link>
                    </div>
                </div>
            </section>

            {/* Investment Opportunities (Arched Carousel) */}
            <section className="bg-white py-8 sm:py-12">
                <div className="mx-auto px-4 sm:px-8 md:px-12 lg:px-20">
                    <div className="mb-8 sm:mb-12 text-center">
                        <h2 className="mb-6 text-xl font-bold text-gray-800 sm:text-2xl md:text-3xl">
                            NOTABLE PROJECTS
                        </h2>
                    </div>
                    {/* Auto-scrolling marquee like OUR CLIENTS */}
                    <style>{`
                        @keyframes marqueeProjects {
                            from { transform: translateX(0); }
                            to { transform: translateX(-50%); }
                        }
                        .projects-marquee {
                            display: inline-flex;
                            animation: marqueeProjects 40s linear infinite;
                        }
                        /* Pause marquee when hovering anywhere over the track or its children */
                        .projects-marquee:hover { 
                            animation-play-state: paused; 
                        }
                    `}</style>

                    <div className="relative mx-auto max-w-8xl overflow-hidden">
                        <div className="projects-marquee gap-4 px-1 pb-6 sm:gap-6 md:gap-8">
                            {Array.from({ length: 2 }).map((_, copyIdx) => (
                                <React.Fragment key={copyIdx}>
                                    {(notableProjects.length
                                        ? notableProjects
                                        : opportunities.map((o, i) => ({
                                              id: i + 1,
                                              title: o.title,
                                              image: o.img
                                                  ?.replace(/^url\('/, '')
                                                  .replace(/'\)$/,'') ,
                                              stats: o.stats,
                                          }))
                                    ).map((op: any, idx: number) => (
                                        <Link
                                            href={
                                                op.id
                                                    ? `/notable-projects/${op.id}`
                                                    : '#'
                                            }
                                            key={`${copyIdx}-${idx}`}
                                            className="group relative h-[400px] w-[260px] shrink-0 cursor-pointer sm:h-[460px] sm:w-[300px] md:h-[520px] md:w-[360px] lg:h-[560px] lg:w-[400px]"
                                        >
                                            <div className="absolute inset-0 overflow-hidden rounded-t-[160px] rounded-b-[24px] shadow-lg sm:rounded-t-[180px] md:rounded-t-[200px]">
                                                <div
                                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                                    style={{
                                                        backgroundImage: op.image
                                                            ? `url('${op.image}')`
                                                            : undefined,
                                                    }}
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                                                <div className="relative z-10 flex h-full flex-col justify-end p-5 text-white sm:p-6 md:p-8">
                                                    <div className="transition-transform duration-500 group-hover:-translate-y-4">
                                                        <h3 className="text-lg leading-tight font-extrabold drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)] sm:text-xl md:text-2xl lg:text-3xl">
                                                            {op.title}
                                                        </h3>
                                                    </div>
                                                    <ul className="mt-3 translate-y-5 space-y-1 text-xs opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:text-sm md:text-base">
                                                        {Array.isArray(op.stats) &&
                                                            op.stats.map((s: string, i: number) => (
                                                                <li key={i} className="leading-snug">
                                                                    {s}
                                                                </li>
                                                            ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8 sm:mt-10 text-center">
                        <Link
                            href="/notable-projects"
                            className="rounded-lg bg-blue-700 px-6 py-2 font-medium text-white transition-colors hover:bg-blue-800 sm:px-8 sm:py-3"
                        >
                            EXPLORE ALL
                        </Link>
                    </div>
                </div>
            </section>

            {/* Key Investors (Marquee) */}
            <section className="bg-stone-50 py-8 sm:py-12">
                <style>{`
                    @keyframes marqueeLTR {
                    from { transform: translateX(-100%); }
                    to { transform: translateX(100%); }
                    }
                    @keyframes marqueeRTL {
                    from { transform: translateX(100%); }
                    to { transform: translateX(-100%); }
                    }
                    
                    .marquee-container {
                    display: flex;
                    animation-iteration-count: infinite;
                    animation-timing-function: linear;
                    }
                    
                    .marquee-ltr {
                    animation: marqueeLTR 30s linear infinite;
                    }
                    
                    .marquee-rtl {
                    animation: marqueeRTL 32s linear infinite;
                    }
                `}</style>

                <div className="mx-auto px-4 sm:px-8 md:px-12 lg:px-20">
                    <div className="mb-8 sm:mb-10 text-center">
                        <h2 className="text-xl font-extrabold text-gray-900 sm:text-2xl md:text-3xl lg:text-4xl">
                            OUR CLIENTS
                        </h2>
                    </div>

                    {/* Row 1 → Left ➡ Right - Multiple copies for continuous animation */}
                    <div className="relative overflow-hidden py-4">
                        <div className="marquee-container marquee-ltr whitespace-nowrap">
                            {/* Multiple sets for continuous scrolling */}
                            {Array.from({ length: 4 }, (_, setIndex) =>
                                [
                                    'https://upload.wikimedia.org/wikipedia/en/thumb/8/85/Insignia_of_Dhaka_Metropolitan_Police_%28DMP%29.svg/1200px-Insignia_of_Dhaka_Metropolitan_Police_%28DMP%29.svg.png',
                                    'https://riverpolice.portal.gov.bd/themes/responsive_npf/img/logo/riverpolice.png',
                                    'https://www.tbsnews.net/sites/default/files/styles/big_2/public/images/2025/06/04/industrial-police.jpg',
                                    'https://ptctangail.police.gov.bd/wp-content/uploads/2021/05/15492180_1839241932980724_7274842805368529486_n.jpg',
                                    'https://lh6.googleusercontent.com/proxy/nt6dtTPdNNlMHUGuNRKlM5WHvgLfsJY1cdaYlRsvjtNwzVopbi6AXa43tBH2s9FixjJqLhi7wUPC8Pc3Hn3wcKR3_Fvzv9BNNA',
                                ].map((src, i) => (
                                    <img
                                        key={`r1-set${setIndex}-${i}`}
                                        src={src}
                                        alt="Client logo"
                                        className="mx-4 h-10 object-contain opacity-90 transition-all duration-300 hover:scale-110 hover:opacity-100 sm:mx-6 sm:h-12 md:mx-8 md:h-16"
                                    />
                                )),
                            ).flat()}
                        </div>
                    </div>

                    {/* Row 2 → Right ➡ Left - Multiple copies for continuous animation */}
                    <div className="relative overflow-hidden py-4">
                        <div className="marquee-container marquee-rtl whitespace-nowrap">
                            {/* Multiple sets for continuous scrolling */}
                            {Array.from({ length: 4 }, (_, setIndex) =>
                                [
                                    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Old_Emblem_of_the_Criminal_Investigation_Department_%28Bangladesh%29.svg/250px-Old_Emblem_of_the_Criminal_Investigation_Department_%28Bangladesh%29.svg.png',
                                    'https://images.seeklogo.com/logo-png/39/1/armed-police-battalion-apbn-logo-png_seeklogo-397869.png',
                                    'https://upload.wikimedia.org/wikipedia/en/6/69/SpecialBranch.png',
                                    'https://polwelbd.com/images/751620197111.png',
                                ].map((src, i) => (
                                    <img
                                        key={`r2-set${setIndex}-${i}`}
                                        src={src}
                                        alt="Client logo"
                                        className="mx-4 h-10 object-contain opacity-90 transition-all duration-300 hover:scale-110 hover:opacity-100 sm:mx-6 sm:h-12 md:mx-8 md:h-16"
                                    />
                                )),
                            ).flat()}
                        </div>
                    </div>
                </div>
            </section>

            {/* Standard Operating Procedures (replacing Accolades) */}
            <section className="bg-stone-50 py-8 sm:py-12">
                <div className="mx-auto px-4 sm:px-8 md:px-12 lg:px-20">
                    <div className="mb-8 sm:mb-10 text-center">
                        <h2 className="text-xl font-extrabold text-gray-900 sm:text-2xl md:text-3xl lg:text-4xl">
                            STANDARD OPERATING PROCEDURES
                        </h2>
                        <p className="mt-2 text-sm sm:text-base text-gray-700">
                            Our structured, quality-driven delivery approach
                        </p>
                    </div>
                    {/** 4-step process cards */}
                    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
                        {/* Step 1 */}
                        <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-6">
                            <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-blue-50" />
                            <div className="relative z-10 flex items-start gap-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-700 text-blue-700 sm:h-12 sm:w-12">
                                    <span className="text-sm font-extrabold sm:text-lg">
                                        1
                                    </span>
                                </div>
                                <div>
                                    <h3 className="text-lg font-extrabold text-gray-900 sm:text-xl">
                                        Project Initiation and Planning
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-700 sm:text-base">
                                        In-depth consultations, site assessment,
                                        feasibility, timeline, budget and
                                        compliance planning.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-6">
                            <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-blue-50" />
                            <div className="relative z-10 flex items-start gap-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-700 text-blue-700 sm:h-12 sm:w-12">
                                    <span className="text-sm font-extrabold sm:text-lg">
                                        2
                                    </span>
                                </div>
                                <div>
                                    <h3 className="text-lg font-extrabold text-gray-900 sm:text-xl">
                                        Design and Technical Preparation
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-700 sm:text-base">
                                        Structural layouts, drawings, soil
                                        tests, BOQ and integration of advanced
                                        construction methods.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-6">
                            <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-blue-50" />
                            <div className="relative z-10 flex items-start gap-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-700 text-blue-700 sm:h-12 sm:w-12">
                                    <span className="text-sm font-extrabold sm:text-lg">
                                        3
                                    </span>
                                </div>
                                <div>
                                    <h3 className="text-lg font-extrabold text-gray-900 sm:text-xl">
                                        Execution and Quality Control
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-700 sm:text-base">
                                        Supervised execution with QA, safety
                                        compliance, and progress monitoring
                                        against plan.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 4 */}
                        <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-6">
                            <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-blue-50" />
                            <div className="relative z-10 flex items-start gap-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-700 text-blue-700 sm:h-12 sm:w-12">
                                    <span className="text-sm font-extrabold sm:text-lg">
                                        4
                                    </span>
                                </div>
                                <div>
                                    <h3 className="text-lg font-extrabold text-gray-900 sm:text-xl">
                                        Inspection, Handover, and Support
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-700 sm:text-base">
                                        Final inspections, documentation,
                                        commissioning and post-completion
                                        support as required.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Signature Projects (Static Gallery) */}
            <section className="bg-white py-8 sm:py-12">
                <div className="mx-auto px-4 sm:px-8 md:px-12 lg:px-20">
                    <div className="mb-8 sm:mb-10 text-center">
                        <h2 className="text-xl font-extrabold text-gray-900 sm:text-2xl md:text-3xl lg:text-4xl">
                            SIGNATURE PROJECTS
                        </h2>
                        <p className="mt-2 text-sm sm:text-base text-gray-700">
                            A quick glimpse of our highlighted works
                        </p>
                    </div>

                    <div className="mx-auto grid max-w-8xl grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {(Array.isArray(props?.signatureProjects) && props.signatureProjects.length
                            ? props.signatureProjects
                            : signatureProjects.map((p) => ({
                                  id: p.id,
                                  title: p.title,
                                  location: p.location,
                                  status: p.status,
                                  image: p.image,
                              }))
                        ).map((p: any, i: number) => (
                            <Link
                                href={p.id ? `/signature-projects/${p.id}` : '#'}
                                key={i}
                                className={`group relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm sm:rounded-2xl ${p.id ? 'cursor-pointer' : 'cursor-default'}`}
                            >
                                <div className="aspect-[16/10] w-full overflow-hidden">
                                    {p.image ? (
                                        <img
                                            src={p.image}
                                            alt={p.title}
                                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-500">
                                            No Image
                                        </div>
                                    )}
                                </div>
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-white opacity-0 transition-all duration-300 group-hover:opacity-100 sm:p-5">
                                    <h3 className="text-lg font-extrabold sm:text-xl">
                                        {p.title}
                                    </h3>
                                    <div className="mt-1 text-xs text-white/90 sm:text-sm">
                                        {p.location}
                                    </div>
                                    <span className={`mt-2 inline-block rounded-full px-2 py-1 text-xs font-semibold sm:px-3 ${
                                        p.status === 'completed' ? 'bg-green-700' :
                                        p.status === 'ongoing' ? 'bg-blue-700' :
                                        'bg-yellow-700'
                                    }`}>
                                        {p.status}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Blogs */}
            <section className="bg-white py-8 sm:py-12">
                <div className="mx-auto px-4 sm:px-8 md:px-12 lg:px-20">
                    <div className="mb-8 sm:mb-10 text-center">
                        <h2 className="text-xl font-extrabold text-gray-900 sm:text-2xl md:text-3xl lg:text-4xl">
                            OUR BLOGS
                        </h2>
                    </div>
                    <div className="mx-auto grid max-w-8xl grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {(Array.isArray(props?.homeBlogs) &&
                        props.homeBlogs.length
                            ? (props.homeBlogs as any[])
                            : homeBlogs.map((h) => ({
                                  id: 0,
                                  title: h.title,
                                  excerpt: h.excerpt,
                                  image: h.img,
                                  published_at: h.date,
                              }))
                        ).map((b: any, i: number) => (
                            <Link
                                href={b.id ? `/blogs/${b.id}` : '/blogs'}
                                key={i}
                                className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm sm:rounded-2xl"
                            >
                                <div className="aspect-[16/9] w-full overflow-hidden">
                                    {b.image ? (
                                        <img
                                            src={b.image}
                                            alt={b.title}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-500">
                                            No Image
                                        </div>
                                    )}
                                </div>
                                <div className="p-4 sm:p-6">
                                    <div className="mb-2 text-xs font-semibold text-gray-600 sm:text-sm">
                                        {b.published_at ?? ''}
                                    </div>
                                    <h3 className="text-base font-extrabold text-gray-900 sm:text-lg lg:text-xl">
                                        {b.title}
                                    </h3>
                                    <p className="mt-2 line-clamp-2 text-sm text-gray-700 sm:text-base">
                                        {b.excerpt ?? ''}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Floating Social Buttons */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="fixed right-4 bottom-6 hidden flex-col gap-3 sm:flex"
            >
                {/* WhatsApp Button */}
                <a
                    href="https://wa.me/8801781513106"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 shadow-lg transition hover:bg-green-600 sm:h-14 sm:w-14"
                >
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
                        alt="WhatsApp"
                        className="h-6 w-6 sm:h-7 sm:w-7"
                    />
                </a>

                {/* Facebook Button */}
                <a
                    href="https://www.facebook.com/mamshad.redgaara"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 shadow-lg transition hover:bg-blue-700 sm:h-14 sm:w-14"
                >
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                        alt="Facebook"
                        className="h-6 w-6 sm:h-7 sm:w-7"
                    />
                </a>
            </motion.div>
        </SiteLayout>
    );
};

export default LandingPage;
