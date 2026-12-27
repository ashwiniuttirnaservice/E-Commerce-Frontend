'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductTile from './ProductTile';

/**
 * Swipeable row of product cards. Arrows (desktop) and page dots appear
 * only when there is more to scroll.
 */
export default function ProductScroller({ products, label }) {
    const scrollerRef = useRef(null);
    const [pages, setPages] = useState(1);
    const [page, setPage] = useState(0);

    const update = useCallback(() => {
        const el = scrollerRef.current;
        if (!el || !el.clientWidth) return;
        const maxScroll = el.scrollWidth - el.clientWidth;
        const count =
            maxScroll > 4 ? Math.ceil(el.scrollWidth / el.clientWidth) : 1;
        setPages(count);
        setPage(
            count > 1
                ? Math.round((el.scrollLeft / maxScroll) * (count - 1))
                : 0,
        );
    }, []);

    useEffect(() => {
        update();
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, [update, products]);

    function goTo(target) {
        const el = scrollerRef.current;
        const maxScroll = el.scrollWidth - el.clientWidth;
        el.scrollTo({
            left: (target / (pages - 1)) * maxScroll,
            behavior: 'smooth',
        });
    }

    const arrowClass =
        'absolute top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-brand-600 text-white shadow-lg transition hover:bg-brand-700 md:flex';

    return (
        <div>
            <div className="relative">
                <div
                    ref={scrollerRef}
                    onScroll={update}
                    className="no-scrollbar flex snap-x snap-mandatory justify-center-safe gap-4 overflow-x-auto px-1 py-2"
                >
                    {products.map((p) => (
                        <div
                            key={p._id}
                            className="w-44 shrink-0 snap-start sm:w-56 lg:w-[calc((100%-3.5rem)/4.25)]"
                        >
                            <ProductTile product={p} />
                        </div>
                    ))}
                </div>
                {page > 0 && (
                    <button
                        type="button"
                        onClick={() => goTo(page - 1)}
                        aria-label={`Scroll ${label} left`}
                        className={`${arrowClass} -left-3`}
                    >
                        <ChevronLeft size={20} />
                    </button>
                )}
                {page < pages - 1 && (
                    <button
                        type="button"
                        onClick={() => goTo(page + 1)}
                        aria-label={`Scroll ${label} right`}
                        className={`${arrowClass} -right-3`}
                    >
                        <ChevronRight size={20} />
                    </button>
                )}
            </div>

            {pages > 1 && (
                <div
                    aria-hidden="true"
                    className="mt-5 flex justify-center gap-2"
                >
                    {Array.from({ length: pages }, (_, i) => (
                        <span
                            key={i}
                            className={`h-1.5 rounded-full transition-all ${
                                i === page
                                    ? 'w-6 bg-brand-500'
                                    : 'w-1.5 bg-brand-200'
                            }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
