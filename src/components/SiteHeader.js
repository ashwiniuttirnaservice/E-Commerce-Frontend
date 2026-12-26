'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Menu, Search, ShoppingCart, User } from 'lucide-react';
import { projectConfig } from '../config/projectConfig';

const NAV_LINKS = [
    { href: '/products', label: 'Products' },
    { href: '/my-orders', label: 'My Orders' },
];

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
                        {projectConfig.logo.text}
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
                            <Search size={16} />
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
                            <ShoppingCart size={18} /> Cart
                        </Link>
                        <Link
                            href="/account"
                            className={`flex items-center gap-1.5 ${isActive('/account') ? 'bg-brand-50 text-brand-700' : ''}`}
                        >
                            <User size={18} /> Account
                        </Link>
                    </nav>

                    <details className="relative ml-auto sm:hidden">
                        <summary className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 [&::-webkit-details-marker]:hidden">
                            <Menu size={20} strokeWidth={2} />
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
                        <Search size={16} />
                    </span>
                </form>
            </header>
        </>
    );
}
