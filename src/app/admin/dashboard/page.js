'use client';

import { useEffect, useState } from 'react';
import { AlertTriangle, IndianRupee, ShoppingBag, Users } from 'lucide-react';
import { api } from '../../../lib/api';
import { badgeClass } from '../../../lib/status';

export default function AdminDashboardPage() {
    const [summary, setSummary] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        api.get('/admin/dashboard')
            .then(setSummary)
            .catch((err) => setError(err.message));
    }, []);

    if (error) return <p className="error-text mt-4">{error}</p>;
    if (!summary) return <p className="mt-4 text-slate-500">Loading...</p>;

    return (
        <div>
            <h1>Dashboard</h1>
            <div className="stat-cards">
                <div className="stat-card">
                    <div>
                        <div className="text-sm text-slate-500">Revenue</div>
                        <div className="value">₹{summary.revenue}</div>
                    </div>
                    <div className="icon-chip bg-emerald-50 text-emerald-600">
                        <IndianRupee size={20} />
                    </div>
                </div>
                <div className="stat-card">
                    <div>
                        <div className="text-sm text-slate-500">Orders</div>
                        <div className="value">{summary.orderCount}</div>
                    </div>
                    <div className="icon-chip bg-brand-50 text-brand-600">
                        <ShoppingBag size={20} />
                    </div>
                </div>
                <div className="stat-card">
                    <div>
                        <div className="text-sm text-slate-500">
                            Customers
                        </div>
                        <div className="value">{summary.customerCount}</div>
                    </div>
                    <div className="icon-chip bg-sky-50 text-sky-600">
                        <Users size={20} />
                    </div>
                </div>
                <div className="stat-card">
                    <div>
                        <div className="text-sm text-slate-500">
                            Low stock items
                        </div>
                        <div className="value text-amber-600">
                            {summary.lowStockCount}
                        </div>
                    </div>
                    <div className="icon-chip bg-amber-50 text-amber-600">
                        <AlertTriangle size={20} />
                    </div>
                </div>
            </div>

            <h3 className="mt-10">Recent orders</h3>
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Order</th>
                        <th>Status</th>
                        <th>Payment</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    {summary.recentOrders.length === 0 ? (
                        <tr>
                            <td
                                colSpan={4}
                                className="py-6 text-center text-slate-400"
                            >
                                No orders yet
                            </td>
                        </tr>
                    ) : (
                        summary.recentOrders.map((o) => (
                            <tr key={o._id}>
                                <td className="font-medium">
                                    #{o._id.slice(-8)}
                                </td>
                                <td>
                                    <span className={badgeClass(o.orderStatus)}>
                                        {o.orderStatus.replace('_', ' ')}
                                    </span>
                                </td>
                                <td>
                                    <span
                                        className={badgeClass(o.paymentStatus)}
                                    >
                                        {o.paymentStatus}
                                    </span>
                                </td>
                                <td>₹{o.total}</td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
