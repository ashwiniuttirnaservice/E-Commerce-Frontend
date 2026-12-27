import { Check } from 'lucide-react';
import { homeContent } from '../../config/homeContent';
import Accordion from '../ui/accordion/Accordion';
import AccordionBody from '../ui/accordion/AccordionBody';
import AccordionHeader from '../ui/accordion/AccordionHeader';
import AccordionItem from '../ui/accordion/AccordionItem';

const unique = (values) => [...new Set(values.filter(Boolean))];

/**
 * Facts shown under the buy box: highlights and specifications entered by
 * the admin, plus rows every product has (brand, category, SKU).
 */
export default function ProductDetails({ product, category }) {
    const highlights = product.highlights || [];
    const variants = product.variants || [];
    const rows = [
        { label: 'Brand', value: product.brand },
        { label: 'Category', value: category?.name },
        {
            label: 'Sizes',
            value: unique(variants.map((v) => v.size)).join(', '),
        },
        {
            label: 'Colours',
            value: unique(variants.map((v) => v.color)).join(', '),
        },
        ...(product.specifications || []),
        { label: 'SKU', value: product.sku },
    ].filter((row) => row.value);

    return (
        <div className="mt-8 border-t border-slate-200 pt-6">
            {highlights.length > 0 && (
                <section aria-labelledby="highlights-title" className="mb-8">
                    <h2 id="highlights-title" className="text-lg">
                        Highlights
                    </h2>
                    <ul className="mt-3 flex flex-col gap-2">
                        {highlights.map((text, i) => (
                            <li
                                key={i}
                                className="flex items-start gap-2 text-sm text-slate-700"
                            >
                                <Check
                                    size={16}
                                    strokeWidth={2.5}
                                    className="mt-0.5 shrink-0 text-emerald-600"
                                />
                                <span className="min-w-0 wrap-break-word">
                                    {text}
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <section aria-labelledby="details-title">
                <h2 id="details-title" className="text-lg">
                    Product details
                </h2>
                <dl className="mt-3 overflow-hidden rounded-xl border border-slate-200 text-sm">
                    {rows.map((row, i) => (
                        <div
                            key={`${row.label}-${i}`}
                            className="grid grid-cols-[8rem_minmax(0,1fr)] gap-4 px-4 py-2.5 odd:bg-slate-50 sm:grid-cols-[11rem_minmax(0,1fr)]"
                        >
                            <dt className="wrap-break-word text-slate-500">
                                {row.label}
                            </dt>
                            <dd className="wrap-break-word font-medium text-slate-900">
                                {row.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </section>

            <Accordion className="mt-4">
                {homeContent.productInfo.map((item) => (
                    <AccordionItem key={item.id} id={item.id}>
                        <AccordionHeader className="cursor-pointer">
                            {item.title}
                        </AccordionHeader>
                        <AccordionBody>
                            <p className="pb-5 text-sm leading-relaxed text-slate-600">
                                {item.text}
                            </p>
                        </AccordionBody>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    );
}
