'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

/**
 * Full-screen image viewer, rendered via a portal straight onto
 * document.body — so it always sits above the caller's stacking context
 * (no ancestor `overflow: hidden`/`z-index`/`transform` can clip or bury
 * it, unlike an absolutely/fixed-positioned div nested inside the
 * component tree). Closes on backdrop click, the X button, or Escape;
 * locks page scroll while open.
 *
 * Ported from gdp-progessive-web's src/components/common/ImageModal.jsx.
 *
 * @param {{ src: string, alt?: string, onClose: () => void }} props
 */
export default function ImageModal({ src, alt = '', onClose }) {
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [onClose]);

    return createPortal(
        <div
            className="fixed inset-0 z-100 flex cursor-zoom-out items-center justify-center bg-black/90 p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
        >
            <button
                type="button"
                onClick={(e) => {
                    e.stopPropagation();
                    onClose();
                }}
                aria-label="Close"
                className="absolute right-4 top-4 cursor-pointer rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white"
            >
                <X className="h-6 w-6" strokeWidth={2} />
            </button>

            <img
                src={src}
                alt={alt}
                onClick={(e) => e.stopPropagation()}
                className="max-h-full max-w-full cursor-default object-contain"
            />
        </div>,
        document.body,
    );
}
