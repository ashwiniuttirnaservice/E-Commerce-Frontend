'use client';

import { useEffect, useState } from 'react';
import { Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { api } from '../../../lib/api';
import { badgeClass } from '../../../lib/status';

const actionBtn =
    'flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg transition disabled:cursor-not-allowed disabled:opacity-50';
const toggleBtn = `${actionBtn} bg-amber-50 text-amber-700 hover:bg-amber-100`;
const deleteBtn = `${actionBtn} bg-rose-50 text-rose-700 hover:bg-rose-100`;

const empty = {
    code: '',
    discountType: 'percentage',
    discountValue: '',
    minOrderAmount: '',
    startDate: '',
    endDate: '',
    usageLimit: '',
};

export default function AdminCouponsPage() {
    const [coupons, setCoupons] = useState([]);
    const [form, setForm] = useState(empty);
    const [error, setError] = useState('');

    function load() {
        api.get('/admin/coupons')
            .then(setCoupons)
            .catch((err) => setError(err.message));
    }

    useEffect(load, []);

    async function create(e) {
        e.preventDefault();
        try {
            await api.post('/admin/coupons', {
                ...form,
                discountValue: Number(form.discountValue),
                minOrderAmount: Number(form.minOrderAmount || 0),
                usageLimit: Number(form.usageLimit || 0),
            });
            setForm(empty);
            load();
        } catch (err) {
            setError(err.message);
        }
    }

    async function toggleStatus(c) {
        await api.patch(`/admin/coupons/${c._id}`, {
            status: c.status === 'active' ? 'inactive' : 'active',
        });
        load();
    }

    async function remove(id) {
        await api.delete(`/admin/coupons/${id}`);
        load();
    }

    return (
        <div>
            <h1>Coupons &amp; offers</h1>
            <form
                onSubmit={create}
                className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2"
            >
                <input
                    className="input"
                    placeholder="Code"
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                    required
                />
                <select
                    className="input"
                    value={form.discountType}
                    onChange={(e) =>
                        setForm({ ...form, discountType: e.target.value })
                    }
                >
                    <option value="percentage">Percentage</option>
                    <option value="fixed">Fixed amount</option>
                </select>
                <input
                    className="input"
                    placeholder="Discount value"
                    type="number"
                    value={form.discountValue}
                    onChange={(e) =>
                        setForm({ ...form, discountValue: e.target.value })
                    }
                    required
                />
                <input
                    className="input"
                    placeholder="Minimum order amount"
                    type="number"
                    value={form.minOrderAmount}
                    onChange={(e) =>
                        setForm({ ...form, minOrderAmount: e.target.value })
                    }
                />
                <input
                    className="input"
                    type="date"
                    value={form.startDate}
                    onChange={(e) =>
                        setForm({ ...form, startDate: e.target.value })
                    }
                    required
                />
                <input
                    className="input"
                    type="date"
                    value={form.endDate}
                    onChange={(e) =>
                        setForm({ ...form, endDate: e.target.value })
                    }
                    required
                />
                <input
                    className="input"
                    placeholder="Usage limit (0 = unlimited)"
                    type="number"
                    value={form.usageLimit}
                    onChange={(e) =>
                        setForm({ ...form, usageLimit: e.target.value })
                    }
                />
                <button
                    className="btn sm:col-span-2 flex items-center justify-center gap-1.5"
                    type="submit"
                >
                    <Plus size={16} />
                    Add coupon
                </button>
            </form>
            {error && <p className="error-text mt-4">{error}</p>}

            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Code</th>
                        <th>Type</th>
                        <th>Value</th>
                        <th>Valid</th>
                        <th>Used</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {coupons.map((c) => (
                        <tr key={c._id}>
                            <td className="font-semibold">{c.code}</td>
                            <td className="capitalize">{c.discountType}</td>
                            <td>
                                {c.discountType === 'percentage'
                                    ? `${c.discountValue}%`
                                    : `₹${c.discountValue}`}
                            </td>
                            <td className="text-slate-500">
                                {new Date(c.startDate).toLocaleDateString()} –{' '}
                                {new Date(c.endDate).toLocaleDateString()}
                            </td>
                            <td>
                                {c.usedCount}
                                {c.usageLimit ? ` / ${c.usageLimit}` : ''}
                            </td>
                            <td>
                                <span className={badgeClass(c.status)}>
                                    {c.status}
                                </span>
                            </td>
                            <td>
                                <div className="flex flex-wrap justify-end gap-2">
                                    <button
                                        type="button"
                                        className={toggleBtn}
                                        onClick={() => toggleStatus(c)}
                                        aria-label={
                                            c.status === 'active'
                                                ? `Deactivate ${c.code}`
                                                : `Activate ${c.code}`
                                        }
                                        title={
                                            c.status === 'active'
                                                ? 'Deactivate'
                                                : 'Activate'
                                        }
                                    >
                                        {c.status === 'active' ? (
                                            <EyeOff size={16} />
                                        ) : (
                                            <Eye size={16} />
                                        )}
                                    </button>
                                    <button
                                        type="button"
                                        className={deleteBtn}
                                        onClick={() => remove(c._id)}
                                        aria-label={`Delete ${c.code}`}
                                        title="Delete"
                                    >
                                        <Trash2 size={16} />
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
