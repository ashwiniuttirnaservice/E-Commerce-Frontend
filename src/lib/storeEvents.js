/**
 * Tiny browser event bus so the header's cart count and greeting refresh
 * right after a page changes the cart or signs the user in or out.
 */
export const STORE_CHANGED = 'store:changed';

export function notifyStoreChanged() {
    if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event(STORE_CHANGED));
    }
}
