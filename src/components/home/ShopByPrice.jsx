import Link from 'next/link';
import { formatPrice } from '../../lib/format';

// Cycled per tile. Full class strings so Tailwind generates them.
const COLORS = [
    'bg-pastel-teal',
    'bg-pastel-pink',
    'bg-pastel-lilac',
    'bg-pastel-green',
];

/** Pastel "Under ₹X" tiles, finished by a dark "Shop all" tile. */
export default function ShopByPrice({ prices }) {
    if (!prices?.length) return null;

    const tileClass =
        'flex h-32 min-w-[calc(50%-0.5rem)] flex-1 flex-col items-center justify-center rounded-3xl transition hover:-translate-y-1 hover:shadow-lg sm:h-44 sm:min-w-[30%]';

    return (
        <section aria-labelledby="shop-by-price-title">
            <h2 id="shop-by-price-title" className="text-center sm:text-3xl">
                Shop by price
            </h2>
            <div className="mt-6 flex flex-wrap gap-3 sm:gap-4">
                {prices.map((price, i) => (
                    <Link
                        key={price}
                        href={`/products?maxPrice=${price}&sort=price`}
                        className={`wave-bg ${tileClass} ${COLORS[i % COLORS.length]}`}
                    >
                        <span className="text-slate-900">Under</span>
                        <span className="font-display text-2xl font-bold text-brand-700 sm:text-3xl">
                            {formatPrice(price)}
                        </span>
                    </Link>
                ))}
                <Link
                    href="/products"
                    className={`${tileClass} bg-brand-800 text-white`}
                >
                    <span>Shop</span>
                    <span className="font-display text-2xl font-bold uppercase text-sun sm:text-3xl">
                        Everything
                    </span>
                </Link>
            </div>
        </section>
    );
}
