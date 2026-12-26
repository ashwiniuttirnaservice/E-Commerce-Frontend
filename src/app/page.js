import Link from 'next/link';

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
        icon: (
            <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7zM6 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z" />
        ),
    },
    {
        title: 'Easy returns',
        desc: '7-day hassle-free returns',
        icon: (
            <path d="M4 4v6h6M20 20v-6h-6M4 10a8 8 0 0114-5M20 14a8 8 0 01-14 5" />
        ),
    },
    {
        title: 'Secure payments',
        desc: 'Your data is always protected',
        icon: <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z" />,
    },
    {
        title: '24/7 support',
        desc: "We're here whenever you need",
        icon: <path d="M12 2a10 10 0 100 20 10 10 0 000-20zM12 7v5l3 3" />,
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
                    <p className="text-sm font-semibold uppercase tracking-widest text-brand-100">
                        New season, new arrivals
                    </p>
                    <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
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
                            Browse products →
                        </Link>
                        <Link
                            href="/about"
                            className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                        >
                            Learn more
                        </Link>
                    </div>
                </div>
            </section>

            <section className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {TRUST_BADGES.map((b) => (
                    <div
                        key={b.title}
                        className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm"
                    >
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                            <svg
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                {b.icon}
                            </svg>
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
                        {categories.map((c) => (
                            <Link
                                key={c._id}
                                href={`/products?category=${c._id}`}
                                className="group flex flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-brand-500 to-brand-700 text-lg font-bold text-white">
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
                        className="text-sm font-semibold text-brand-600 hover:text-brand-700"
                    >
                        View all →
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
                    <button type="submit" className="btn">
                        Subscribe
                    </button>
                </form>
            </section>
        </div>
    );
}
