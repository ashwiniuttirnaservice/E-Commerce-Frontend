'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
    BadgePercent,
    Banknote,
    ChevronLeft,
    ChevronRight,
    Gift,
    ShieldCheck,
    Sparkles,
    Truck,
    Zap,
} from 'lucide-react';

const AUTOPLAY_MS = 5000;

// Slide config is plain data (it crosses the server/client boundary), so icons are named.
const SLIDE_ICONS = {
    BadgePercent,
    Banknote,
    Gift,
    ShieldCheck,
    Sparkles,
    Truck,
    Zap,
};

const THEMES = {
    brand: 'from-[#f0a3a8] via-[#d9626f] to-[#a92f45]',
    dark: 'from-[#5b2140] via-[#7d1f4b] to-[#3d1230]',
    accent: 'from-[#e8927c] via-[#c9503f] to-[#8f2a2a]',
    sky: 'from-[#6f9fc0] via-[#3f6f94] to-[#24475f]',
};

/** Product photos (or an image/icon) standing on a round podium. */
function BannerArt({ slide }) {
    const Icon = SLIDE_ICONS[slide.icon];
    const photos = slide.images || [];

    return (
        <div className="relative flex h-40 w-full max-w-lg items-end justify-center gap-3 pb-6 sm:h-56 sm:gap-5 md:h-80 md:pb-10">
            <div className="absolute inset-x-0 bottom-0 h-14 rounded-[50%] border-b-8 border-brand-900 bg-brand-700 shadow-2xl ring-2 ring-white/40 md:h-24" />
            {photos.length > 0 ? (
                photos.map((src, i) => (
                    <img
                        key={src}
                        src={src}
                        alt=""
                        className={`relative rounded-2xl border-4 border-white object-cover shadow-2xl ${
                            i === 0 ? 'h-full w-[42%]' : 'h-[78%] w-[34%]'
                        }`}
                    />
                ))
            ) : slide.image ? (
                <img
                    src={slide.image}
                    alt=""
                    className="relative h-full object-contain drop-shadow-2xl"
                />
            ) : (
                Icon && (
                    <Icon
                        strokeWidth={1}
                        className="relative h-full w-auto text-white drop-shadow-xl"
                    />
                )
            )}
        </div>
    );
}

/**
 * Full-width banner carousel showing one slide at a time. Native horizontal scroll with snap,
 * so swipe and trackpad just work; arrows and autoplay scroll one banner
 * at a time. Autoplay pauses on hover/focus and for reduced motion.
 */
export default function HeroCarousel({ slides }) {
    const trackRef = useRef(null);
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);
    const count = slides.length;

    const scrollToIndex = useCallback((i) => {
        const track = trackRef.current;
        if (!track) return;
        const maxScroll = track.scrollWidth - track.clientWidth;
        const item = track.children[i];
        // Past the last banner, or already scrolled to the end: wrap to the start.
        if (!item || track.scrollLeft >= maxScroll - 4) {
            track.scrollTo({ left: 0, behavior: 'smooth' });
            return;
        }
        const target = item.offsetLeft - track.offsetLeft;
        track.scrollTo({
            left: Math.min(target, maxScroll),
            behavior: 'smooth',
        });
    }, []);

    // Keep `index` in sync with manual swipes/scrolls.
    function onScroll() {
        const track = trackRef.current;
        const first = track?.children[0];
        if (!first) return;
        const step = first.getBoundingClientRect().width;
        const atEnd =
            track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
        setIndex(atEnd ? count - 1 : Math.round(track.scrollLeft / step));
    }

    useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(query.matches);
        const onChange = (e) => setReducedMotion(e.matches);
        query.addEventListener('change', onChange);
        return () => query.removeEventListener('change', onChange);
    }, []);

    useEffect(() => {
        if (paused || reducedMotion || count < 2) return undefined;
        const id = setTimeout(() => scrollToIndex(index + 1), AUTOPLAY_MS);
        return () => clearTimeout(id);
    }, [index, paused, reducedMotion, count, scrollToIndex]);

    if (!count) return null;

    return (
        <section
            aria-roledescription="carousel"
            aria-label="Featured offers"
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
        >
            <div
                ref={trackRef}
                onScroll={onScroll}
                className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto scroll-smooth"
            >
                {slides.map((slide, i) => (
                    <div
                        key={slide.id}
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${i + 1} of ${count}`}
                        className={`w-full shrink-0 snap-start bg-linear-to-br text-white ${
                            THEMES[slide.theme] || THEMES.brand
                        }`}
                    >
                        <div className="mx-auto grid h-full max-w-7xl items-center justify-items-center gap-6 px-5 pb-14 pt-8 md:grid-cols-2 md:gap-12 md:px-16 md:py-16">
                            <BannerArt slide={slide} />
                            <div className="text-center">
                                {slide.eyebrow && (
                                    <p className="font-display text-xl font-semibold italic text-sun md:text-3xl">
                                        {slide.eyebrow}
                                    </p>
                                )}
                                <h2 className="mt-2 font-sans text-3xl font-bold leading-tight text-white md:text-5xl">
                                    {slide.title}
                                </h2>
                                {slide.subtitle && (
                                    <p className="mx-auto mt-3 max-w-md text-sm text-white md:text-lg">
                                        {slide.subtitle}
                                    </p>
                                )}
                                {slide.cta && (
                                    <Link
                                        href={slide.cta.href}
                                        className="mt-6 inline-block rounded-full bg-sun px-8 py-3 text-sm font-bold uppercase text-slate-900 shadow-lg transition hover:bg-white md:text-base"
                                    >
                                        {slide.cta.label}
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {count > 1 && (
                <>
                    {index > 0 && (
                        <button
                            type="button"
                            onClick={() =>
                                scrollToIndex(Math.max(0, index - 1))
                            }
                            aria-label="Previous banner"
                            className="absolute left-0 top-1/2 hidden h-14 w-9 -translate-y-1/2 items-center justify-center rounded-r-lg bg-white/95 text-slate-800 shadow-md transition hover:bg-white md:flex"
                        >
                            <ChevronLeft size={20} />
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={() => scrollToIndex(index + 1)}
                        aria-label="Next banner"
                        className="absolute right-0 top-1/2 hidden h-14 w-9 -translate-y-1/2 items-center justify-center rounded-l-lg bg-white/95 text-slate-800 shadow-md transition hover:bg-white md:flex"
                    >
                        <ChevronRight size={20} />
                    </button>

                    <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1">
                        {slides.map((slide, i) => (
                            <button
                                key={slide.id}
                                type="button"
                                onClick={() => scrollToIndex(i)}
                                aria-label={`Go to banner ${i + 1}`}
                                aria-current={i === index}
                                className={`h-6 w-10 cursor-pointer bg-clip-content py-[11px] transition ${
                                    i === index
                                        ? 'bg-sun'
                                        : 'bg-white/60 hover:bg-white'
                                }`}
                            />
                        ))}
                    </div>
                </>
            )}
        </section>
    );
}
