import Link from 'next/link';

/**
 * Full-width promo banner for a leading category. The headline is computed
 * from real data: "Up to N% off" when the category has discounts,
 * otherwise "Starting at ₹X".
 */
export default function CategoryPromoBanners({ banners }) {
    return banners.map((b) => (
        <section
            key={b.category._id}
            aria-label={`${b.category.name} offer`}
            className="bg-linear-to-r from-pastel-sky via-white to-pastel-sky"
        >
            <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-10 sm:grid-cols-2 sm:px-5 sm:py-14">
                <div className="flex items-end justify-center gap-4">
                    {b.images.map((src, i) => (
                        <img
                            key={src}
                            src={src}
                            alt=""
                            loading="lazy"
                            className={`rounded-3xl border-4 border-white object-cover shadow-xl ${
                                i === 0
                                    ? 'h-44 w-40 sm:h-64 sm:w-56'
                                    : 'h-36 w-32 sm:h-52 sm:w-44'
                            }`}
                        />
                    ))}
                </div>
                <div className="text-center">
                    <p className="font-display text-xl font-semibold text-slate-900 sm:text-2xl">
                        {b.category.name}
                    </p>
                    <h2 className="mt-1 font-sans text-4xl font-bold uppercase text-brand-600 sm:text-5xl">
                        {b.headline}
                    </h2>
                    {b.category.description && (
                        <p className="mt-2 text-slate-700">
                            {b.category.description}
                        </p>
                    )}
                    <Link
                        href={`/products?category=${b.category._id}`}
                        className="btn mt-5 px-8 text-base"
                    >
                        Shop now
                    </Link>
                </div>
            </div>
        </section>
    ));
}
