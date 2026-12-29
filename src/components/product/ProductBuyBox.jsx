'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Minus, Plus, ShoppingCart } from 'lucide-react';
import { api } from '../../lib/api';
import { discountPercent, effectivePrice, formatPrice } from '../../lib/format';
import { notifyStoreChanged } from '../../lib/storeEvents';
import { HIGHLIGHT_ICONS } from '../../lib/highlightIcons';
import DiscountTag from '../DiscountTag';
import StarRating from './StarRating';

const LOW_STOCK_THRESHOLD = 5;

/** The cart API checks product stock, so a variant can never exceed it. */
function availableStock(product, variant) {
    const stock = variant
        ? Math.min(variant.stock, product.stock)
        : product.stock;
    return Math.max(0, stock);
}

const variantLabel = (v) =>
    [v.size, v.color].filter(Boolean).join(' / ') || v.sku;

/** Product name, price, options and add-to-cart controls. */
export default function ProductBuyBox({ product, reviews, highlights = [] }) {
    const variants = product.variants || [];
    const [variantSku, setVariantSku] = useState(
        () =>
            (
                variants.find((v) => availableStock(product, v) > 0) ||
                variants[0]
            )?.sku || '',
    );
    const [quantity, setQuantity] = useState(1);
    const [adding, setAdding] = useState(false);
    const [added, setAdded] = useState(false);
    const [error, setError] = useState(null);

    const variant = variants.find((v) => v.sku === variantSku);
    const stock = availableStock(product, variant);
    const inStock = stock > 0;

    // Same rule the cart uses: a variant's own price wins over the sale price.
    const price = variant?.priceOverride || effectivePrice(product);
    const off = discountPercent({ price: product.price, salePrice: price });

    const average = reviews.length
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        : 0;

    function selectVariant(next) {
        setVariantSku(next.sku);
        setQuantity((q) =>
            Math.max(1, Math.min(q, availableStock(product, next))),
        );
        setAdded(false);
        setError(null);
    }

    async function addToCart() {
        setAdding(true);
        setAdded(false);
        setError(null);
        try {
            await api.post('/cart/items', {
                productId: product._id,
                variantSku,
                quantity,
            });
            setAdded(true);
            notifyStoreChanged();
        } catch (err) {
            setError(err);
        } finally {
            setAdding(false);
        }
    }

    const buttonLabel = !inStock
        ? 'Out of stock'
        : adding
          ? 'Adding…'
          : 'Add to cart';

    const stepClass =
        'flex h-11 w-11 cursor-pointer items-center justify-center text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent';

    return (
        <div className="min-w-0">
            {product.brand && (
                <Link
                    href={`/products?brand=${encodeURIComponent(product.brand)}`}
                    className="inline-block rounded-md bg-pastel-pink px-3 py-1 text-xs font-semibold text-brand-700 hover:bg-brand-200"
                >
                    {product.brand}
                </Link>
            )}
            <h1 className="mt-2 wrap-break-word text-2xl sm:text-3xl">
                {product.name}
            </h1>

            {reviews.length > 0 && (
                <a
                    href="#reviews"
                    className="mt-2 inline-flex items-center gap-2 text-sm text-slate-600 hover:text-brand-700"
                >
                    <StarRating rating={Number(average.toFixed(1))} />
                    {average.toFixed(1)} ({reviews.length}{' '}
                    {reviews.length === 1 ? 'review' : 'reviews'})
                </a>
            )}

            <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-3xl font-bold text-slate-900">
                    {formatPrice(price)}
                </span>
                {off > 0 && (
                    <>
                        <span className="text-lg text-slate-500 line-through">
                            {formatPrice(product.price)}
                        </span>
                        <DiscountTag percent={off} />
                    </>
                )}
            </div>

            <p
                className={`mt-3 text-sm font-semibold ${
                    !inStock
                        ? 'text-sale'
                        : stock <= LOW_STOCK_THRESHOLD
                          ? 'text-accent-700'
                          : 'text-emerald-700'
                }`}
            >
                {!inStock
                    ? 'Out of stock'
                    : stock <= LOW_STOCK_THRESHOLD
                      ? `Only ${stock} left`
                      : 'In stock'}
            </p>

            {product.description && (
                <p className="mt-4 max-w-prose whitespace-pre-line wrap-break-word leading-relaxed text-slate-600">
                    {product.description}
                </p>
            )}

            {variants.length > 0 && (
                <fieldset className="mt-6">
                    <legend className="text-sm font-semibold text-slate-900">
                        Choose an option
                    </legend>
                    <div className="mt-2 flex flex-wrap gap-2">
                        {variants.map((v) => {
                            const soldOut = availableStock(product, v) === 0;
                            return (
                                <label
                                    key={v.sku}
                                    className={`relative rounded-lg border px-4 py-2.5 text-sm font-medium transition has-checked:border-brand-600 has-checked:bg-brand-50 has-checked:text-brand-700 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-500 ${
                                        soldOut
                                            ? 'cursor-not-allowed border-slate-200 text-slate-400 line-through'
                                            : 'cursor-pointer border-slate-300 text-slate-700 hover:border-slate-400'
                                    }`}
                                >
                                    <input
                                        type="radio"
                                        name="variant"
                                        value={v.sku}
                                        checked={v.sku === variantSku}
                                        disabled={soldOut}
                                        onChange={() => selectVariant(v)}
                                        className="sr-only"
                                    />
                                    {variantLabel(v)}
                                    {soldOut && (
                                        <span className="sr-only">
                                            {' '}
                                            (out of stock)
                                        </span>
                                    )}
                                </label>
                            );
                        })}
                    </div>
                </fieldset>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
                {inStock && (
                    <div
                        role="group"
                        aria-label="Quantity"
                        className="flex items-center overflow-hidden rounded-full border border-slate-300"
                    >
                        <button
                            type="button"
                            onClick={() => setQuantity(quantity - 1)}
                            disabled={quantity <= 1}
                            aria-label="Decrease quantity"
                            className={stepClass}
                        >
                            <Minus size={16} />
                        </button>
                        <span
                            aria-live="polite"
                            className="w-10 text-center text-sm font-semibold tabular-nums"
                        >
                            {quantity}
                        </span>
                        <button
                            type="button"
                            onClick={() => setQuantity(quantity + 1)}
                            disabled={quantity >= stock}
                            aria-label="Increase quantity"
                            className={stepClass}
                        >
                            <Plus size={16} />
                        </button>
                    </div>
                )}
                <button
                    type="button"
                    className="btn h-11 min-w-40 flex-1 text-base sm:max-w-xs"
                    onClick={addToCart}
                    disabled={!inStock || adding}
                >
                    <ShoppingCart size={18} />
                    {buttonLabel}
                </button>
            </div>

            <div aria-live="polite">
                {added && (
                    <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                        <CheckCircle2 size={16} />
                        Added to cart.
                        <Link
                            href="/cart"
                            className="font-semibold text-brand-700 underline"
                        >
                            View cart
                        </Link>
                    </p>
                )}
                {error && (
                    <p className="error-text mt-3">
                        {error.status === 401 ? (
                            <>
                                <Link href="/account" className="underline">
                                    Sign in
                                </Link>{' '}
                                to add items to your cart.
                            </>
                        ) : (
                            error.message
                        )}
                    </p>
                )}
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 min-[420px]:grid-cols-2">
                {highlights.map((h) => {
                    const Icon = HIGHLIGHT_ICONS[h.icon];
                    return (
                    <li key={h.title} className="flex items-center gap-3">
                        {Icon && (
                            <Icon
                                size={22}
                                strokeWidth={1.5}
                                className="shrink-0 text-brand-600"
                            />
                        )}
                        <div>
                            <p className="text-sm font-semibold leading-tight text-slate-900">
                                {h.title}
                            </p>
                            <p className="text-xs text-slate-500">{h.desc}</p>
                        </div>
                    </li>
                    );
                })}
            </ul>
        </div>
    );
}
