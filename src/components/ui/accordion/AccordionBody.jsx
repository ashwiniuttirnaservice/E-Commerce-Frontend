'use client';

import { useAccordionItemContext } from './AccordionContext';

/**
 * Collapsible content region for an `<AccordionItem>`. Animates
 * open/closed with a CSS grid-rows transition (`0fr` -> `1fr`) instead of
 * measuring `scrollHeight` in JS, so it works for dynamically-sized
 * content too.
 *
 * @param {object} props
 * @param {import("react").ReactNode} props.children
 * @param {string} [props.className]
 */
export default function AccordionBody({ children, className = '' }) {
    const { id, isOpen } = useAccordionItemContext();

    return (
        <div
            id={`accordion-body-${id}`}
            role="region"
            aria-labelledby={`accordion-header-${id}`}
            className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
            }`}
        >
            <div className={`min-h-0 overflow-hidden ${className}`}>
                {children}
            </div>
        </div>
    );
}
