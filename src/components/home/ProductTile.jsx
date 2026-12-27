'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ImageOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../lib/api';
import { discountPercent, effectivePrice, formatPrice } from '../../lib/format';
import { notifyStoreChanged } from '../../lib/storeEvents';
import DiscountTag from '../DiscountTag';

const LOW_STOCK_THRESHOLD = 5;

/**
 * Product card used in rails and the product list. The whole card links to
 * the product; "Add to cart" sits on top of the photo (on hover for mouse
 * users, always visible on touch screens).
 */
export default function ProductTile({ product }) {
    const [adding, setAdding] = useState(false);
    const off = discountPercent(product);
    const image = product.images?.[0];
    const href = `/products/${product.slug}`;
    const outOfStock = product.stock <= 0;
    const lowStock = !outOfStock && product.stock <= LOW_STOCK_THRESHOLD;
    const hasVariants = product.variants?.length > 0;

    async function addToCart() {
        setAdding(true);
        try {
            await api.post('/cart/items', {
                productId: product._id,
                variantSku: '',
                quantity: 1,
            });
            toast.success(`${product.name} added to cart`);
            notifyStoreChanged();
        } catch (err) {
            toast.error(
                err.status === 401
                    ? 'Please sign in to add items to your cart'
                    : err.message,
            );
        } finally {
            setAdding(false);
        }
    }

    const actionClass =
        'absolute inset-x-2 bottom-2 z-10 flex h-9 cursor-pointer items-center justify-center rounded-full border border-brand-500 bg-white text-xs font-semibold uppercase text-brand-600 transition hover:bg-brand-600 hover:text-white focus-visible:opacity-100 disabled:cursor-wait pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-within:opacity-100';

    return (
        <article className="group relative flex h-full flex-col rounded-2xl border border-brand-100 bg-white p-2 text-center shadow-sm transition hover:shadow-lg">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-100">
                {image ? (
                    <img
                        src={image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-slate-300">
                        <ImageOff size={28} strokeWidth={1.5} />
                    </div>
                )}
                {off > 0 && (
                    <DiscountTag
                        percent={off}
                        className="absolute right-1.5 top-2"
                    />
                )}
                {outOfStock ? (
                    <span className="absolute inset-x-0 bottom-0 bg-slate-900/80 py-1.5 text-xs font-semibold text-white">
                        Out of stock
                    </span>
                ) : hasVariants ? (
                    <Link href={href} className={actionClass}>
                        Choose options
                    </Link>
                ) : (
                    <button
                        type="button"
                        onClick={addToCart}
                        disabled={adding}
                        aria-label={`Add ${product.name} to cart`}
                        className={actionClass}
                    >
                        {adding ? 'Adding…' : 'Add to cart'}
                    </button>
                )}
            </div>

            <div className="flex flex-1 flex-col items-center px-1 pb-2 pt-3">
                <h3 className="line-clamp-2 text-base leading-snug">
                    {/* The ::after layer stretches the link over the card. */}
                    <Link
                        href={href}
                        className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-brand-500"
                    >
                        {product.name}
                    </Link>
                </h3>
                {product.brand && (
                    <p className="mt-1.5 max-w-full truncate rounded-md bg-pastel-pink px-2.5 py-0.5 text-[11px] font-medium text-brand-700">
                        {product.brand}
                    </p>
                )}
                {product.description && (
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {product.description}
                    </p>
                )}
                <p className="mt-auto flex flex-wrap items-baseline justify-center gap-x-2 pt-2">
                    {off > 0 && (
                        <span className="text-xs text-slate-500 line-through">
                            {formatPrice(product.price)}
                        </span>
                    )}
                    <span className="font-display text-lg font-bold text-slate-900">
                        {formatPrice(effectivePrice(product))}
                    </span>
                </p>
                {lowStock && (
                    <p className="text-xs font-medium text-brand-600">
                        Only {product.stock} left
                    </p>
                )}
            </div>
        </article>
    );
}
