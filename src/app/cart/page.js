'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ShoppingCart, Trash2, Truck } from 'lucide-react';
import { api } from '../../lib/api';
import { notifyStoreChanged } from '../../lib/storeEvents';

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
            notifyStoreChanged();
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
            notifyStoreChanged();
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
                    <ShoppingCart size={40} strokeWidth={1.5} />
                    <p>Your cart is empty.</p>
                    <Link
                        href="/products"
                        className="btn flex items-center gap-1.5"
                    >
                        Continue shopping <ArrowRight size={16} />
                    </Link>
                </div>
            ) : (
                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        {remainingForFreeDelivery > 0 && (
                            <p className="mb-4 flex items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-2 text-xs font-medium text-brand-700">
                                <Truck size={14} />
                                Add ₹{remainingForFreeDelivery} more to qualify
                                for free delivery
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
                                        <Trash2 size={16} />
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
                        <Link
                            href="/checkout"
                            className="btn mt-5 w-full flex items-center justify-center gap-1.5"
                        >
                            Proceed to checkout <ArrowRight size={16} />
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
