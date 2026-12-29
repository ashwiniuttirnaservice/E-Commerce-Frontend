import { Star } from 'lucide-react';

/** Read-only row of five stars, filled to the nearest whole star. */
export default function StarRating({ rating, size = 16 }) {
    return (
        <span
            role="img"
            aria-label={`${rating} out of 5 stars`}
            className="inline-flex items-center gap-0.5 text-amber-500"
        >
            {[1, 2, 3, 4, 5].map((n) => (
                <Star
                    key={n}
                    size={size}
                    fill={n <= Math.round(rating) ? 'currentColor' : 'none'}
                    strokeWidth={1.5}
                />
            ))}
        </span>
    );
}
