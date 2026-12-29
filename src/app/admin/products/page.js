'use client';

import { useEffect, useState } from 'react';
import {
    ExternalLink,
    Eye,
    EyeOff,
    Pencil,
    Plus,
    Search,
    Trash2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import ProductForm from '../../../components/admin/ProductForm';
import { api } from '../../../lib/api';
import { effectivePrice, formatPrice } from '../../../lib/format';
import { badgeClass } from '../../../lib/status';

const LOW_STOCK_THRESHOLD = 5;

const actionBtn =
    'flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg transition disabled:cursor-not-allowed disabled:opacity-50';
const editBtn = `${actionBtn} bg-blue-50 text-blue-700 hover:bg-blue-100`;
const toggleBtn = `${actionBtn} bg-amber-50 text-amber-700 hover:bg-amber-100`;
const viewBtn = `${actionBtn} bg-emerald-50 text-emerald-700 hover:bg-emerald-100`;
const deleteBtn = `${actionBtn} bg-rose-50 text-rose-700 hover:bg-rose-100`;

function StockCell({ stock }) {
    if (stock <= 0) {
        return <span className="font-semibold text-sale">Out of stock</span>;
    }
    if (stock <= LOW_STOCK_THRESHOLD) {
        return (
            <span className="font-semibold text-accent-700">{stock} left</span>
        );
    }
    return stock;
}

function PriceCell({ product }) {
    const price = effectivePrice(product);
    return (
        <>
            <span className="font-medium">{formatPrice(price)}</span>
            {price < product.price && (
                <span className="block text-xs text-slate-500 line-through">
                    {formatPrice(product.price)}
                </span>
            )}
        </>
    );
}

export default function AdminProductsPage() {
    const [products, setProducts] = useState(null);
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState('');
    // null = list, 'new' = create form, otherwise the product being edited
    const [editing, setEditing] = useState(null);
    const [deleting, setDeleting] = useState(null);
    const [busy, setBusy] = useState(false);
    const [filters, setFilters] = useState({
        search: '',
        status: '',
        categoryId: '',
        stock: '',
    });

    async function load() {
        try {
            const [items, cats] = await Promise.all([
                api.get('/admin/products'),
                api.get('/admin/categories'),
            ]);
            setProducts(items);
            setCategories(cats);
            setError('');
        } catch (err) {
            setError(err.message);
        }
    }

    useEffect(() => {
        load();
    }, []);

    async function run(action, message) {
        setBusy(true);
        try {
            await action();
            toast.success(message);
            await load();
        } catch (err) {
            toast.error(err.message);
        } finally {
            setBusy(false);
        }
    }

    function togglePublished(p) {
        const publish = p.status !== 'published';
        run(
            () =>
                api.patch(`/admin/products/${p._id}`, {
                    status: publish ? 'published' : 'draft',
                }),
            publish ? `${p.name} is now in the store` : `${p.name} is hidden`,
        );
    }

    async function confirmDelete() {
        await run(
            () => api.delete(`/admin/products/${deleting._id}`),
            `${deleting.name} deleted`,
        );
        setDeleting(null);
    }

    if (editing) {
        return (
            <ProductForm
                product={editing === 'new' ? null : editing}
                categories={categories}
                onCancel={() => setEditing(null)}
                onSaved={() => {
                    setEditing(null);
                    load();
                }}
            />
        );
    }

    const categoryNames = new Map(categories.map((c) => [c._id, c.name]));
    const search = filters.search.trim().toLowerCase();
    const visible = (products || []).filter(
        (p) =>
            (!search ||
                [p.name, p.sku, p.brand].some((v) =>
                    v?.toLowerCase().includes(search),
                )) &&
            (!filters.status || p.status === filters.status) &&
            (!filters.categoryId || p.categoryId === filters.categoryId) &&
            (!filters.stock || p.stock <= LOW_STOCK_THRESHOLD),
    );
    const bindFilter = (name) => ({
        value: filters[name],
        onChange: (e) => setFilters({ ...filters, [name]: e.target.value }),
    });

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h1>
                    Products{' '}
                    {products && (
                        <span className="font-sans text-lg font-normal text-slate-500">
                            ({products.length})
                        </span>
                    )}
                </h1>
                <button
                    type="button"
                    className="btn"
                    onClick={() => setEditing('new')}
                >
                    <Plus size={16} /> Add product
                </button>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr]">
                <div className="relative">
                    <Search
                        size={16}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                        type="search"
                        className="input w-full pl-9"
                        placeholder="Search name, SKU or brand"
                        aria-label="Search products"
                        {...bindFilter('search')}
                    />
                </div>
                <select
                    className="input"
                    aria-label="Filter by status"
                    {...bindFilter('status')}
                >
                    <option value="">All statuses</option>
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="archived">Archived</option>
                </select>
                <select
                    className="input"
                    aria-label="Filter by category"
                    {...bindFilter('categoryId')}
                >
                    <option value="">All categories</option>
                    {categories.map((c) => (
                        <option key={c._id} value={c._id}>
                            {c.name}
                        </option>
                    ))}
                </select>
                <select
                    className="input"
                    aria-label="Filter by stock"
                    {...bindFilter('stock')}
                >
                    <option value="">Any stock</option>
                    <option value="low">Low or out of stock</option>
                </select>
            </div>

            {error && (
                <p role="alert" className="error-text mt-4">
                    {error}
                </p>
            )}
            {!products && !error && (
                <p className="mt-6 text-slate-500">Loading…</p>
            )}

            {products && visible.length === 0 && (
                <p className="mt-6 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
                    {products.length === 0
                        ? 'No products yet. Add your first one.'
                        : 'No products match these filters.'}
                </p>
            )}

            {visible.length > 0 && (
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th className="max-xl:hidden">Category</th>
                            <th className="max-lg:hidden">Price</th>
                            <th className="max-lg:hidden">Stock</th>
                            <th className="max-lg:hidden">Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {visible.map((p) => (
                            <tr key={p._id}>
                                <td>
                                    <div className="flex items-center gap-3">
                                        {p.images?.[0] ? (
                                            <img
                                                src={p.images[0]}
                                                alt=""
                                                className="h-12 w-12 shrink-0 rounded-md object-cover"
                                            />
                                        ) : (
                                            <div className="h-12 w-12 shrink-0 rounded-md bg-slate-100" />
                                        )}
                                        <div className="min-w-0">
                                            <button
                                                type="button"
                                                onClick={() => setEditing(p)}
                                                className="cursor-pointer text-left font-medium wrap-anywhere text-slate-900 hover:text-brand-700"
                                            >
                                                {p.name}
                                            </button>
                                            <p className="text-xs wrap-anywhere text-slate-500">
                                                {p.sku}
                                                {p.variants?.length > 0 &&
                                                    ` · ${p.variants.length} option${p.variants.length === 1 ? '' : 's'}`}
                                            </p>
                                            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs lg:hidden">
                                                <span>
                                                    {formatPrice(
                                                        effectivePrice(p),
                                                    )}
                                                </span>
                                                <span>
                                                    Stock:{' '}
                                                    <StockCell
                                                        stock={p.stock}
                                                    />
                                                </span>
                                                <span
                                                    className={badgeClass(
                                                        p.status,
                                                    )}
                                                >
                                                    {p.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td className="max-xl:hidden">
                                    {categoryNames.get(p.categoryId) || (
                                        <span className="font-semibold text-sale">
                                            No category
                                        </span>
                                    )}
                                </td>
                                <td className="max-lg:hidden">
                                    <PriceCell product={p} />
                                </td>
                                <td className="max-lg:hidden">
                                    <StockCell stock={p.stock} />
                                </td>
                                <td className="max-lg:hidden">
                                    <span className={badgeClass(p.status)}>
                                        {p.status}
                                    </span>
                                </td>
                                <td>
                                    <div className="flex flex-wrap justify-end gap-2">
                                        <button
                                            type="button"
                                            className={editBtn}
                                            onClick={() => setEditing(p)}
                                            aria-label={`Edit ${p.name}`}
                                            title="Edit"
                                        >
                                            <Pencil size={16} />
                                        </button>
                                        <button
                                            type="button"
                                            className={toggleBtn}
                                            onClick={() => togglePublished(p)}
                                            disabled={busy}
                                            aria-label={
                                                p.status === 'published'
                                                    ? `Hide ${p.name} from the store`
                                                    : `Publish ${p.name}`
                                            }
                                            title={
                                                p.status === 'published'
                                                    ? 'Hide from store'
                                                    : 'Publish'
                                            }
                                        >
                                            {p.status === 'published' ? (
                                                <EyeOff size={16} />
                                            ) : (
                                                <Eye size={16} />
                                            )}
                                        </button>
                                        {p.status === 'published' && (
                                            <a
                                                href={`/products/${p.slug}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={viewBtn}
                                                aria-label={`View ${p.name} in the store`}
                                                title="View in store"
                                            >
                                                <ExternalLink size={16} />
                                            </a>
                                        )}
                                        <button
                                            type="button"
                                            className={deleteBtn}
                                            onClick={() => setDeleting(p)}
                                            aria-label={`Delete ${p.name}`}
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
            )}

            {deleting && (
                <ConfirmDialog
                    title={`Delete ${deleting.name}?`}
                    message="This cannot be undone. The product also leaves customers' carts. To only hide it from the store, cancel and use “Hide from store”."
                    busy={busy}
                    onConfirm={confirmDelete}
                    onCancel={() => setDeleting(null)}
                />
            )}
        </div>
    );
}
