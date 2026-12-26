'use client';

import { useEffect, useState } from 'react';
import { api } from '../../../lib/api';
import { badgeClass } from '../../../lib/status';

const STATUSES = [
    'pending',
    'confirmed',
    'processing',
    'packed',
    'shipped',
    'delivered',
    'cancelled',
    'return_requested',
    'returned',
];

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState('');

    function load() {
        api.get('/admin/orders')
            .then(setOrders)
            .catch((err) => setError(err.message));
    }

    useEffect(load, []);

    async function updateStatus(id, orderStatus) {
        try {
            await api.patch(`/admin/orders/${id}/status`, { orderStatus });
            load();
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div>
            <h1>Orders</h1>
            {error && <p className="error-text">{error}</p>}
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Order</th>
                        <th>Total</th>
                        <th>Payment</th>
                        <th>Status</th>
                        <th>Update status</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((o) => (
                        <tr key={o._id}>
                            <td className="font-medium">#{o._id.slice(-8)}</td>
                            <td>₹{o.total}</td>
                            <td>
                                <span className={badgeClass(o.paymentStatus)}>
                                    {o.paymentStatus}
                                </span>{' '}
                                <span className="text-xs text-slate-400">
                                    ({o.paymentMethod})
                                </span>
                            </td>
                            <td>
                                <span className={badgeClass(o.orderStatus)}>
                                    {o.orderStatus.replace('_', ' ')}
                                </span>
                            </td>
                            <td>
                                <select
                                    className="input"
                                    value={o.orderStatus}
                                    onChange={(e) =>
                                        updateStatus(o._id, e.target.value)
                                    }
                                >
                                    {STATUSES.map((s) => (
                                        <option key={s} value={s}>
                                            {s}
                                        </option>
                                    ))}
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
