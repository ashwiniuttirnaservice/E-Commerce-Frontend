'use client';

import { ChevronDown } from 'lucide-react';
import { useAccordionItemContext } from './AccordionContext';

/**
 * Clickable header for an `<AccordionItem>`. Renders a chevron that
 * rotates based on this item's open state, read from
 * `AccordionItemContext` — no props needed beyond the visible label.
 *
 * @param {object} props
 * @param {import("react").ReactNode} props.children - header label content.
 * @param {string} [props.className]
 */
export default function AccordionHeader({ children, className = '' }) {
    const { id, isOpen, onToggle } = useAccordionItemContext();

    return (
        <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-controls={`accordion-body-${id}`}
            id={`accordion-header-${id}`}
            className={`flex w-full items-center justify-between gap-4 py-5 text-left transition-colors ${className}`}
        >
            <span className="font-display text-lg font-bold text-slate-900">
                {children}
            </span>
            <ChevronDown
                size={20}
                strokeWidth={2.5}
                aria-hidden="true"
                className={`shrink-0 text-brand-600 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                }`}
            />
        </button>
    );
}
