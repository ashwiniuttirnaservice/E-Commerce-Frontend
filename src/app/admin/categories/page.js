'use client';

import { useEffect, useState } from 'react';
import { ExternalLink, Eye, EyeOff, Pencil, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../../lib/api';
import { badgeClass } from '../../../lib/status';

const empty = { name: '', slug: '', description: '', image: '' };

const actionBtn =
    'flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg transition disabled:cursor-not-allowed disabled:opacity-50';
const editBtn = `${actionBtn} bg-blue-50 text-blue-700 hover:bg-blue-100`;
const toggleBtn = `${actionBtn} bg-amber-50 text-amber-700 hover:bg-amber-100`;
const viewBtn = `${actionBtn} bg-emerald-50 text-emerald-700 hover:bg-emerald-100`;
const deleteBtn = `${actionBtn} bg-rose-50 text-rose-700 hover:bg-rose-100`;

export default function AdminCategoriesPage() {
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState(empty);
    const [editingId, setEditingId] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');

    function load() {
        api.get('/admin/categories')
            .then(setCategories)
            .catch((err) => setError(err.message));
    }

    useEffect(load, []);

    async function uploadImage(e) {
        const input = e.target;
        const file = input.files?.[0];
        if (!file) return;
        setUploading(true);
        try {
            const { url } = await api.upload(
                '/admin/uploads/image?folder=e-commerce/categories',
                file,
            );
            setForm((f) => ({ ...f, image: url }));
        } catch (err) {
            toast.error(err.message);
        } finally {
            setUploading(false);
            input.value = '';
        }
    }

    function edit(cat) {
        setEditingId(cat._id);
        setForm({
            name: cat.name,
            slug: cat.slug,
            description: cat.description || '',
            image: cat.image || '',
        });
    }

    function cancelEdit() {
        setEditingId(null);
        setForm(empty);
    }

    async function submit(e) {
        e.preventDefault();
        try {
            if (editingId) {
                await api.patch(`/admin/categories/${editingId}`, form);
                toast.success('Category saved');
            } else {
                await api.post('/admin/categories', form);
                toast.success('Category added');
            }
            setEditingId(null);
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
                onSubmit={submit}
                className="mt-6 flex flex-wrap items-end gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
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
                <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-medium text-slate-700">
                        Image
                    </span>
                    <input
                        className="input"
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={uploadImage}
                        disabled={uploading}
                    />
                </label>
                {form.image && (
                    <img
                        src={form.image}
                        alt="Category preview"
                        className="h-11 w-11 rounded-lg border border-slate-200 object-cover"
                    />
                )}
                <button className="btn" type="submit" disabled={uploading}>
                    {uploading
                        ? 'Uploading…'
                        : editingId
                          ? 'Save changes'
                          : 'Add category'}
                </button>
                {editingId && (
                    <button
                        className="btn secondary"
                        type="button"
                        onClick={cancelEdit}
                    >
                        Cancel
                    </button>
                )}
            </form>
            {error && <p className="error-text mt-4">{error}</p>}

            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Slug</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {categories.map((c) => (
                        <tr key={c._id}>
                            <td>
                                {c.image ? (
                                    <img
                                        src={c.image}
                                        alt={c.name}
                                        className="h-10 w-10 rounded-lg border border-slate-200 object-cover"
                                    />
                                ) : (
                                    <div className="h-10 w-10 rounded-lg border border-dashed border-slate-200" />
                                )}
                            </td>
                            <td className="font-medium">{c.name}</td>
                            <td className="text-slate-500">{c.slug}</td>
                            <td>
                                <span className={badgeClass(c.status)}>
                                    {c.status}
                                </span>
                            </td>
                            <td>
                                <div className="flex flex-wrap justify-end gap-2">
                                    <button
                                        type="button"
                                        className={editBtn}
                                        onClick={() => edit(c)}
                                        aria-label={`Edit ${c.name}`}
                                        title="Edit"
                                    >
                                        <Pencil size={16} />
                                    </button>
                                    <button
                                        type="button"
                                        className={toggleBtn}
                                        onClick={() => toggleStatus(c)}
                                        aria-label={
                                            c.status === 'active'
                                                ? `Hide ${c.name} from the store`
                                                : `Activate ${c.name}`
                                        }
                                        title={
                                            c.status === 'active'
                                                ? 'Hide from store'
                                                : 'Activate'
                                        }
                                    >
                                        {c.status === 'active' ? (
                                            <EyeOff size={16} />
                                        ) : (
                                            <Eye size={16} />
                                        )}
                                    </button>
                                    {c.status === 'active' && (
                                        <a
                                            href={`/products?category=${c.slug}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={viewBtn}
                                            aria-label={`View ${c.name} in the store`}
                                            title="View in store"
                                        >
                                            <ExternalLink size={16} />
                                        </a>
                                    )}
                                    <button
                                        type="button"
                                        className={deleteBtn}
                                        onClick={() => remove(c._id)}
                                        aria-label={`Delete ${c.name}`}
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
