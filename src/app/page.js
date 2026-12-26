import Link from 'next/link';
import {
    ArrowRight,
    Headset,
    Play,
    RotateCcw,
    ShieldCheck,
    Sparkles,
    Truck,
} from 'lucide-react';

const BACKEND = process.env.BACKEND_URL || 'http://localhost:4000';

async function getFeaturedProducts() {
    try {
        const res = await fetch(`${BACKEND}/api/products?limit=8`, {
            cache: 'no-store',
        });
        if (!res.ok) return [];
        const data = await res.json();
        return data.items || [];
    } catch {
        return [];
    }
}

async function getCategories() {
    try {
        const res = await fetch(`${BACKEND}/api/categories`, {
            cache: 'no-store',
        });
        if (!res.ok) return [];
        return await res.json();
    } catch {
        return [];
    }
}

const TRUST_BADGES = [
    {
        title: 'Free delivery',
        desc: 'On all orders, no minimum',
        icon: Truck,
    },
    {
        title: 'Easy returns',
        desc: '7-day hassle-free returns',
        icon: RotateCcw,
    },
    {
        title: 'Secure payments',
        desc: 'Your data is always protected',
        icon: ShieldCheck,
    },
    {
        title: '24/7 support',
        desc: "We're here whenever you need",
        icon: Headset,
    },
];

export default async function HomePage() {
    const [products, categories] = await Promise.all([
        getFeaturedProducts(),
        getCategories(),
    ]);

    return (
        <div>
            <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-brand-700 via-brand-600 to-indigo-500 px-8 py-16 text-center text-white sm:py-24">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent_60%)]" />
                <div className="relative">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-300 backdrop-blur">
                        <Sparkles size={13} />
                        New season, new arrivals
                    </span>
                    <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                        Shop everything you need
                    </h1>
                    <p className="mx-auto mt-4 max-w-xl text-brand-50/90">
                        Quality products, fast delivery, and easy returns — all
                        in one place.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            href="/products"
                            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-700 shadow-lg transition hover:bg-brand-50"
                        >
                            Browse products <ArrowRight size={16} />
                        </Link>
                        <Link
                            href="/about"
                            className="inline-flex items-center gap-2 rounded-lg border border-accent-400/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-500/15"
                        >
                            <Play size={14} className="fill-current" />
                            Learn more
                        </Link>
                    </div>
                </div>
            </section>

            <section className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {TRUST_BADGES.map((b, i) => (
                    <div
                        key={b.title}
                        className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm"
                    >
                        <span
                            className={`flex h-11 w-11 items-center justify-center rounded-full ${
                                i % 2 === 0
                                    ? 'bg-brand-50 text-brand-600'
                                    : 'bg-accent-50 text-accent-600'
                            }`}
                        >
                            <b.icon size={22} strokeWidth={1.8} />
                        </span>
                        <p className="text-sm font-semibold text-slate-900">
                            {b.title}
                        </p>
                        <p className="text-xs text-slate-500">{b.desc}</p>
                    </div>
                ))}
            </section>

            {categories.length > 0 && (
                <section className="mt-16">
                    <h2>Shop by category</h2>
                    <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                        {categories.map((c, i) => (
                            <Link
                                key={c._id}
                                href={`/products?category=${c._id}`}
                                className="group flex flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <span
                                    className={`flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br text-lg font-bold text-white ${
                                        i % 3 === 0
                                            ? 'from-accent-500 to-accent-700'
                                            : 'from-brand-500 to-brand-700'
                                    }`}
                                >
                                    {c.name.charAt(0).toUpperCase()}
                                </span>
                                <span className="text-sm font-semibold text-slate-800 group-hover:text-brand-600">
                                    {c.name}
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            <section className="mt-16">
                <div className="flex items-end justify-between">
                    <h2>Featured products</h2>
                    <Link
                        href="/products"
                        className="flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
                    >
                        View all <ArrowRight size={14} />
                    </Link>
                </div>

                {products.length === 0 ? (
                    <p className="mt-6 rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                        No products yet — add some from the admin panel.
                    </p>
                ) : (
                    <div className="product-grid">
                        {products.map((p) => (
                            <Link
                                key={p._id}
                                href={`/products/${p.slug}`}
                                className="product-card group"
                            >
                                <img src={p.images?.[0] || ''} alt={p.name} />
                                <h3>{p.name}</h3>
                                <div className="price">
                                    {p.salePrice ? (
                                        <>
                                            <span className="sale">
                                                ₹{p.salePrice}
                                            </span>
                                            <span className="original">
                                                ₹{p.price}
                                            </span>
                                        </>
                                    ) : (
                                        <span>₹{p.price}</span>
                                    )}
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </section>

            <section className="mt-20 overflow-hidden rounded-3xl bg-slate-900 px-8 py-14 text-center text-white">
                <h2 className="text-white">Stay in the loop</h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">
                    Get early access to new arrivals, offers and restocks —
                    straight to your inbox.
                </p>
                <form className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
                    <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="flex-1 rounded-lg border-0 px-4 py-2.5 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                    />
                    <button type="submit" className="btn accent">
                        Subscribe
                    </button>
                </form>
            </section>
        </div>
    );
}
