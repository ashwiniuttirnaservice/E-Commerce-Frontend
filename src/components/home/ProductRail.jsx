import Link from 'next/link';
import ProductScroller from './ProductScroller';

/** Centred heading above a swipeable row of products. */
export default function ProductRail({ id, title, products, viewAllHref }) {
    if (!products?.length) return null;

    return (
        <section id={id} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`} className="mb-5 text-center sm:text-3xl">
                {title}
            </h2>
            <ProductScroller products={products} label={title} />
            {viewAllHref && (
                <div className="mt-6 text-center">
                    <Link
                        href={viewAllHref}
                        aria-label={`View all: ${title}`}
                        className="btn-outline"
                    >
                        View all
                    </Link>
                </div>
            )}
        </section>
    );
}
