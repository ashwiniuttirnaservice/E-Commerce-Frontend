'use client';

import { useEffect, useState } from 'react';
import { ImageOff, RotateCw } from 'lucide-react';
import ImageModal from './ImageModal';

const DEFAULT_FALLBACK = (
    <div className="flex h-full w-full items-center justify-center text-slate-300">
        <ImageOff size={24} strokeWidth={1.5} />
    </div>
);

function cx(...parts) {
    return parts.filter(Boolean).join(' ');
}

/**
 * @typedef {Object} ImageProps
 * @property {string | null | undefined} src
 * @property {string} alt
 * @property {import("react").ReactNode} [fallback] default: a generic "no image" icon
 * @property {number | string} [width]
 * @property {number | string} [height]
 * @property {string} [aspectRatio]
 * @property {boolean} [lazy] default: true
 * @property {boolean} [zoomable] default: false — tap to open full-screen ImageModal
 * @property {string} [className] container classes
 * @property {string} [imgClassName] <img> classes
 * @property {import("react").CSSProperties} [style]
 * @property {(e: Event) => void} [onLoad]
 * @property {(e: Event) => void} [onError]
 */

/**
 * <img> wrapper: loading skeleton, error state with retry, lazy
 * loading, optional zoom-on-click. For any already-resolved `src`
 * (bundled/local assets, absolute URLs, data:/blob: URIs).
 *
 * Adapted from gdp-progessive-web's src/components/common/Image.jsx —
 * dropped its `cn` (tailwind-merge/clsx) and bundled placeholder-image
 * dependencies to avoid adding new packages/assets to this project.
 *
 * @param {ImageProps} props
 */
export default function Image({
    src,
    alt = '',
    fallback = DEFAULT_FALLBACK,
    width,
    height,
    aspectRatio,
    lazy = true,
    zoomable = false,
    className = '',
    imgClassName = '',
    style,
    onLoad,
    onError,
    ...rest
}) {
    const [status, setStatus] = useState('loading');
    const [zoomed, setZoomed] = useState(false);
    // Cache-busting suffix bumped on manual retry so a transient network
    // failure isn't permanent for the lifetime of the component.
    const [retryToken, setRetryToken] = useState(0);

    useEffect(() => {
        setStatus('loading');
    }, [src, retryToken]);

    if (!src) return fallback;

    const retriedSrc =
        retryToken > 0
            ? `${src}${src.includes('?') ? '&' : '?'}_retry=${retryToken}`
            : src;

    const containerStyle = { width, height, aspectRatio, ...style };

    const handleRetry = (e) => {
        e.stopPropagation();
        setRetryToken((t) => t + 1);
    };

    return (
        <div
            className={cx('relative overflow-hidden', className)}
            style={containerStyle}
        >
            {status === 'loading' && (
                <div
                    className="absolute inset-0 animate-pulse bg-slate-200"
                    aria-hidden="true"
                />
            )}

            {status === 'error' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-slate-50 px-2 text-center text-xs">
                    <div className="h-2/3 w-2/3">{fallback}</div>
                    <button
                        type="button"
                        onClick={handleRetry}
                        className="inline-flex items-center gap-1 font-medium text-brand-600 hover:underline"
                    >
                        <RotateCw className="h-3 w-3" strokeWidth={2} />
                        Retry
                    </button>
                </div>
            )}

            <img
                src={retriedSrc}
                alt={alt || ''}
                loading={lazy ? 'lazy' : undefined}
                decoding="async"
                onLoad={(e) => {
                    setStatus('loaded');
                    onLoad?.(e);
                }}
                onError={(e) => {
                    setStatus('error');
                    onError?.(e);
                }}
                onClick={
                    zoomable && status === 'loaded'
                        ? () => setZoomed(true)
                        : undefined
                }
                className={cx(
                    'h-full w-full object-contain transition-opacity duration-200',
                    status === 'loaded' ? 'opacity-100' : 'opacity-0',
                    zoomable && status === 'loaded' && 'cursor-zoom-in',
                    imgClassName,
                )}
                {...rest}
            />

            {zoomable && zoomed && (
                <ImageModal
                    src={retriedSrc}
                    alt={alt}
                    onClose={() => setZoomed(false)}
                />
            )}
        </div>
    );
}
