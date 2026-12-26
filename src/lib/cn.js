import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge className strings/conditionals, letting later Tailwind classes
 * override earlier conflicting ones (e.g. cn("p-4", "p-2") -> "p-2")
 * instead of both landing in the DOM and fighting on specificity.
 */
export function cn(...inputs) {
    return twMerge(clsx(inputs));
}
