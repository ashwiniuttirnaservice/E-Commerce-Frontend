'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { PackageSearch, Search, SlidersHorizontal } from 'lucide-react';
import { api } from '../../lib/api';
import Input from '../../components/ui/Input';
import ProductTile from '../../components/home/ProductTile';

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
    const minPriceFromUrl = searchParams.get('minPrice') || '';
    const maxPriceFromUrl = searchParams.get('maxPrice') || '';
    const brandFromUrl = searchParams.get('brand') || '';
    const sortFromUrl = searchParams.get('sort') || '-createdAt';
    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(null);
    const [filters, setFilters] = useState({
        search: searchFromUrl,
        minPrice: minPriceFromUrl,
        maxPrice: maxPriceFromUrl,
        category: categoryFromUrl,
        brand: brandFromUrl,
        sort: sortFromUrl,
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
            minPrice: minPriceFromUrl,
            maxPrice: maxPriceFromUrl,
            brand: brandFromUrl,
            sort: sortFromUrl,
        };
        setFilters(next);
        load(next);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        categoryFromUrl,
        searchFromUrl,
        minPriceFromUrl,
        maxPriceFromUrl,
        brandFromUrl,
        sortFromUrl,
    ]);

    function clearFilters() {
        const next = {
            search: '',
            minPrice: '',
            maxPrice: '',
            category: '',
            brand: '',
            sort: '-createdAt',
        };
        setFilters(next);
        load(next);
    }

    const hasActiveFilters =
        filters.category ||
        filters.brand ||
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
                    {filters.brand && (
                        <span className="badge badge-gray">
                            Brand: {filters.brand}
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
                <div className="min-w-45 flex-1">
                    <Input
                        icon={Search}
                        clearable
                        placeholder="Search products"
                        value={filters.search}
                        onChange={(e) =>
                            setFilters({ ...filters, search: e.target.value })
                        }
                        className="rounded-xl border-slate-200 bg-slate-50 shadow-none transition-colors focus:bg-white focus:ring-4 focus:ring-brand-100"
                    />
                </div>
                <div className="w-32">
                    <Input
                        placeholder="Min price"
                        type="number"
                        value={filters.minPrice}
                        onChange={(e) =>
                            setFilters({
                                ...filters,
                                minPrice: e.target.value,
                            })
                        }
                        className="rounded-xl border-slate-200 bg-slate-50 shadow-none transition-colors focus:bg-white focus:ring-4 focus:ring-brand-100"
                    />
                </div>
                <div className="w-32">
                    <Input
                        placeholder="Max price"
                        type="number"
                        value={filters.maxPrice}
                        onChange={(e) =>
                            setFilters({
                                ...filters,
                                maxPrice: e.target.value,
                            })
                        }
                        className="rounded-xl border-slate-200 bg-slate-50 shadow-none transition-colors focus:bg-white focus:ring-4 focus:ring-brand-100"
                    />
                </div>
                <button className="btn flex items-center gap-1.5" type="submit">
                    <SlidersHorizontal size={16} />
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
                    <PackageSearch size={40} strokeWidth={1.5} />
                    <p>No products found. Try adjusting your filters.</p>
                </div>
            ) : (
                <div className="product-grid">
                    {items.map((p) => (
                        <ProductTile key={p._id} product={p} />
                    ))}
                </div>
            )}
        </div>
    );
}
