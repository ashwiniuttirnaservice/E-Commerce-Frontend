'use client';

import { useState } from 'react';
import { AccordionContext } from './AccordionContext';

/**
 * Single-open accordion root. Manages which child `<AccordionItem>` is
 * currently expanded and shares that via context so `<AccordionItem>`,
 * `<AccordionHeader>`, and `<AccordionBody>` don't need any state wiring
 * from the consumer.
 *
 * Ported from gdp-progessive-web's src/components/accordion.
 *
 * @example
 * <Accordion defaultOpenId="shipping">
 *   <Accordion.Item id="shipping">
 *     <Accordion.Header>Shipping & returns</Accordion.Header>
 *     <Accordion.Body>...</Accordion.Body>
 *   </Accordion.Item>
 * </Accordion>
 *
 * @param {object} props
 * @param {string | null} [props.defaultOpenId] - id of the item open by default.
 * @param {import("react").ReactNode} props.children - one or more `<Accordion.Item>`.
 * @param {string} [props.className]
 */
export default function Accordion({
    defaultOpenId = null,
    children,
    className = '',
}) {
    const [openId, setOpenId] = useState(defaultOpenId);

    /** @param {string} id */
    const toggle = (id) => {
        setOpenId((current) => (current === id ? null : id));
    };

    return (
        <AccordionContext.Provider value={{ openId, toggle }}>
            <div className={`divide-y divide-slate-100 ${className}`}>
                {children}
            </div>
        </AccordionContext.Provider>
    );
}
