'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogOut, Menu, Store } from 'lucide-react';
import toast from 'react-hot-toast';
import Logo from '../../components/Logo';
import { api } from '../../lib/api';

const links = [
    { href: '/admin/dashboard', label: 'Dashboard' },
    { href: '/admin/categories', label: 'Categories' },
    { href: '/admin/products', label: 'Products' },
    { href: '/admin/orders', label: 'Orders' },
    { href: '/admin/customers', label: 'Customers' },
    { href: '/admin/coupons', label: 'Coupons & offers' },
    { href: '/admin/reviews', label: 'Reviews' },
    { href: '/admin/contact-messages', label: 'Contact messages' },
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

    async function signOut() {
        try {
            await api.post('/auth/logout', {});
            router.replace('/admin/login');
        } catch (err) {
            toast.error(err.message);
        }
    }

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
                    <Menu size={20} strokeWidth={2} />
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
                    className={`admin-sidebar fixed inset-y-0 left-0 z-40 flex transform flex-col overflow-y-auto transition-transform duration-200 md:sticky md:top-0 md:h-screen md:translate-x-0 ${
                        menuOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
                >
                    <div className="mb-6 px-6">
                        <Logo />
                        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-400">
                            Admin Panel
                        </p>
                    </div>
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
                    <div className="mt-auto border-t border-slate-200 px-3 pt-4 text-sm font-medium text-slate-600">
                        <Link
                            href="/"
                            className="flex items-center gap-3 rounded-lg px-4 py-2.5 transition hover:bg-slate-100"
                        >
                            <Store size={18} /> View store
                        </Link>
                        <button
                            type="button"
                            onClick={signOut}
                            className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 transition hover:bg-slate-100"
                        >
                            <LogOut size={18} /> Sign out
                        </button>
                    </div>
                </aside>

                <div className="admin-main">{children}</div>
            </div>
        </div>
    );
}
