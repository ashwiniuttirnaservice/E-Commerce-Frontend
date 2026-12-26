'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';

const NAV_LINKS = [
    { href: '/products', label: 'Products' },
    { href: '/my-orders', label: 'My Orders' },
];

function CartIcon() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
    );
}

function AccountIcon() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
        </svg>
    );
}

function SearchIcon() {
    return (
        <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
        </svg>
    );
}

export default function SiteHeader() {
    const pathname = usePathname();
    const router = useRouter();
    const [search, setSearch] = useState('');

    function isActive(href) {
        return pathname === href || pathname.startsWith(`${href}/`);
    }

    function submitSearch(e) {
        e.preventDefault();
        const q = search.trim();
        router.push(
            q ? `/products?search=${encodeURIComponent(q)}` : '/products',
        );
    }

    return (
        <>
            <header className="site-header">
                <div className="container flex items-center gap-4">
                    <Link href="/" className="logo shrink-0">
                        Standard Store
                    </Link>

                    <form
                        onSubmit={submitSearch}
                        className="relative hidden flex-1 max-w-md md:block"
                    >
                        <input
                            className="input w-full pl-9"
                            placeholder="Search products…"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                            <SearchIcon />
                        </span>
                    </form>

                    <nav className="nav-links ml-auto hidden sm:flex">
                        {NAV_LINKS.map((l) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                className={
                                    isActive(l.href)
                                        ? 'bg-brand-50 text-brand-700'
                                        : ''
                                }
                            >
                                {l.label}
                            </Link>
                        ))}
                        <Link
                            href="/cart"
                            className={`flex items-center gap-1.5 ${isActive('/cart') ? 'bg-brand-50 text-brand-700' : ''}`}
                        >
                            <CartIcon /> Cart
                        </Link>
                        <Link
                            href="/account"
                            className={`flex items-center gap-1.5 ${isActive('/account') ? 'bg-brand-50 text-brand-700' : ''}`}
                        >
                            <AccountIcon /> Account
                        </Link>
                    </nav>

                    <details className="relative ml-auto sm:hidden">
                        <summary className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 [&::-webkit-details-marker]:hidden">
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            >
                                <path d="M3 5h14M3 10h14M3 15h14" />
                            </svg>
                        </summary>
                        <nav className="absolute right-0 top-11 z-50 flex w-48 flex-col gap-1 rounded-xl border border-slate-200 bg-white p-2 text-sm font-medium text-slate-600 shadow-lg">
                            <Link
                                href="/products"
                                className="rounded-lg px-3 py-2 hover:bg-slate-100"
                            >
                                Products
                            </Link>
                            <Link
                                href="/cart"
                                className="rounded-lg px-3 py-2 hover:bg-slate-100"
                            >
                                Cart
                            </Link>
                            <Link
                                href="/my-orders"
                                className="rounded-lg px-3 py-2 hover:bg-slate-100"
                            >
                                My Orders
                            </Link>
                            <Link
                                href="/account"
                                className="rounded-lg px-3 py-2 hover:bg-slate-100"
                            >
                                Account
                            </Link>
                        </nav>
                    </details>
                </div>

                <form
                    onSubmit={submitSearch}
                    className="container relative mt-3 block md:hidden"
                >
                    <input
                        className="input w-full pl-9"
                        placeholder="Search products…"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <span className="pointer-events-none absolute left-8 top-1/2 -translate-y-1/2 text-slate-400">
                        <SearchIcon />
                    </span>
                </form>
            </header>
        </>
    );
}
