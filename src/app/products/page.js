'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { api } from '../../lib/api';

export default function ProductsPage() {
    return (
        <Suspense fallback={<p className="text-slate-500">Loading...</p>}>
            <ProductsPageInner />
        </Suspense>
    );
}

function ProductsPageInner() {
    const searchParams = useSearchParams();
    const categoryFromUrl = searchParams.get('category') || '';
    const searchFromUrl = searchParams.get('search') || '';
    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(null);
    const [filters, setFilters] = useState({
        search: searchFromUrl,
        minPrice: '',
        maxPrice: '',
        category: categoryFromUrl,
        sort: '-createdAt',
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    async function load(f = filters) {
        setLoading(true);
        setError('');
        try {
            const query = new URLSearchParams(
                Object.fromEntries(
                    Object.entries(f).filter(([, v]) => v !== ''),
                ),
            ).toString();
            const data = await api.get(`/products${query ? `?${query}` : ''}`);
            setItems(data.items || []);
            setTotal(data.total ?? (data.items || []).length);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        const next = {
            ...filters,
            category: categoryFromUrl,
            search: searchFromUrl,
        };
        setFilters(next);
        load(next);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [categoryFromUrl, searchFromUrl]);

    function clearFilters() {
        const next = {
            search: '',
            minPrice: '',
            maxPrice: '',
            category: '',
            sort: '-createdAt',
        };
        setFilters(next);
        load(next);
    }

    const hasActiveFilters =
        filters.category ||
        filters.search ||
        filters.minPrice ||
        filters.maxPrice;

    return (
        <div>
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1>Products</h1>
                    {total !== null && !loading && (
                        <p className="mt-1 text-sm text-slate-500">
                            {total} product{total === 1 ? '' : 's'} found
                        </p>
                    )}
                </div>
                <select
                    className="input w-auto"
                    value={filters.sort}
                    onChange={(e) => {
                        const next = { ...filters, sort: e.target.value };
                        setFilters(next);
                        load(next);
                    }}
                >
                    <option value="-createdAt">Newest first</option>
                    <option value="price">Price: low to high</option>
                    <option value="-price">Price: high to low</option>
                </select>
            </div>

            {hasActiveFilters && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                    {filters.category && (
                        <span className="badge badge-yellow">
                            Category filter active
                        </span>
                    )}
                    {filters.search && (
                        <span className="badge badge-gray">
                            Search: "{filters.search}"
                        </span>
                    )}
                    <button
                        className="text-xs font-semibold text-brand-600 hover:underline"
                        onClick={clearFilters}
                    >
                        Clear all filters
                    </button>
                </div>
            )}

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    load();
                }}
                className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
                <div className="relative min-w-45 flex-1">
                    <input
                        className="input w-full pl-9"
                        placeholder="Search products"
                        value={filters.search}
                        onChange={(e) =>
                            setFilters({ ...filters, search: e.target.value })
                        }
                    />
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                        <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="11" cy="11" r="7" />
                            <path d="M21 21l-4.3-4.3" />
                        </svg>
                    </span>
                </div>
                <input
                    className="input w-32"
                    placeholder="Min price"
                    type="number"
                    value={filters.minPrice}
                    onChange={(e) =>
                        setFilters({ ...filters, minPrice: e.target.value })
                    }
                />
                <input
                    className="input w-32"
                    placeholder="Max price"
                    type="number"
                    value={filters.maxPrice}
                    onChange={(e) =>
                        setFilters({ ...filters, maxPrice: e.target.value })
                    }
                />
                <button className="btn" type="submit">
                    Filter
                </button>
            </form>

            {error && <p className="error-text mt-4">{error}</p>}
            {loading ? (
                <div className="product-grid">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div
                            key={i}
                            className="animate-pulse rounded-2xl border border-slate-200 bg-white p-3"
                        >
                            <div className="aspect-square w-full rounded-xl bg-slate-100" />
                            <div className="mt-3 h-4 w-3/4 rounded bg-slate-100" />
                            <div className="mt-2 h-4 w-1/3 rounded bg-slate-100" />
                        </div>
                    ))}
                </div>
            ) : items.length === 0 ? (
                <div className="mt-6 flex flex-col items-center gap-3 rounded-xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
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
                        <circle cx="11" cy="11" r="7" />
                        <path d="M21 21l-4.3-4.3" />
                    </svg>
                    <p>No products found. Try adjusting your filters.</p>
                </div>
            ) : (
                <div className="product-grid">
                    {items.map((p) => {
                        const discount = p.salePrice
                            ? Math.round(100 - (p.salePrice / p.price) * 100)
                            : 0;
                        return (
                            <Link
                                key={p._id}
                                href={`/products/${p.slug}`}
                                className="product-card group relative"
                            >
                                {discount > 0 && (
                                    <span className="absolute left-5 top-5 z-10 rounded-full bg-rose-600 px-2 py-0.5 text-xs font-bold text-white">
                                        -{discount}%
                                    </span>
                                )}
                                <img src={p.images?.[0] || ''} alt={p.name} />
                                <h3>{p.name}</h3>
                                <div className="price">
                                    {p.salePrice ? (
                                        <>
                                            <span className="sale">
                                                ₹{p.salePrice}
                                            </span>
                                            <span className="original">
                                                ₹{p.price}
                                            </span>
                                        </>
                                    ) : (
                                        <span>₹{p.price}</span>
                                    )}
                                </div>
                            </Link>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
