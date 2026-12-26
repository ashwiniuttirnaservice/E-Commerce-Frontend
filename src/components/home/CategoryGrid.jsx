import Link from 'next/link';

export default function CategoryGrid({ categories }) {
    if (categories.length === 0) return null;

    return (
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
    );
}
