'use client';

import { useCallback, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    ChevronDown,
    ChevronRight,
    Menu,
    Package,
    Search,
    ShoppingCart,
    User,
    X,
} from 'lucide-react';
import { projectConfig } from '../config/projectConfig';
import { homeContent } from '../config/homeContent';
import { api } from '../lib/api';
import { formatPrice } from '../lib/format';
import { STORE_CHANGED } from '../lib/storeEvents';
import AnnouncementBar from './AnnouncementBar';
import Logo from './Logo';

/** Loads the signed-in user and cart size; refreshes on navigation and store events. */
function useSession(pathname) {
    const [user, setUser] = useState(null);
    const [cartCount, setCartCount] = useState(0);

    const refresh = useCallback(async () => {
        try {
            const me = await api.get('/users/me');
            setUser(me);
            const cart = await api.get('/cart');
            setCartCount(
                (cart.items || []).reduce((sum, i) => sum + i.quantity, 0),
            );
        } catch {
            setUser(null);
            setCartCount(0);
        }
    }, []);

    useEffect(() => {
        refresh();
    }, [refresh, pathname]);

    useEffect(() => {
        window.addEventListener(STORE_CHANGED, refresh);
        return () => window.removeEventListener(STORE_CHANGED, refresh);
    }, [refresh]);

    return { user, cartCount };
}

function SearchBar({ onSubmitted }) {
    const router = useRouter();
    const [query, setQuery] = useState('');

    function submit(e) {
        e.preventDefault();
        const search = query.trim();
        router.push(
            search
                ? `/products?${new URLSearchParams({ search })}`
                : '/products',
        );
        onSubmitted();
    }

    return (
        <form
            onSubmit={submit}
            role="search"
            className="mx-auto flex h-12 w-full max-w-2xl overflow-hidden rounded-full border border-slate-300 bg-white pl-2 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100"
        >
            <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for products, brands and more"
                aria-label="Search products"
                className="min-w-0 flex-1 bg-transparent px-4 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none"
            />
            <button type="submit" className="btn m-1">
                Search
            </button>
        </form>
    );
}

