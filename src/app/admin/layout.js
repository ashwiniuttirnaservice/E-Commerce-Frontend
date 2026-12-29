'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    ChevronDown,
    ClipboardList,
    LayoutDashboard,
    LayoutTemplate,
    LogOut,
    Mail,
    Menu,
    MessageSquareText,
    Percent,
    ShoppingBag,
    Store,
    Tag,
    Users,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Logo from '../../components/Logo';
import { api } from '../../lib/api';

const links = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/categories', label: 'Categories', icon: Tag },
    { href: '/admin/products', label: 'Products', icon: ShoppingBag },
    { href: '/admin/orders', label: 'Orders', icon: ClipboardList },
    { href: '/admin/customers', label: 'Customers', icon: Users },
    { href: '/admin/coupons', label: 'Coupons & offers', icon: Percent },
    { href: '/admin/reviews', label: 'Reviews', icon: MessageSquareText },
    {
        href: '/admin/contact-messages',
        label: 'Contact messages',
        icon: Mail,
    },
    {
        label: 'Home page content',
        icon: LayoutTemplate,
        children: [
            {
                href: '/admin/site-content/announcements',
                label: 'Announcement bar',
            },
            {
                href: '/admin/site-content/highlights',
                label: 'Service highlights',
            },
            {
                href: '/admin/site-content/hero-slides',
                label: 'Hero banner slides',
            },
            {
                href: '/admin/site-content/product-info',
                label: 'Product page info',
            },
            {
                href: '/admin/site-content/price-tiles',
                label: 'Shop by price',
            },
        ],
    },
];

const flatLinks = links.flatMap((l) => l.children || [l]);

export default function AdminLayout({ children }) {
    const pathname = usePathname();
    const router = useRouter();
    const [checked, setChecked] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [user, setUser] = useState(null);
    const [openGroups, setOpenGroups] = useState({});

    useEffect(() => {
        if (pathname === '/admin/login') {
            setChecked(true);
            return;
        }
        api.get('/users/me')
            .then((u) => {
                if (!['admin', 'staff'].includes(u.role)) {
                    router.replace('/admin/login');
                } else {
                    setUser(u);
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

    const currentLink = flatLinks.find((l) => pathname.startsWith(l.href));
    const initial = (user?.name || user?.email || '?').charAt(0).toUpperCase();

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3 md:hidden">
                <span className="text-sm font-bold uppercase tracking-widest text-slate-400">
                    {currentLink?.label || 'Admin Panel'}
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
                    className={`admin-sidebar no-scrollbar fixed inset-y-0 left-0 z-40 flex transform flex-col overflow-y-auto transition-transform duration-200 md:sticky md:top-0 md:h-screen md:translate-x-0 ${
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
                        {links.map((l) => {
                            const Icon = l.icon;
                            if (l.children) {
                                const isActiveGroup = l.children.some((c) =>
                                    pathname.startsWith(c.href),
                                );
                                const isOpen =
                                    l.label in openGroups
                                        ? openGroups[l.label]
                                        : isActiveGroup;
                                return (
                                    <div key={l.label} className="mt-2">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setOpenGroups((g) => ({
                                                    ...g,
                                                    [l.label]: !isOpen,
                                                }))
                                            }
                                            className="flex w-full cursor-pointer items-center gap-3 px-4 py-2 text-xs font-bold uppercase tracking-wide text-slate-400"
                                        >
                                            <Icon
                                                size={16}
                                                className="shrink-0"
                                            />
                                            <span className="flex-1 truncate text-left">
                                                {l.label}
                                            </span>
                                            <ChevronDown
                                                size={14}
                                                className={`shrink-0 transition-transform ${isOpen ? '' : '-rotate-90'}`}
                                            />
                                        </button>
                                        {isOpen && (
                                            <div className="flex flex-col gap-0.5">
                                                {l.children.map((c) => (
                                                    <Link
                                                        key={c.href}
                                                        href={c.href}
                                                        className={
                                                            pathname === c.href
                                                                ? 'active pl-8!'
                                                                : 'pl-8!'
                                                        }
                                                    >
                                                        <span className="truncate">
                                                            {c.label}
                                                        </span>
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                );
                            }
                            return (
                                <Link
                                    key={l.href}
                                    href={l.href}
                                    className={
                                        pathname.startsWith(l.href)
                                            ? 'active'
                                            : ''
                                    }
                                >
                                    <Icon size={18} className="shrink-0" />
                                    <span className="truncate">{l.label}</span>
                                </Link>
                            );
                        })}
                    </nav>
                    <div className="mt-auto flex flex-col gap-3 border-t border-slate-200 px-3 pt-4">
                        {user && (
                            <Link
                                href="/admin/profile"
                                className={`flex items-center gap-3 rounded-lg px-4 py-2 transition hover:bg-slate-100 ${
                                    pathname === '/admin/profile'
                                        ? 'bg-brand-50'
                                        : ''
                                }`}
                            >
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                                    {initial}
                                </div>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-slate-800">
                                        {user.name || user.email}
                                    </p>
                                    <p className="truncate text-xs capitalize text-slate-400">
                                        {user.role}
                                    </p>
                                </div>
                            </Link>
                        )}
                        <Link
                            href="/"
                            className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
                        >
                            <Store size={18} /> View store
                        </Link>
                        <button
                            type="button"
                            onClick={signOut}
                            className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-rose-50 hover:text-rose-700"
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
