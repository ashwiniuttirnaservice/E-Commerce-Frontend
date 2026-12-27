import { Banknote, ShieldCheck, Truck, Undo2 } from 'lucide-react';

/**
 * Editable content for the home page (banners, highlights, rail settings).
 * Product and category data comes from the backend; only marketing copy
 * lives here. Keep every claim true to how the store actually works.
 */
export const homeContent = {
    /** Rotating messages in the bar at the very top of every page. */
    announcements: [
        { text: 'Free delivery on orders over ₹999', href: '/products' },
        { text: 'Cash on delivery available', href: '/products' },
        { text: 'See the deals of the day', href: '/#deals' },
    ],

    /**
     * Hero banner slides. `theme` is one of: brand, dark, accent, sky.
     * `image` is optional: a banner/product image URL shown on the right.
     * Without one, the slide shows its `icon` instead: an icon name
     * listed in SLIDE_ICONS in components/home/HeroCarousel.jsx.
     * `productSource` ('deals' | 'new-arrivals') fills the slide with real
     * product photos from that section; it wins over `image` and `icon`.
     */
    heroSlides: [
        {
            id: 'deals',
            eyebrow: 'Deals of the day',
            title: 'Big savings on bestsellers',
            subtitle:
                'Fresh discounts every day across fashion, electronics and more.',
            cta: { label: 'Shop deals', href: '#deals' },
            theme: 'brand',
            productSource: 'deals',
            icon: 'BadgePercent',
            image: null,
        },
        {
            id: 'new-arrivals',
            eyebrow: 'Just landed',
            title: 'New arrivals are here',
            subtitle: 'Be the first to shop the latest products in store.',
            cta: { label: 'Explore new arrivals', href: '#new-arrivals' },
            theme: 'dark',
            productSource: 'new-arrivals',
            icon: 'Sparkles',
            image: null,
        },
        {
            id: 'cod',
            eyebrow: 'Shop with confidence',
            title: 'Cash on delivery available',
            subtitle: 'Pay when your order arrives, or pay online securely.',
            cta: { label: 'Start shopping', href: '/products' },
            theme: 'accent',
            icon: 'Banknote',
            image: null,
        },
    ],

    /** Short service promises shown under the hero. */
    highlights: [
        {
            title: 'Free delivery',
            desc: 'On orders over ₹999',
            icon: Truck,
        },
        {
            title: 'Cash on delivery',
            desc: 'Pay when it arrives',
            icon: Banknote,
        },
        {
            title: 'Secure payments',
            desc: 'Encrypted online checkout',
            icon: ShieldCheck,
        },
        {
            title: 'Easy cancellation',
            desc: 'Cancel before it ships',
            icon: Undo2,
        },
    ],

    /** Expandable help shown on every product page. */
    productInfo: [
        {
            id: 'delivery',
            title: 'Delivery',
            text: 'Orders over ₹999 are delivered free. Choose or add your delivery address at checkout, then follow the order status from My orders.',
        },
        {
            id: 'payment',
            title: 'Payment options',
            text: 'Pay in cash when your order arrives, or pay online at checkout. If you have a coupon code, enter it at checkout before placing the order.',
        },
        {
            id: 'cancellation',
            title: 'Cancellation',
            text: 'You can cancel an order from My orders until it ships.',
        },
    ],

    /** "Shop by price" tiles; each links to the product list filtered by maxPrice. */
    priceTiles: [499, 999, 1999, 4999],

    /** "Under ₹X" tab in Top picks. */
    budgetRail: { maxPrice: 999 },
};

export default homeContent;
