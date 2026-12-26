'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { api } from '../../../lib/api';
import { badgeClass } from '../../../lib/status';

const empty = {
    name: '',
    slug: '',
    description: '',
    categoryId: '',
    brand: '',
    images: [],
    price: '',
    salePrice: '',
    sku: '',
    stock: '',
    status: 'draft',
};

export default function AdminProductsPage() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState(empty);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');

    function load() {
        api.get('/admin/products')
            .then(setProducts)
            .catch((err) => setError(err.message));
        api.get('/admin/categories')
            .then(setCategories)
            .catch(() => {});
    }

    useEffect(load, []);

    async function handleImageUpload(e) {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;
        setUploading(true);
        setError('');
        try {
            const uploaded = await Promise.all(
                files.map((file) =>
                    api.upload('/admin/uploads/image?folder=products', file),
                ),
            );
            setForm((f) => ({
                ...f,
                images: [...f.images, ...uploaded.map((u) => u.url)],
            }));
        } catch (err) {
            setError(err.message);
        } finally {
            setUploading(false);
            e.target.value = '';
        }
    }

    function removeImage(url) {
        setForm((f) => ({ ...f, images: f.images.filter((i) => i !== url) }));
    }

    async function create(e) {
        e.preventDefault();
        try {
            await api.post('/admin/products', {
                ...form,
                price: Number(form.price),
                salePrice: form.salePrice ? Number(form.salePrice) : undefined,
                stock: Number(form.stock || 0),
            });
            setForm(empty);
            load();
        } catch (err) {
            setError(err.message);
        }
    }

    async function remove(id) {
        await api.delete(`/admin/products/${id}`);
        load();
    }

    async function setStatus(id, status) {
        await api.patch(`/admin/products/${id}`, { status });
        load();
    }

    return (
        <div>
            <h1>Products</h1>

            <form
                onSubmit={create}
                className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2"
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
                <select
                    className="input"
                    value={form.categoryId}
                    onChange={(e) =>
                        setForm({ ...form, categoryId: e.target.value })
                    }
                    required
                >
                    <option value="">Select category</option>
                    {categories.map((c) => (
                        <option key={c._id} value={c._id}>
                            {c.name}
                        </option>
                    ))}
                </select>
                <input
                    className="input"
                    placeholder="Brand"
                    value={form.brand}
                    onChange={(e) =>
                        setForm({ ...form, brand: e.target.value })
                    }
                />
                <input
                    className="input"
                    placeholder="SKU"
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    required
                />
                <input
                    className="input"
                    placeholder="Price"
                    type="number"
                    value={form.price}
                    onChange={(e) =>
                        setForm({ ...form, price: e.target.value })
                    }
                    required
                />
                <input
                    className="input"
                    placeholder="Sale price (optional)"
                    type="number"
                    value={form.salePrice}
                    onChange={(e) =>
                        setForm({ ...form, salePrice: e.target.value })
                    }
                />
                <input
                    className="input"
                    placeholder="Stock"
                    type="number"
                    value={form.stock}
                    onChange={(e) =>
                        setForm({ ...form, stock: e.target.value })
                    }
                />

                <div className="form-field sm:col-span-2">
                    <label>Product images (uploaded to S3)</label>
                    <input
                        className="input"
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        multiple
                        onChange={handleImageUpload}
                        disabled={uploading}
                    />
                    {uploading && (
                        <p className="text-xs text-slate-400">Uploading…</p>
                    )}
                    {form.images.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-2">
                            {form.images.map((url) => (
                                <div
                                    key={url}
                                    className="group relative h-16 w-16 overflow-hidden rounded-lg border border-slate-200"
                                >
                                    <img
                                        src={url}
                                        alt=""
                                        className="h-full w-full object-cover"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(url)}
                                        className="absolute inset-0 hidden items-center justify-center gap-1 bg-black/50 text-xs font-semibold text-white group-hover:flex"
                                    >
                                        <X size={14} />
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <textarea
                    className="input sm:col-span-2"
                    rows={3}
                    placeholder="Description"
                    value={form.description}
                    onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                    }
                />
                <button
                    className="btn sm:col-span-2 flex items-center justify-center gap-1.5"
                    type="submit"
                    disabled={uploading}
                >
                    <Plus size={16} />
                    Add product
                </button>
            </form>
            {error && <p className="error-text mt-4">{error}</p>}

            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>SKU</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Status</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((p) => (
                        <tr key={p._id}>
                            <td>
                                {p.images?.[0] ? (
                                    <img
                                        src={p.images[0]}
                                        alt=""
                                        className="h-10 w-10 rounded-md object-cover"
                                    />
                                ) : (
                                    <div className="h-10 w-10 rounded-md bg-slate-100" />
                                )}
                            </td>
                            <td className="font-medium">{p.name}</td>
                            <td>{p.sku}</td>
                            <td>₹{p.price}</td>
                            <td>{p.stock}</td>
                            <td>
                                <span className={badgeClass(p.status)}>
                                    {p.status}
                                </span>
                            </td>
                            <td className="whitespace-nowrap">
                                {p.status !== 'published' && (
                                    <button
                                        className="btn secondary mr-2"
                                        onClick={() =>
                                            setStatus(p._id, 'published')
                                        }
                                    >
                                        Publish
                                    </button>
                                )}
                                <button
                                    className="btn secondary flex items-center gap-1.5"
                                    onClick={() => remove(p._id)}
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
