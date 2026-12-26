'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Package, XCircle } from 'lucide-react';
import { api } from '../../lib/api';
import { badgeClass } from '../../lib/status';
import { openAtomCheckout } from '../../lib/atomCheckout';

const STEPS = [
    'pending',
    'confirmed',
    'processing',
    'packed',
    'shipped',
    'delivered',
];
const TERMINAL = ['cancelled', 'return_requested', 'returned'];

const PAYMENT_BANNERS = {
  success: { className: 'badge-green', text: 'Payment successful! Your order is confirmed.' },
  failed: { className: 'badge-red', text: 'Payment failed. You can retry payment below.' },
  error: { className: 'badge-red', text: 'Something went wrong verifying your payment. Please contact support if money was deducted.' },
};

function OrderProgress({ status }) {
    if (TERMINAL.includes(status)) return null;
    const currentIndex = STEPS.indexOf(status);

    return (
        <div className="mt-4 flex items-center">
            {STEPS.map((step, i) => (
                <div
                    key={step}
                    className="flex flex-1 items-center last:flex-none"
                >
                    <div
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                            i <= currentIndex
                                ? 'bg-brand-600 text-white'
                                : 'bg-slate-100 text-slate-400'
                        }`}
                    >
                        {i < currentIndex ? <Check size={12} /> : i + 1}
                    </div>
                    {i < STEPS.length - 1 && (
                        <div
                            className={`mx-1 h-0.5 flex-1 ${i < currentIndex ? 'bg-brand-600' : 'bg-slate-100'}`}
                        />
                    )}
                </div>
            ))}
        </div>
    );
}

export default function MyOrdersPage() {
    const [orders, setOrders] = useState(null);
    const [error, setError] = useState('');

    function load() {
        api.get('/orders/my')
            .then(setOrders)
            .catch((err) => setError(err.message));
    }

    useEffect(load, []);

    async function cancel(id) {
        try {
            await api.patch(`/orders/${id}/cancel`, {});
            load();
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div>
            <h1>My orders</h1>
            {error && <p className="error-text mt-4">{error}</p>}

            {orders === null ? (
                <p className="mt-6 text-slate-500">Loading...</p>
            ) : orders.length === 0 ? (
                <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
                    <Package size={40} strokeWidth={1.5} />
                    <p>You have no orders yet.</p>
                    <Link
                        href="/products"
                        className="btn flex items-center gap-1.5"
                    >
                        Start shopping <ArrowRight size={16} />
                    </Link>
                </div>
            ) : (
                <div className="mt-6 flex flex-col gap-4">
                    {orders.map((o) => (
                        <div
                            key={o._id}
                            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <strong className="text-slate-900">
                                        Order #{o._id.slice(-8)}
                                    </strong>
                                    <p className="text-xs text-slate-400">
                                        {new Date(
                                            o.createdAt,
                                        ).toLocaleDateString(undefined, {
                                            day: 'numeric',
                                            month: 'short',
                                            year: 'numeric',
                                        })}
                                    </p>
                                </div>
                                <span className="text-lg font-bold text-slate-900">
                                    ₹{o.total}
                                </span>
                            </div>

                            <div className="mt-3 flex flex-wrap items-center gap-2">
                                <span className={badgeClass(o.orderStatus)}>
                                    {o.orderStatus.replace('_', ' ')}
                                </span>
                                <span className={badgeClass(o.paymentStatus)}>
                                    {o.paymentStatus}
                                </span>
                                <span className="text-xs text-slate-400">
                                    (
                                    {o.paymentMethod === 'cod'
                                        ? 'Cash on Delivery'
                                        : 'Online'}
                                    )
                                </span>
                            </div>

                            <OrderProgress status={o.orderStatus} />

                            <ul className="mt-4 divide-y divide-slate-100 text-sm text-slate-600">
                                {o.items.map((item, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-center gap-3 py-2.5"
                                    >
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-400">
                                            <Package
                                                size={16}
                                                strokeWidth={1.8}
                                            />
                                        </span>
                                        <span className="flex-1">
                                            {item.name} × {item.quantity}
                                        </span>
                                        <span className="font-medium text-slate-900">
                                            ₹{item.lineTotal}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            {['pending', 'confirmed'].includes(
                                o.orderStatus,
                            ) && (
                                <button
                                    className="btn secondary mt-4 flex items-center gap-1.5"
                                    onClick={() => cancel(o._id)}
                                >
                                    <XCircle size={16} />
                                    Cancel order
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
