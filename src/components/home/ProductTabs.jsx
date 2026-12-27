'use client';

import { useState } from 'react';
import ProductScroller from './ProductScroller';

/** "Top picks": one row of products with tabs to switch the collection. */
export default function ProductTabs({ title, tabs }) {
    const [activeId, setActiveId] = useState(tabs[0]?.id);
    const active = tabs.find((t) => t.id === activeId) || tabs[0];
    if (!active) return null;

    return (
        <section id="new-arrivals" aria-labelledby="picks-title">
            <h2 id="picks-title" className="text-center sm:text-3xl">
                {title}
            </h2>
            <div className="no-scrollbar mb-4 mt-3 flex justify-center-safe gap-2 overflow-x-auto sm:gap-5">
                {tabs.map((t) => (
                    <button
                        key={t.id}
                        type="button"
                        aria-pressed={t.id === active.id}
                        onClick={() => setActiveId(t.id)}
                        className={`shrink-0 cursor-pointer whitespace-nowrap border-b-2 px-3 py-2.5 text-sm transition ${
                            t.id === active.id
                                ? 'border-brand-500 font-medium text-brand-600'
                                : 'border-transparent text-slate-700 hover:text-brand-600'
                        }`}
                    >
                        {t.label}
                    </button>
                ))}
            </div>
            <ProductScroller
                key={active.id}
                products={active.products}
                label={active.label}
            />
        </section>
    );
}