/** Desktop menu item that opens a panel of links on hover, click or keyboard. */
function NavMenu({ label, items }) {
    const [open, setOpen] = useState(false);
    if (!items.length) return null;

    return (
        <div
            className="relative"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
            }}
            onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
        >
            <button
                type="button"
                aria-expanded={open}
                // Hover already opened it for a mouse, so only the keyboard
                // (detail 0) toggles; otherwise a click would close it.
                onClick={(e) => setOpen(e.detail === 0 ? !open : true)}
                className="flex cursor-pointer items-center gap-1 whitespace-nowrap py-5 hover:text-brand-600"
            >
                {label}
                <ChevronDown
                    size={15}
                    className={`transition-transform ${open ? 'rotate-180' : ''}`}
                />
            </button>
            {open && (
                <ul className="absolute left-0 top-full max-h-[70vh] min-w-52 overflow-y-auto rounded-b-2xl border border-t-2 border-slate-100 border-t-brand-600 bg-white py-2 shadow-xl">
                    {items.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className="block px-5 py-2.5 hover:bg-brand-50 hover:text-brand-700"
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

function MobileDrawer({ open, onClose, user, categories }) {
    useEffect(() => {
        if (!open) return undefined;
        const onKey = (e) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [open, onClose]);

    const linkClass =
        'flex items-center justify-between px-5 py-3 text-sm text-slate-700 hover:bg-slate-50';

    return (
        <div
            className={`fixed inset-0 z-60 ${open ? '' : 'pointer-events-none'}`}
            aria-hidden={!open}
        >
            <div
                onClick={onClose}
                className={`absolute inset-0 bg-slate-950/50 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
            />
            <aside
                role="dialog"
                aria-modal="true"
                aria-label="Menu"
                className={`absolute inset-y-0 left-0 flex w-80 max-w-[85vw] flex-col bg-white transition-transform duration-300 ${open ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}`}
            >
                <div className="flex items-center justify-between bg-header px-5 py-4 text-white">
                    <Link
                        href="/account"
                        className="flex items-center gap-2 font-semibold"
                    >
                        <User size={22} />
                        {user
                            ? `Hello, ${user.name.split(' ')[0]}`
                            : 'Hello, sign in'}
                    </Link>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close menu"
                        className="rounded-md p-1 hover:bg-white/10"
                    >
                        <X size={22} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto pb-6">
                    <p className="px-5 pb-1 pt-5 text-xs font-bold uppercase tracking-wider text-slate-400">
                        Shop by category
                    </p>
                    <Link href="/products" className={linkClass}>
                        All products <ChevronRight size={16} />
                    </Link>
                    {categories.map((c) => (
                        <Link
                            key={c._id}
                            href={`/products?category=${c._id}`}
                            className={linkClass}
                        >
                            {c.name} <ChevronRight size={16} />
                        </Link>
                    ))}

                    <p className="mt-2 border-t border-slate-100 px-5 pb-1 pt-5 text-xs font-bold uppercase tracking-wider text-slate-400">
                        Your account
                    </p>
                    <Link href="/account" className={linkClass}>
                        Account
                    </Link>
                    <Link href="/my-orders" className={linkClass}>
                        My orders
                    </Link>
                    <Link href="/cart" className={linkClass}>
                        Cart
                    </Link>

                    <p className="mt-2 border-t border-slate-100 px-5 pb-1 pt-5 text-xs font-bold uppercase tracking-wider text-slate-400">
                        Help
                    </p>
                    <Link href="/contact" className={linkClass}>
                        Contact us
                    </Link>
                    <Link href="/about" className={linkClass}>
                        About us
                    </Link>
                </div>
            </aside>
        </div>
    );
}

export default function SiteHeader({ categories = [], brands = [] }) {
    const pathname = usePathname();
    const { user, cartCount } = useSession(pathname);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const closeDrawer = useCallback(() => setDrawerOpen(false), []);

    useEffect(() => {
        setDrawerOpen(false);
        setSearchOpen(false);
    }, [pathname]);

    const linkClass = 'whitespace-nowrap py-5 hover:text-brand-600';
    const iconClass =
        'relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-slate-900 transition hover:bg-brand-50 hover:text-brand-700';

    return (
        <>
            <header className="sticky top-0 z-50 bg-white shadow-xs">
                <AnnouncementBar messages={homeContent.announcements} />

                <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-3 sm:px-5 xl:gap-8">
                    <button
                        type="button"
                        onClick={() => setDrawerOpen(true)}
                        aria-label="Open menu"
                        className={`${iconClass} xl:hidden`}
                    >
                        <Menu size={22} />
                    </button>

                    <Link
                        href="/"
                        aria-label={`${projectConfig.name} home`}
                        className="shrink-0"
                    >
                        <Logo />
                    </Link>

                    <nav
                        aria-label="Main"
                        className="hidden items-center gap-6 text-sm text-slate-800 xl:flex"
                    >
                        <NavMenu
                            label="Shop by category"
                            items={[
                                { label: 'All products', href: '/products' },
                                ...categories.map((c) => ({
                                    label: c.name,
                                    href: `/products?category=${c._id}`,
                                })),
                            ]}
                        />
                        <NavMenu
                            label="Shop by brand"
                            items={brands.map((name) => ({
                                label: name,
                                href: `/products?brand=${encodeURIComponent(name)}`,
                            }))}
                        />
                        <NavMenu
                            label="Shop by price"
                            items={homeContent.priceTiles.map((price) => ({
                                label: `Under ${formatPrice(price)}`,
                                href: `/products?maxPrice=${price}&sort=price`,
                            }))}
                        />
                        <Link href="/#deals" className={linkClass}>
                            Deals
                        </Link>
                        <Link href="/about" className={linkClass}>
                            About us
                        </Link>
                        <Link href="/contact" className={linkClass}>
                            Contact us
                        </Link>
                    </nav>

                    <div className="ml-auto flex items-center sm:gap-1">
                        <button
                            type="button"
                            onClick={() => setSearchOpen(!searchOpen)}
                            aria-label={
                                searchOpen ? 'Close search' : 'Open search'
                            }
                            aria-expanded={searchOpen}
                            className={iconClass}
                        >
                            {searchOpen ? (
                                <X size={21} strokeWidth={1.8} />
                            ) : (
                                <Search size={21} strokeWidth={1.8} />
                            )}
                        </button>
                        <Link
                            href="/my-orders"
                            aria-label="My orders"
                            className={`${iconClass} max-sm:hidden`}
                        >
                            <Package size={21} strokeWidth={1.8} />
                        </Link>
                        <Link
                            href="/cart"
                            aria-label={`Cart, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
                            className={iconClass}
                        >
                            <ShoppingCart size={21} strokeWidth={1.8} />
                            {cartCount > 0 && (
                                <span className="absolute right-0 top-0 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-bold leading-none text-white">
                                    {cartCount > 99 ? '99+' : cartCount}
                                </span>
                            )}
                        </Link>
                        <Link
                            href="/account"
                            aria-label={
                                user ? `Account, ${user.name}` : 'Sign in'
                            }
                            className={iconClass}
                        >
                            <User size={21} strokeWidth={1.8} />
                        </Link>
                    </div>
                </div>

                {searchOpen && (
                    <div className="absolute inset-x-0 top-full border-t border-slate-100 bg-white p-4 shadow-lg">
                        <SearchBar onSubmitted={() => setSearchOpen(false)} />
                    </div>
                )}
            </header>

            <MobileDrawer
                open={drawerOpen}
                onClose={closeDrawer}
                user={user}
                categories={categories}
            />
        </>
    );
}
