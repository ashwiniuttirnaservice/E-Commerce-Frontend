/**
 * Social/brand logo icons that `lucide-react` doesn't provide — it
 * dropped brand icons for trademark reasons (only `X` survives, since
 * it's also a generic shape, and is imported directly from
 * `lucide-react` wherever it's needed instead of being duplicated here).
 *
 * Keep any other brand mark the app needs (new social platform, payment
 * provider logo, etc.) in this one file instead of inlining SVGs again
 * next to the component that happens to use them first.
 *
 * Usage:
 *   import { InstagramIcon, FacebookIcon } from '../components/icons/BrandIcons';
 *   <InstagramIcon size={16} />
 */

export function InstagramIcon({ size = 20, ...props }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            {...props}
        >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle
                cx="17.5"
                cy="6.5"
                r="1"
                fill="currentColor"
                stroke="none"
            />
        </svg>
    );
}

export function FacebookIcon({ size = 20, ...props }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            {...props}
        >
            <path d="M13.5 21v-7.5h2.5l.4-3H13.5V8.3c0-.87.24-1.46 1.5-1.46H16.5V4.14C16.22 4.1 15.26 4 14.14 4 11.8 4 10.2 5.43 10.2 8.03v2.47H7.7v3H10.2V21h3.3z" />
        </svg>
    );
}
