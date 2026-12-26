'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '../../lib/api';

const links = [
    { href: '/admin/dashboard', label: 'Dashboard' },
    { href: '/admin/categories', label: 'Categories' },
    { href: '/admin/products', label: 'Products' },
    { href: '/admin/orders', label: 'Orders' },
    { href: '/admin/customers', label: 'Customers' },
    { href: '/admin/coupons', label: 'Coupons & offers' },
    { href: '/admin/reviews', label: 'Reviews' },
];

export default function AdminLayout({ children }) {
    const pathname = usePathname();
    const router = useRouter();
    const [checked, setChecked] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        if (pathname === '/admin/login') {
            setChecked(true);
            return;
        }
        api.get('/users/me')
            .then((user) => {
                if (!['admin', 'staff'].includes(user.role)) {
                    router.replace('/admin/login');
                } else {
                    setChecked(true);
                }
            })
            .catch(() => router.replace('/admin/login'));
    }, [pathname, router]);

    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    if (pathname === '/admin/login') return children;
    if (!checked) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-500">
                Checking access...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3 md:hidden">
                <span className="text-sm font-bold uppercase tracking-widest text-slate-400">
                    Admin Panel
                </span>
                <button
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-label="Toggle menu"
                >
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
                </button>
            </div>

            {menuOpen && (
                <div
                    className="fixed inset-0 z-30 bg-black/30 md:hidden"
                    onClick={() => setMenuOpen(false)}
                />
            )}

            <div className="admin-layout">
                <aside
                    className={`admin-sidebar fixed inset-y-0 left-0 z-40 transform transition-transform duration-200 md:static md:translate-x-0 ${
                        menuOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
                >
                    <h3 className="mb-4 hidden px-6 text-xs font-bold uppercase tracking-widest text-slate-400 md:block">
                        Admin Panel
                    </h3>
                    <nav>
                        {links.map((l) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                className={
                                    pathname.startsWith(l.href) ? 'active' : ''
                                }
                            >
                                {l.label}
                            </Link>
                        ))}
                    </nav>
                </aside>

                <div className="admin-main">{children}</div>
            </div>
        </div>
    );
}
