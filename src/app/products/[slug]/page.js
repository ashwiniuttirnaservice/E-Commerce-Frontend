import { cache } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import ProductGallery from '../../../components/product/ProductGallery';
import ProductBuyBox from '../../../components/product/ProductBuyBox';
import ProductDetails from '../../../components/product/ProductDetails';
import ProductReviews from '../../../components/product/ProductReviews';
import ProductRail from '../../../components/home/ProductRail';
import { projectConfig } from '../../../config/projectConfig';

const BACKEND = process.env.BACKEND_URL || 'http://localhost:4000';
const RELATED_SIZE = 12;

/** Fetched fresh on every request because price and stock must be current. */
const getProduct = cache(async (slug) => {
    const res = await fetch(
        `${BACKEND}/api/products/${encodeURIComponent(slug)}`,
        { cache: 'no-store' },
    );
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`Could not load product (${res.status})`);
    return res.json();
});

/** For secondary sections: the page still works when one of these fails. */
async function fetchOptional(path, fallback, options) {
    try {
        const res = await fetch(`${BACKEND}/api${path}`, options);
        return res.ok ? await res.json() : fallback;
    } catch {
        return fallback;
    }
}

/** Dynamic params arrive URL-encoded; malformed ones cannot match a product. */
function decodeSlug(slug) {
    try {
        return decodeURIComponent(slug);
    } catch {
        notFound();
    }
}

export async function generateMetadata({ params }) {
    const product = await getProduct(decodeSlug((await params).slug));
    if (!product) return { title: `Product not found | ${projectConfig.name}` };
    return {
        title: `${product.name} | ${projectConfig.name}`,
        description: product.description,
        openGraph: {
            title: product.name,
            description: product.description,
            images: product.images?.slice(0, 1),
        },
    };
}

export default async function ProductDetailPage({ params }) {
    const product = await getProduct(decodeSlug((await params).slug));
    if (!product) notFound();

    const [categories, categoryPage, recentPage, reviews, siteContent] =
        await Promise.all([
            fetchOptional('/categories', [], { next: { revalidate: 300 } }),
            fetchOptional(
                // One extra, because the current product may be in the results.
                `/products?category=${product.categoryId}&limit=${RELATED_SIZE + 1}`,
                { items: [] },
                { next: { revalidate: 60 } },
            ),
            fetchOptional(
                `/products?limit=${RELATED_SIZE + 1}`,
                { items: [] },
                { next: { revalidate: 60 } },
            ),
            fetchOptional(`/products/${product._id}/reviews`, [], {
                cache: 'no-store',
            }),
            fetchOptional(
                '/site-content',
                { highlights: [], productInfo: [] },
                { next: { revalidate: 300 } },
            ),
        ]);

    const category = categories.find((c) => c._id === product.categoryId);
    // Same category first, topped up with the newest products so that small
    // categories still get a full row. The Map removes duplicates.
    const relatedById = new Map(
        [...categoryPage.items, ...recentPage.items].map((p) => [p._id, p]),
    );
    relatedById.delete(product._id);
    const related = [...relatedById.values()].slice(0, RELATED_SIZE);

    return (
        // Full-width white page, matching the home page.
        <div className="full-bleed -mb-16 -mt-8 bg-white">
            <div className="mx-auto max-w-7xl px-4 pb-12 pt-4 sm:px-5 sm:pt-6">
                <nav aria-label="Breadcrumb">
                    <ol className="flex items-center gap-1.5 text-sm text-slate-500">
                        <li className="shrink-0">
                            <Link href="/" className="hover:text-brand-700">
                                Home
                            </Link>
                        </li>
                        <ChevronRight
                            size={14}
                            aria-hidden="true"
                            className="shrink-0"
                        />
                        <li className="shrink-0">
                            <Link
                                href={
                                    category
                                        ? `/products?category=${category._id}`
                                        : '/products'
                                }
                                className="hover:text-brand-700"
                            >
                                {category?.name || 'Products'}
                            </Link>
                        </li>
                        <ChevronRight
                            size={14}
                            aria-hidden="true"
                            className="shrink-0"
                        />
                        <li
                            aria-current="page"
                            className="truncate text-slate-900"
                        >
                            {product.name}
                        </li>
                    </ol>
                </nav>

                <div className="mt-4 grid grid-cols-1 items-start gap-6 md:grid-cols-2 md:gap-8 lg:gap-14">
                    <ProductGallery
                        key={`gallery-${product._id}`}
                        images={product.images}
                        name={product.name}
                    />
                    <div className="min-w-0">
                        <ProductBuyBox
                            key={`buy-${product._id}`}
                            product={product}
                            reviews={reviews}
                            highlights={siteContent.highlights}
                        />
                        <ProductDetails
                            product={product}
                            category={category}
                            productInfo={siteContent.productInfo}
                        />
                    </div>
                </div>

                <div className="mt-12 flex flex-col gap-12">
                    <ProductReviews
                        key={`reviews-${product._id}`}
                        productId={product._id}
                        reviews={reviews}
                    />
                    <ProductRail
                        id="related"
                        title="You may also like"
                        products={related}
                        viewAllHref="/products"
                    />
                </div>
            </div>
        </div>
    );
}
