'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { api } from '../../../lib/api';
import { badgeClass } from '../../../lib/status';

const empty = { name: '', slug: '', description: '' };

export default function AdminCategoriesPage() {
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState(empty);
    const [error, setError] = useState('');

    function load() {
        api.get('/admin/categories')
            .then(setCategories)
            .catch((err) => setError(err.message));
    }

    useEffect(load, []);

    async function create(e) {
        e.preventDefault();
        try {
            await api.post('/admin/categories', form);
            setForm(empty);
            load();
        } catch (err) {
            setError(err.message);
        }
    }

    async function toggleStatus(cat) {
        await api.patch(`/admin/categories/${cat._id}`, {
            status: cat.status === 'active' ? 'inactive' : 'active',
        });
        load();
    }

    async function remove(id) {
        await api.delete(`/admin/categories/${id}`);
        load();
    }

    return (
        <div>
            <h1>Categories</h1>

            <form
                onSubmit={create}
                className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
                <input
                    className="input"
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                />
                <input
                    className="input"
                    placeholder="Slug"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    required
                />
                <input
                    className="input flex-1"
                    placeholder="Description"
                    value={form.description}
                    onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                    }
                />
                <button className="btn flex items-center gap-1.5" type="submit">
                    <Plus size={16} />
                    Add category
                </button>
            </form>
            {error && <p className="error-text mt-4">{error}</p>}

            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Slug</th>
                        <th>Status</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {categories.map((c) => (
                        <tr key={c._id}>
                            <td className="font-medium">{c.name}</td>
                            <td className="text-slate-500">{c.slug}</td>
                            <td>
                                <span className={badgeClass(c.status)}>
                                    {c.status}
                                </span>
                            </td>
                            <td className="whitespace-nowrap">
                                <button
                                    className="btn secondary mr-2"
                                    onClick={() => toggleStatus(c)}
                                >
                                    Toggle
                                </button>
                                <button
                                    className="btn secondary flex items-center gap-1.5"
                                    onClick={() => remove(c._id)}
                                >
                                    <Trash2 size={14} />
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
