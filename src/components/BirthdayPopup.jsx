'use client';

import { useEffect, useRef, useState } from 'react';
import { Great_Vibes } from 'next/font/google';
import Image from 'next/image';
import { X } from 'lucide-react';
import birthdayPhoto from '../assets/birthday-photo.webp';

const greatVibes = Great_Vibes({
    subsets: ['latin'],
    weight: '400',
    display: 'swap',
});

const BIRTHDAY = {
    name: 'Mr. Prashant Patankar',
    message:
        'May your day be filled with joy, and the year ahead with good health, happiness and success.',
};

const VISIBLE_MS = 5000;
const FADE_MS = 300;

const CONFETTI_COLORS = ['#fde047', '#ffffff', '#ffab8f', '#f79aab'];

// Fixed values, not random ones, so server and client markup match.
const CONFETTI = Array.from({ length: 24 }, (_, i) => ({
    left: `${(i * 37 + 5) % 100}%`,
    backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    animationDelay: `${((i * 7) % 24) / 10}s`,
    animationDuration: `${2.6 + ((i * 5) % 9) / 5}s`,
}));

function Balloon({ color, className }) {
    return (
        <svg viewBox="0 0 40 90" className={className} fill="none">
            <path d="M20 50c-5 14 6 22 0 38" stroke="#fff" opacity=".5" />
            <path d="m20 46-4 6h8z" fill={color} />
            <ellipse cx="20" cy="24" rx="17" ry="23" fill={color} />
            <ellipse
                cx="13"
                cy="15"
                rx="4"
                ry="7"
                fill="#fff"
                opacity=".45"
                transform="rotate(20 13 15)"
            />
        </svg>
    );
}

/**
 * Birthday greeting shown once per page load. It opens when the photo has
 * loaded, so the full VISIBLE_MS is spent with the photo on screen.
 */
export default function BirthdayPopup() {
    // waiting -> open -> closing -> closed
    const [phase, setPhase] = useState('waiting');
    const dialogRef = useRef(null);

    const show = () => setPhase((p) => (p === 'waiting' ? 'open' : p));
    const close = () => setPhase('closing');

    useEffect(() => {
        if (phase === 'closing') {
            const timer = setTimeout(() => setPhase('closed'), FADE_MS);
            return () => clearTimeout(timer);
        }
        if (phase !== 'open') return;

        const timer = setTimeout(close, VISIBLE_MS);
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') close();
        };
        window.addEventListener('keydown', handleKeyDown);

        const previousFocus = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        dialogRef.current?.focus({ preventScroll: true });
        document.body.style.overflow = 'hidden';

        return () => {
            clearTimeout(timer);
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = previousOverflow;
            previousFocus?.focus?.({ preventScroll: true });
        };
    }, [phase]);

    if (phase === 'closed') return null;
    const isOpen = phase === 'open';

    return (
        <div
            className={`fixed inset-0 z-100 flex items-center justify-center bg-black/70 p-4 transition-opacity duration-300 ${
                isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
            } ${phase === 'waiting' ? 'invisible' : ''}`}
            onClick={close}
        >
            <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="birthday-title birthday-name"
                tabIndex={-1}
                onClick={(e) => e.stopPropagation()}
                className={`relative w-full max-w-[min(34rem,72vh)] short:max-w-[min(38rem,150vh)] overflow-hidden rounded-3xl bg-white shadow-2xl outline-none transition-transform duration-300 ${
                    isOpen ? 'scale-100' : 'scale-95'
                }`}
            >
                <button
                    type="button"
                    onClick={close}
                    aria-label="Close"
                    className="absolute right-3 top-3 z-10 cursor-pointer rounded-full bg-black/25 p-2 text-white transition hover:bg-black/45"
                >
                    <X size={18} strokeWidth={2} />
                </button>

                <div className="short:flex short:items-center">
                    <div className="birthday-backdrop relative aspect-4/3 overflow-hidden short:w-[55%] short:shrink-0">
                        <div aria-hidden="true">
                            <Balloon
                                color="#fde047"
                                className="absolute left-[3%] top-[42%] w-[9%]"
                            />
                            <Balloon
                                color="#ff8b6c"
                                className="absolute left-[13%] top-[49%] w-[7%]"
                            />
                            <Balloon
                                color="#fde047"
                                className="absolute right-[4%] top-[24%] w-[8%]"
                            />
                        </div>

                        <Image
                            src={birthdayPhoto}
                            alt=""
                            sizes="(max-width: 576px) 92vw, 544px"
                            loading="eager"
                            quality={75}
                            onLoad={show}
                            onError={show}
                            className="absolute bottom-0 left-[3%] h-auto w-[94%] drop-shadow-[0_6px_18px_rgba(0,0,0,0.35)]"
                        />

                        <p
                            id="birthday-title"
                            className={`${greatVibes.className} absolute left-[6%] top-[7%] text-[clamp(2.5rem,min(13vw,9.5vh),4.75rem)] leading-[0.95] text-sun drop-shadow-md`}
                        >
                            Happy
                            <br />
                            Birthday
                        </p>

                        {isOpen && (
                            <div aria-hidden="true">
                                {CONFETTI.map((style, i) => (
                                    <span
                                        key={i}
                                        className="birthday-confetti"
                                        style={style}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="px-6 pb-6 pt-5 text-center">
                        <p
                            id="birthday-name"
                            className="font-display text-2xl font-bold text-brand-700 sm:text-3xl short:text-2xl"
                        >
                            {BIRTHDAY.name}
                        </p>
                        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base short:text-sm">
                            {BIRTHDAY.message}
                        </p>
                    </div>
                </div>

                {isOpen && (
                    <div
                        aria-hidden="true"
                        className="birthday-timer absolute inset-x-0 bottom-0 h-1 bg-brand-600"
                        style={{ animationDuration: `${VISIBLE_MS}ms` }}
                    />
                )}
            </div>
        </div>
    );
}
