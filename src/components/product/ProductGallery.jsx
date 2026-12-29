'use client';

import { useCallback, useState } from 'react';
import { ImageOff } from 'lucide-react';
import ImageModal from '../ui/ImageModal';

/** Main product photo (click to view full screen) with thumbnails to switch it. */
export default function ProductGallery({ images, name }) {
    const photos = (images || []).filter(Boolean);
    const [active, setActive] = useState(0);
    const [zoomed, setZoomed] = useState(false);
    const closeZoom = useCallback(() => setZoomed(false), []);

    if (photos.length === 0) {
        return (
            <div className="flex aspect-square items-center justify-center rounded-2xl bg-slate-100 text-slate-300">
                <ImageOff size={48} strokeWidth={1.5} />
            </div>
        );
    }

    return (
        <div className="min-w-0 md:sticky md:top-30">
            <button
                type="button"
                onClick={() => setZoomed(true)}
                aria-label={`View ${name} full screen`}
                className="block aspect-square w-full cursor-zoom-in overflow-hidden rounded-2xl bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
            >
                <img
                    src={photos[active]}
                    alt={name}
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                />
            </button>

            {photos.length > 1 && (
                <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto p-1">
                    {photos.map((src, i) => (
                        <button
                            key={`${src}-${i}`}
                            type="button"
                            onClick={() => setActive(i)}
                            aria-label={`Show photo ${i + 1} of ${photos.length}`}
                            aria-pressed={i === active}
                            className={`h-16 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg bg-slate-100 ring-2 transition sm:h-20 sm:w-20 ${
                                i === active
                                    ? 'ring-brand-600'
                                    : 'ring-transparent hover:ring-slate-300'
                            }`}
                        >
                            <img
                                src={src}
                                alt=""
                                className="h-full w-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}

            {zoomed && (
                <ImageModal
                    src={photos[active]}
                    alt={name}
                    onClose={closeZoom}
                />
            )}
        </div>
    );
}
