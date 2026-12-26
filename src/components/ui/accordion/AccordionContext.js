'use client';

import { createContext, useContext } from 'react';

/**
 * Group-level accordion context — tracks which single item is currently
 * open and exposes the toggle function. Provided by `<Accordion>`,
 * consumed by `<AccordionItem>` (never directly by
 * `<AccordionHeader>`/`<AccordionBody>`).
 *
 * @type {import("react").Context<{
 *   openId: string | null,
 *   toggle: (id: string) => void,
 * } | null>}
 */
export const AccordionContext = createContext(null);

/**
 * @returns {{ openId: string | null, toggle: (id: string) => void }}
 */
export function useAccordionContext() {
    const ctx = useContext(AccordionContext);
    if (!ctx) {
        throw new Error(
            'Accordion components must be rendered inside <Accordion>.',
        );
    }
    return ctx;
}

/**
 * Item-level context — tells `<AccordionHeader>`/`<AccordionBody>` whether
 * *this particular* item is open, without them needing to know the item's
 * id or reach back into the group context themselves.
 *
 * @type {import("react").Context<{
 *   id: string,
 *   isOpen: boolean,
 *   onToggle: () => void,
 * } | null>}
 */
export const AccordionItemContext = createContext(null);

/**
 * @returns {{ id: string, isOpen: boolean, onToggle: () => void }}
 */
export function useAccordionItemContext() {
    const ctx = useContext(AccordionItemContext);
    if (!ctx) {
        throw new Error(
            'AccordionHeader/AccordionBody must be rendered inside <AccordionItem>.',
        );
    }
    return ctx;
}
