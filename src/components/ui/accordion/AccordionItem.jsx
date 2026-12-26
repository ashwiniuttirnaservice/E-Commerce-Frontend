'use client';

import { AccordionItemContext, useAccordionContext } from './AccordionContext';

/**
 * Wraps one `<AccordionHeader>` + `<AccordionBody>` pair. Reads the
 * group's `openId` from `<Accordion>`'s context and re-publishes just
 * this item's `isOpen`/`onToggle` down to its own children via
 * `AccordionItemContext`, so header/body never need to know the item's
 * `id`.
 *
 * @param {object} props
 * @param {string} props.id - unique id within the parent `<Accordion>`.
 * @param {import("react").ReactNode} props.children - `<AccordionHeader>` and `<AccordionBody>`.
 * @param {string} [props.className]
 */
export default function AccordionItem({ id, children, className = '' }) {
    const { openId, toggle } = useAccordionContext();
    const isOpen = openId === id;

    return (
        <AccordionItemContext.Provider
            value={{ id, isOpen, onToggle: () => toggle(id) }}
        >
            <div className={className}>{children}</div>
        </AccordionItemContext.Provider>
    );
}
