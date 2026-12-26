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
import ProductCard from '../components/ProductCard';
import TrustBadges from '../components/home/TrustBadges';
import CategoryGrid from '../components/home/CategoryGrid';
import Newsletter from '../components/home/Newsletter';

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

            <TrustBadges badges={TRUST_BADGES} />

            <CategoryGrid categories={categories} />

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
                            <ProductCard key={p._id} product={p} />
                        ))}
                    </div>
                )}
            </section>

            <Newsletter />
        </div>
    );
}
