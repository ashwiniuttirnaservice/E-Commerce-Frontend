'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '../../lib/api';

export default function CartPage() {
    const [cart, setCart] = useState(null);
    const [error, setError] = useState('');

    function load() {
        api.get('/cart')
            .then(setCart)
            .catch((err) => setError(err.message));
    }

    useEffect(load, []);

    async function updateQuantity(productId, variantSku, quantity) {
        try {
            await api.patch(`/cart/items/${productId}`, {
                variantSku,
                quantity,
            });
            load();
        } catch (err) {
            setError(err.message);
        }
    }

    async function removeItem(productId, variantSku) {
        try {
            await api.delete(`/cart/items/${productId}`, {
                body: { variantSku },
            });
            load();
        } catch (err) {
            setError(err.message);
        }
    }

    if (error) {
        return (
            <div className="mx-auto mt-10 max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                <p className="error-text">{error}</p>
                <Link href="/account" className="btn mt-4 inline-flex">
                    Sign in
                </Link>
            </div>
        );
    }
    if (!cart) return <p className="text-slate-500">Loading...</p>;

    const freeDeliveryThreshold = 999;
    const remainingForFreeDelivery = Math.max(
        0,
        freeDeliveryThreshold - cart.subtotal,
    );

    return (
        <div>
            <h1>
                Your cart{' '}
                {cart.items.length > 0 && (
                    <span className="text-lg font-normal text-slate-400">
                        ({cart.items.length})
                    </span>
                )}
            </h1>

            {cart.items.length === 0 ? (
                <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
                    <svg
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    <p>Your cart is empty.</p>
                    <Link href="/products" className="btn">
                        Continue shopping →
                    </Link>
                </div>
            ) : (
                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        {remainingForFreeDelivery > 0 && (
                            <p className="mb-4 rounded-lg bg-brand-50 px-3 py-2 text-xs font-medium text-brand-700">
                                Add ₹{remainingForFreeDelivery} more to qualify
                                for free delivery 🚚
                            </p>
                        )}
                        {cart.items.map((item) => (
                            <div
                                key={`${item.productId}-${item.variantSku || ''}`}
                                className="cart-line"
                            >
                                <div className="flex items-center gap-3">
                                    <img
                                        src={item.image || ''}
                                        alt={item.name}
                                        className="h-16 w-16 shrink-0 rounded-lg border border-slate-200 bg-slate-100 object-cover"
                                    />
                                    <div>
                                        <strong className="text-slate-900">
                                            {item.name}
                                        </strong>
                                        {item.variantSku && (
                                            <div className="text-xs text-slate-400">
                                                {item.variantSku}
                                            </div>
                                        )}
                                        <div className="text-sm text-slate-500">
                                            ₹{item.unitPrice} each
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <input
                                        className="input w-16 text-center"
                                        type="number"
                                        min={0}
                                        value={item.quantity}
                                        onChange={(e) =>
                                            updateQuantity(
                                                item.productId,
                                                item.variantSku,
                                                Number(e.target.value),
                                            )
                                        }
                                    />
                                    <span className="w-16 text-right font-semibold">
                                        ₹{item.lineTotal}
                                    </span>
                                    <button
                                        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                                        onClick={() =>
                                            removeItem(
                                                item.productId,
                                                item.variantSku,
                                            )
                                        }
                                        aria-label="Remove item"
                                    >
                                        <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0-1 14a2 2 0 01-2 2H7a2 2 0 01-2-2L4 6" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h3>Order summary</h3>
                        <p className="mt-4 flex justify-between text-sm text-slate-600">
                            <span>Subtotal</span>
                            <span className="font-semibold text-slate-900">
                                ₹{cart.subtotal}
                            </span>
                        </p>
                        <p className="mt-2 flex justify-between text-sm text-slate-600">
                            <span>Delivery</span>
                            <span>
                                {remainingForFreeDelivery > 0
                                    ? 'Calculated at checkout'
                                    : 'Free'}
                            </span>
                        </p>
                        <Link href="/checkout" className="btn mt-5 w-full">
                            Proceed to checkout
                        </Link>
                        <Link
                            href="/products"
                            className="mt-3 block text-center text-sm font-medium text-brand-600 hover:underline"
                        >
                            Continue shopping
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
