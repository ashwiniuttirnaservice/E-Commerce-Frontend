import Link from 'next/link';
import { PackageSearch } from 'lucide-react';
import { projectConfig } from '../config/projectConfig';
import { discountPercent, effectivePrice, formatPrice } from '../lib/format';
import HeroCarousel from '../components/home/HeroCarousel';
import TrustBadges from '../components/home/TrustBadges';
import CategoryShowcase from '../components/home/CategoryShowcase';
import CategoryPromoBanners from '../components/home/CategoryPromoBanners';
import ShopByPrice from '../components/home/ShopByPrice';
import BrandSpotlight from '../components/home/BrandSpotlight';
import DealsBand from '../components/home/DealsBand';
import ProductTabs from '../components/home/ProductTabs';

const BACKEND = process.env.BACKEND_URL || 'http://localhost:4000';

// Rebuild the page at most once a minute instead of on every request.
export const revalidate = 60;

const RAIL_SIZE = 12;

/** Used only if the site-content API is unreachable. */
const FALLBACK_SITE_CONTENT = {
    heroSlides: [],
    highlights: [],
    priceTiles: [499, 999, 1999, 4999],
    budgetRail: { maxPrice: 999 },
};

async function fetchJson(path, fallback) {
    try {
        const res = await fetch(`${BACKEND}/api${path}`, {
            next: { revalidate },
        });
        if (!res.ok) return fallback;
        return await res.json();
    } catch {
        return fallback;
    }
}

const firstImages = (products, n) =>
    products
        .map((p) => p.images?.[0])
        .filter(Boolean)
        .slice(0, n);

const lowestPrice = (products) =>
    formatPrice(Math.min(...products.map(effectivePrice)));

/**
 * Splits one pool of newest products into the home page sections.
 * The products API caps `limit` at 100, so with a larger catalog the
 * sections draw from the 100 most recent products.
 */
function buildSections(products, categories, maxPrice) {
    const inStock = products.filter((p) => p.stock > 0);

    const deals = inStock
        .filter((p) => discountPercent(p) > 0)
        .sort((a, b) => discountPercent(b) - discountPercent(a))
        .slice(0, RAIL_SIZE);

    const newArrivals = products.slice(0, RAIL_SIZE);

    const budget = inStock
        .filter((p) => effectivePrice(p) <= maxPrice)
        .sort((a, b) => effectivePrice(a) - effectivePrice(b))
        .slice(0, RAIL_SIZE);

    const byCategory = categories
        .map((category) => ({
            category,
            products: products.filter(
                (p) => String(p.categoryId) === String(category._id),
            ),
        }))
        .filter((group) => group.products.length > 0);

    // All categories with products, plus "Deals" — the row scrolls horizontally.
    const showcase = byCategory
        .map(({ category, products: items }) => ({
            title: category.name,
            href: `/products?category=${category._id}`,
            image: category.image || firstImages(items, 1)[0],
        }));
    if (deals.length) {
        showcase.push({
            title: 'Deals',
            href: '/#deals',
            image: firstImages(deals, 1)[0],
        });
    }

    const tabs = [
        { id: 'new', label: 'New arrivals', products: newArrivals },
        ...byCategory.map(({ category, products: items }) => ({
            id: category._id,
            label: category.name,
            products: items.slice(0, RAIL_SIZE),
        })),
        {
            id: 'budget',
            label: `Under ${formatPrice(maxPrice)}`,
            products: budget,
        },
    ].filter((tab) => tab.products.length > 0);

    // Promo banner for the category with the deepest discount.
    const banners = byCategory
        .map(({ category, products: items }) => {
            const maxOff = Math.max(0, ...items.map(discountPercent));
            return {
                category,
                maxOff,
                headline:
                    maxOff > 0
                        ? `Up to ${maxOff}% off`
                        : `Starting at ${lowestPrice(items)}`,
                images: firstImages(items, 2),
            };
        })
        .sort((a, b) => b.maxOff - a.maxOff)
        .slice(0, 1);

    // Brands with the most products first.
    const brandCounts = new Map();
    for (const { brand } of products) {
        if (brand) brandCounts.set(brand, (brandCounts.get(brand) || 0) + 1);
    }
    const brands = [...brandCounts]
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
        .slice(0, 8);

    return { deals, newArrivals, showcase, tabs, banners, brands };
}

/** Hero slides, filled with real photos when they name a `productSource`. */
function buildSlides(heroSlides, sources) {
    return heroSlides.map((slide) => {
        const items = sources[slide.productSource];
        return items?.length
            ? { ...slide, images: firstImages(items, 2) }
            : slide;
    });
}

export default async function HomePage() {
    const [productPage, categories, siteContent] = await Promise.all([
        fetchJson('/products?limit=100&sort=-createdAt', { items: [] }),
        fetchJson('/categories', []),
        fetchJson('/site-content', FALLBACK_SITE_CONTENT),
    ]);
    const products = productPage.items || [];
    const { deals, newArrivals, showcase, tabs, banners, brands } =
        buildSections(products, categories, siteContent.budgetRail.maxPrice);
    const slides = buildSlides(siteContent.heroSlides, {
        deals,
        'new-arrivals': newArrivals,
    });
    const sectionClass = 'mx-auto w-full max-w-7xl px-4 sm:px-5';

    return (
        // Full-width page: coloured bands run edge to edge, the rest is centred.
        <div className="full-bleed -mb-16 -mt-8">
            <h1 className="sr-only">{projectConfig.name}</h1>
            <HeroCarousel slides={slides} />

            <div className="flex flex-col gap-12 pt-8 sm:gap-16 sm:pt-12">
                {products.length === 0 ? (
                    <div className={sectionClass}>
                        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
                            <PackageSearch size={40} strokeWidth={1.5} />
                            <p>
                                New products are on their way. Check back soon.
                            </p>
                            <Link href="/products" className="btn">
                                Browse the store
                            </Link>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className={sectionClass}>
                            <CategoryShowcase cards={showcase} />
                        </div>
                        <div className={sectionClass}>
                            <ProductTabs title="Top picks" tabs={tabs} />
                        </div>
                        <div>
                            <CategoryPromoBanners banners={banners} />
                            <DealsBand products={deals} />
                        </div>
                        <div className={sectionClass}>
                            <BrandSpotlight brands={brands} />
                        </div>
                        <div className={sectionClass}>
                            <ShopByPrice prices={siteContent.priceTiles} />
                        </div>
                    </>
                )}

                <TrustBadges badges={siteContent.highlights} />
            </div>
        </div>
    );
}
