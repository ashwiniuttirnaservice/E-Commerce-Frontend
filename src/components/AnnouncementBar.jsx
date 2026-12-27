'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const ROTATE_MS = 5000;

/** Crimson strip above the header that cycles through short messages. */
export default function AnnouncementBar({ messages }) {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const count = messages.length;

    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (paused || count < 2 || reduced.matches) return undefined;
        const id = setTimeout(() => setIndex((index + 1) % count), ROTATE_MS);
        return () => clearTimeout(id);
    }, [index, paused, count]);

    if (!count) return null;
    const message = messages[index];
    const arrowClass =
        'flex h-9 w-9 cursor-pointer items-center justify-center text-white/90 hover:text-white';

    return (
        <section
            aria-label="Store announcements"
            className="bg-header text-white"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
        >
            <div className="mx-auto flex h-9 max-w-xl items-center justify-between px-2">
                <button
                    type="button"
                    onClick={() => setIndex((index - 1 + count) % count)}
                    aria-label="Previous announcement"
                    className={arrowClass}
                >
                    <ArrowLeft size={14} />
                </button>
                <Link
                    href={message.href}
                    className="truncate text-xs font-medium hover:underline sm:text-sm"
                >
                    {message.text}
                </Link>
                <button
                    type="button"
                    onClick={() => setIndex((index + 1) % count)}
                    aria-label="Next announcement"
                    className={arrowClass}
                >
                    <ArrowRight size={14} />
                </button>
            </div>
        </section>
    );
}
