import SiteLayout from '@/layouts/SiteLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import React, { useEffect, useState } from 'react';

type CoreItem = { id: number; title: string; body?: string | null; image?: string | null };

export default function CoreOfferings() {
    const { props }: any = usePage();
    const [items, setItems] = useState<CoreItem[]>(Array.isArray(props?.coreOfferings) ? (props.coreOfferings as CoreItem[]) : []);

    useEffect(() => {
        let active = true;
        fetch('/api/core-offerings')
            .then((r) => r.json())
            .then((json) => {
                if (!active) return;
                if (Array.isArray(json)) setItems(json as CoreItem[]);
            })
            .catch(() => {});
        return () => {
            active = false;
        };
    }, []);

    return (
        <SiteLayout>
            <Head title="Core Offerings" />

            {/* Header Row */}
            <section className="bg-white">
                <div className="container mx-auto grid grid-cols-1 items-center gap-6 px-4 py-8 sm:grid-cols-2 sm:py-10">
                    <div className="space-y-3">
                        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            <span className="text-gray-700">Core</span>{' '}
                            <span className="text-blue-700">Offerings</span>
                        </h1>
                        <p className="text-gray-700">
                            We offer a comprehensive range of construction and
                            development solutions tailored to meet diverse
                            project needs. From concept to completion, our
                            expertise spans structural works, interior finishes,
                            land development, and specialized engineering
                            services.
                        </p>
                    </div>
                    <div className="flex flex-col items-end justify-end gap-0">
                        <div className="flex items-center ">
                            <img
                                src="/Logo/ptcDL LOGO 14.02.23-2.png"
                                alt="Police Trust Logo"
                                className="h-20 w-auto sm:h-12"
                            />
                            <div className="text-sm leading-tight font-bold text-blue-800 sm:text-xl">
                                POLICE TRUST
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-[10px] leading-tight text-gray-600 sm:text-xs">
                                CONSTRUCTION & DEVELOPMENT LTD
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Clean card grid */}
            <section className="bg-white py-10">
                <div className="container mx-auto px-4">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((c: CoreItem, i: number) => (
                            <Link
                                href={`/core-offerings/${c.id}`}
                                key={i}
                                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
                            >
                                <div className="aspect-[16/9] w-full overflow-hidden">
                                    {c.image ? (
                                    <img
                                        src={c.image}
                                        alt={c.title}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />) : (
                                        <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-500">No Image</div>
                                    )}
                                </div>
                                <div className="p-5">
                                    <h3 className="text-lg font-extrabold text-gray-900">
                                        {c.title}
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-600">
                                        {c.body ?? 'High-quality delivery including planning, design and execution with strict QA and safety.'}
                                    </p>
                                </div>
                            </Link>
                        ))}
                        {items.length === 0 && (
                            <div className="col-span-full text-center text-gray-600">No items available.</div>
                        )}
                    </div>

                    <div className="mt-10 text-center">
                        <Link
                            href="/"
                            className="inline-block rounded-lg bg-gray-900 px-6 py-2 font-semibold text-white transition-colors hover:bg-black"
                        >
                            Back to Home
                        </Link>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}
