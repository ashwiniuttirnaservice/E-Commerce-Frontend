import Link from 'next/link';

/** "Our brands": crimson name tiles, centred so a short last row looks tidy. */
export default function BrandSpotlight({ brands }) {
    if (brands.length < 2) return null;

    return (
        <section aria-labelledby="brands-title" className="text-center">
            <h2 id="brands-title" className="sm:text-3xl">
                Our brands
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-3 sm:gap-4">
                {brands.map((b) => (
                    <Link
                        key={b.name}
                        href={`/products?brand=${encodeURIComponent(b.name)}`}
                        className="flex h-20 w-[calc(50%-0.375rem)] items-center justify-center rounded-2xl bg-brand-600 px-3 font-display text-xl font-bold text-white transition hover:-translate-y-1 hover:bg-brand-700 hover:shadow-lg sm:w-56 sm:text-2xl"
                    >
                        <span className="truncate">{b.name}</span>
                    </Link>
                ))}
            </div>
            <Link href="/products" className="btn-outline mt-7">
                View all products
            </Link>
        </section>
    );
}
