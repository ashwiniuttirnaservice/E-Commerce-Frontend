'use client';

import { useEffect, useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { api } from '../../../lib/api';
import { badgeClass } from '../../../lib/status';

export default function AdminCustomersPage() {
    const [customers, setCustomers] = useState([]);
    const [error, setError] = useState('');

    function load() {
        api.get('/admin/customers')
            .then(setCustomers)
            .catch((err) => setError(err.message));
    }

    useEffect(load, []);

    async function toggleBlock(c) {
        await api.patch(`/admin/customers/${c._id}/status`, {
            status: c.status === 'active' ? 'blocked' : 'active',
        });
        load();
    }

    return (
        <div>
            <h1>Customers</h1>
            {error && <p className="error-text mt-4">{error}</p>}
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map((c) => (
                        <tr key={c._id}>
                            <td className="font-medium">{c.name}</td>
                            <td className="text-slate-500">{c.email}</td>
                            <td>
                                <span className={badgeClass(c.status)}>
                                    {c.status}
                                </span>
                            </td>
                            <td>
                                <button
                                    className="btn secondary flex items-center gap-1.5"
                                    onClick={() => toggleBlock(c)}
                                >
                                    {c.status === 'active' ? (
                                        <Lock size={14} />
                                    ) : (
                                        <Unlock size={14} />
                                    )}
                                    {c.status === 'active'
                                        ? 'Block'
                                        : 'Unblock'}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
