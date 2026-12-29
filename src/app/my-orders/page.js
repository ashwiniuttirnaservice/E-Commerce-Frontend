'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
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

const RECONCILE_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;


const PAYMENT_BANNERS = {
    success: {
        className: 'badge-green',
        text: 'Payment successful! Your order is confirmed.',
    },
    failed: {
        className: 'badge-red',
        text: 'Payment failed. You can retry payment below.',
    },
    error: {
        className: 'badge-red',
        text: 'Something went wrong verifying your payment. Please contact support if money was deducted.',
    },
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
                        {i < currentIndex ? '✓' : i + 1}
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
    return (
        <Suspense fallback={<p className="text-slate-500">Loading...</p>}>
            <MyOrdersPageInner />
        </Suspense>
    );
}

function MyOrdersPageInner() {
    const searchParams = useSearchParams();
    const paymentResult = searchParams.get('payment');
    const [orders, setOrders] = useState(null);
    const [error, setError] = useState('');
    const [retrying, setRetrying] = useState(null);
    const [paymentFound, setPaymentFound] = useState(false);

    async function load() {
        try {
            const list = await api.get('/orders/my');
            setOrders(list);
            return list;
        } catch (err) {
            setError(err.message);
            return [];
        }
    }

    /** Payments can succeed without the result reaching us, so ask again. */
    async function reconcileUnpaid(list) {
        const unpaid = list.filter(
            (o) =>
                o.paymentMethod === 'online' &&
                ['pending', 'failed'].includes(o.paymentStatus) &&
                o.orderStatus === 'pending' &&
                Date.now() - new Date(o.createdAt).getTime() <
                    RECONCILE_WINDOW_MS,
        );
        const results = await Promise.allSettled(
            unpaid.map((o) =>
                api.post(`/payments/online/${o._id}/reconcile`, {}),
            ),
        );
        if (results.some((r) => r.value?.paymentStatus === 'paid')) {
            setPaymentFound(true);
            load();
        }
    }

    useEffect(() => {
        load().then(reconcileUnpaid);
        // Runs once when the page opens.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    async function cancel(id) {
        try {
            await api.patch(`/orders/${id}/cancel`, {});
            load();
        } catch (err) {
            setError(err.message);
        }
    }

    async function retryPayment(orderId) {
        setRetrying(orderId);
        setError('');
        try {
            const intent = await api.post(
                `/payments/online/${orderId}/initiate`,
                {},
            );
            await openAtomCheckout(intent);
        } catch (err) {
            setError(err.message);
            setRetrying(null);
            load();
        }
    }

    const banner = PAYMENT_BANNERS[paymentFound ? 'success' : paymentResult];

    return (
        <div>
            <h1>My orders</h1>
            {banner && (
                <p
                    className={`badge ${banner.className} mt-4 block w-fit px-4 py-2 text-sm`}
                >
                    {banner.text}
                </p>
            )}
            {error && <p className="error-text mt-4">{error}</p>}

            {orders === null ? (
                <p className="mt-6 text-slate-500">Loading...</p>
            ) : orders.length === 0 ? (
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
                        <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7zM6 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z" />
                    </svg>
                    <p>You have no orders yet.</p>
                    <Link href="/products" className="btn">
                        Start shopping →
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
                                            <svg
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.8"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7zM6 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z" />
                                            </svg>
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

                            <div className="mt-4 flex flex-wrap gap-2">
                                {o.paymentMethod === 'online' &&
                                    ['pending', 'failed'].includes(
                                        o.paymentStatus,
                                    ) &&
                                    o.orderStatus !== 'cancelled' && (
                                        <button
                                            className="btn"
                                            onClick={() => retryPayment(o._id)}
                                            disabled={retrying === o._id}
                                        >
                                            {retrying === o._id
                                                ? 'Opening payment…'
                                                : 'Pay now'}
                                        </button>
                                    )}
                                {['pending', 'confirmed'].includes(
                                    o.orderStatus,
                                ) && (
                                    <button
                                        className="btn secondary"
                                        onClick={() => cancel(o._id)}
                                    >
                                        Cancel order
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
