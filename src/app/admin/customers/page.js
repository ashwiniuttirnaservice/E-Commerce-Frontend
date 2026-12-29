'use client';

import { useEffect, useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { api } from '../../../lib/api';
import { badgeClass } from '../../../lib/status';

const actionBtn =
    'flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg transition disabled:cursor-not-allowed disabled:opacity-50';
const blockBtn = `${actionBtn} bg-rose-50 text-rose-700 hover:bg-rose-100`;
const unblockBtn = `${actionBtn} bg-emerald-50 text-emerald-700 hover:bg-emerald-100`;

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
                        <th>Action</th>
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
                                <div className="flex w-max justify-end">
                                    <button
                                        type="button"
                                        className={
                                            c.status === 'active'
                                                ? blockBtn
                                                : unblockBtn
                                        }
                                        onClick={() => toggleBlock(c)}
                                        aria-label={
                                            c.status === 'active'
                                                ? `Block ${c.name}`
                                                : `Unblock ${c.name}`
                                        }
                                        title={
                                            c.status === 'active'
                                                ? 'Block'
                                                : 'Unblock'
                                        }
                                    >
                                        {c.status === 'active' ? (
                                            <Lock size={16} />
                                        ) : (
                                            <Unlock size={16} />
                                        )}
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
