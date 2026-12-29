'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Full class names so Tailwind picks them up at build time.
const COLORS = [
    'bg-pastel-lilac',
    'bg-pastel-teal',
    'bg-pastel-green',
    'bg-pastel-pink',
];

const AUTOPLAY_MS = 4000;

/** Row of pastel cards, each with a title and a photo rising from the bottom. */
export default function CategoryShowcase({ cards }) {
    const scrollerRef = useRef(null);
    const [pages, setPages] = useState(1);
    const [page, setPage] = useState(0);
    const [paused, setPaused] = useState(false);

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
    }, [update, cards]);

    const goTo = useCallback(
        (target) => {
            const el = scrollerRef.current;
            if (!el || pages <= 1) return;
            const maxScroll = el.scrollWidth - el.clientWidth;
            el.scrollTo({
                left: (target / (pages - 1)) * maxScroll,
                behavior: 'smooth',
            });
        },
        [pages],
    );

    // Auto-advance, looping back to the start; paused on hover/touch so it
    // doesn't yank the row away while someone's reading or about to click.
    useEffect(() => {
        if (pages <= 1 || paused) return;
        const timer = setInterval(() => {
            setPage((current) => {
                const next = current >= pages - 1 ? 0 : current + 1;
                goTo(next);
                return next;
            });
        }, AUTOPLAY_MS);
        return () => clearInterval(timer);
    }, [pages, paused, goTo]);

    if (!cards.length) return null;

    const arrowClass =
        'absolute top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-brand-600 text-white shadow-lg transition hover:bg-brand-700';

    return (
        <section
            aria-label="Shop by category"
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            <div
                ref={scrollerRef}
                onScroll={update}
                className="no-scrollbar flex snap-x snap-mandatory justify-center-safe gap-3 overflow-x-auto sm:gap-5"
            >
                {cards.map((card, i) => (
                    <Link
                        key={card.href}
                        href={card.href}
                        className={`wave-bg group flex w-[calc(50%-0.375rem)] shrink-0 snap-start flex-col overflow-hidden rounded-3xl shadow-md transition hover:-translate-y-1 hover:shadow-xl sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)] ${COLORS[i % COLORS.length]}`}
                    >
                        <h2 className="px-4 pt-4 text-lg sm:px-5 sm:text-2xl">
                            {card.title}
                        </h2>
                        <div className="mx-auto mt-4 aspect-square w-[78%] overflow-hidden rounded-t-full bg-white/50">
                            {card.image && (
                                <img
                                    src={card.image}
                                    alt=""
                                    loading="lazy"
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                />
                            )}
                        </div>
                    </Link>
                ))}
            </div>
            {page > 0 && (
                <button
                    type="button"
                    onClick={() => goTo(page - 1)}
                    aria-label="Scroll categories left"
                    className={`${arrowClass} -left-3`}
                >
                    <ChevronLeft size={20} />
                </button>
            )}
            {page < pages - 1 && (
                <button
                    type="button"
                    onClick={() => goTo(page + 1)}
                    aria-label="Scroll categories right"
                    className={`${arrowClass} -right-3`}
                >
                    <ChevronRight size={20} />
                </button>
            )}
        </section>
    );
}
