'use client';

import { useState } from 'react';
import { ArrowLeft, Plus, Star, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../lib/api';
import ConfirmDialog from './ConfirmDialog';

const text = (value) =>
    value === null || value === undefined ? '' : String(value);
const numberOrNull = (value) => (value === '' ? null : Number(value));

function toForm(product) {
    return {
        name: text(product?.name),
        slug: text(product?.slug),
        categoryId: text(product?.categoryId),
        brand: text(product?.brand),
        status: product?.status || 'draft',
        price: text(product?.price),
        salePrice: text(product?.salePrice),
        sku: text(product?.sku),
        stock: text(product?.stock ?? 0),
        images: product?.images || [],
        description: text(product?.description),
        highlights: (product?.highlights || []).join('\n'),
        specifications: (product?.specifications || []).map((s) => ({
            label: s.label,
            value: s.value,
        })),
        productInfo: (product?.productInfo || []).map((p) => ({
            id: p.id,
            title: p.title,
            text: p.text,
        })),
        variants: (product?.variants || []).map((v) => ({
            size: text(v.size),
            color: text(v.color),
            sku: text(v.sku),
            stock: text(v.stock),
            priceOverride: text(v.priceOverride),
        })),
    };
}

function toPayload(form) {
    return {
        ...form,
        price: Number(form.price),
        salePrice: numberOrNull(form.salePrice),
        stock: Number(form.stock),
        highlights: form.highlights
            .split('\n')
            .map((line) => line.trim())
            .filter(Boolean),
        variants: form.variants.map((v) => ({
            size: v.size.trim(),
            color: v.color.trim(),
            sku: v.sku.trim(),
            stock: Number(v.stock),
            priceOverride: numberOrNull(v.priceOverride),
        })),
    };
}

/**
 * Only the fields the admin changed, so saving a new description can't
 * overwrite stock that an order reduced while the form was open.
 */
function changedFields(before, after) {
    return Object.fromEntries(
        Object.entries(after).filter(
            ([key, value]) =>
                JSON.stringify(value) !== JSON.stringify(before[key]),
        ),
    );
}

function Section({ title, hint, children }) {
    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg">{title}</h2>
            {hint && <p className="mt-1 text-sm text-slate-500">{hint}</p>}
            <div className="mt-4">{children}</div>
        </section>
    );
}

function Field({ label, hint, className = '', children }) {
    return (
        <label className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
            <span className="text-sm font-medium text-slate-700">{label}</span>
            {children}
            {hint && <span className="text-xs text-slate-500">{hint}</span>}
        </label>
    );
}

function RemoveButton({ label, onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={label}
            title={label}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 hover:bg-brand-50 hover:text-brand-700"
        >
            <Trash2 size={16} />
        </button>
    );
}

function ImagesField({ images, uploading, onUpload, onChange }) {
    const [link, setLink] = useState('');

    function addLink() {
        const url = link.trim();
        if (!/^https?:\/\/\S+$/i.test(url)) {
            toast.error('Image link must start with http:// or https://');
            return;
        }
        if (!images.includes(url)) onChange([...images, url]);
        setLink('');
    }

    return (
        <>
            {images.length > 0 && (
                <ul className="mb-4 flex flex-wrap gap-3">
                    {images.map((url, i) => (
                        <li
                            key={url}
                            className="w-28 overflow-hidden rounded-lg border border-slate-200"
                        >
                            <img
                                src={url}
                                alt={`Product photo ${i + 1}`}
                                className="h-28 w-full bg-slate-100 object-cover"
                            />
                            <div className="flex items-center justify-between px-1">
                                {i === 0 ? (
                                    <span className="px-1 text-xs font-semibold text-brand-700">
                                        Main
                                    </span>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onChange([
                                                url,
                                                ...images.filter(
                                                    (u) => u !== url,
                                                ),
                                            ])
                                        }
                                        aria-label={`Make photo ${i + 1} the main photo`}
                                        title="Make main photo"
                                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                                    >
                                        <Star size={16} />
                                    </button>
                                )}
                                <RemoveButton
                                    label={`Remove photo ${i + 1}`}
                                    onClick={() =>
                                        onChange(
                                            images.filter((u) => u !== url),
                                        )
                                    }
                                />
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
                <Field
                    label="Upload photos"
                    hint={
                        uploading
                            ? 'Uploading…'
                            : 'JPEG, PNG or WEBP, up to 5 MB each'
                    }
                >
                    <input
                        className="input w-full min-w-0"
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        multiple
                        onChange={onUpload}
                        disabled={uploading}
                    />
                </Field>
                <div className="flex min-w-0 items-end gap-2 self-start">
                    <Field label="Or add an image link" className="flex-1">
                        <input
                            className="input w-full min-w-0"
                            type="text"
                            inputMode="url"
                            placeholder="https://"
                            value={link}
                            onChange={(e) => setLink(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    addLink();
                                }
                            }}
                        />
                    </Field>
                    <button
                        type="button"
                        className="btn secondary"
                        onClick={addLink}
                    >
                        Add
                    </button>
                </div>
            </div>
        </>
    );
}

/** Create form when `product` is null, otherwise edits that product. */
export default function ProductForm({
    product,
    categories,
    onSaved,
    onCancel,
}) {
    const [initial] = useState(() => toForm(product));
    const [form, setForm] = useState(initial);
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [confirmLeave, setConfirmLeave] = useState(false);

    const set = (changes) => setForm((f) => ({ ...f, ...changes }));
    const bind = (name) => ({
        value: form[name],
        onChange: (e) => set({ [name]: e.target.value }),
    });

    const hasVariants = form.variants.length > 0;
    const variantStock = form.variants.reduce(
        (sum, v) => sum + (Number(v.stock) || 0),
        0,
    );

    const updateRow = (list, index, changes) =>
        set({
            [list]: form[list].map((row, i) =>
                i === index ? { ...row, ...changes } : row,
            ),
        });
    const removeRow = (list, index) =>
        set({ [list]: form[list].filter((_, i) => i !== index) });

    async function uploadImages(e) {
        const input = e.target;
        const files = Array.from(input.files || []);
        if (!files.length) return;
        setUploading(true);
        const results = await Promise.allSettled(
            files.map((file) =>
                api.upload(
                    '/admin/uploads/image?folder=e-commerce/products',
                    file,
                ),
            ),
        );
        const urls = results
            .filter((r) => r.status === 'fulfilled')
            .map((r) => r.value.url);
        const failed = results.find((r) => r.status === 'rejected');
        setForm((f) => ({ ...f, images: [...f.images, ...urls] }));
        if (failed) toast.error(failed.reason.message);
        setUploading(false);
        input.value = '';
    }

    async function submit(e) {
        e.preventDefault();
        setError('');
        const payload = toPayload(form);
        const body = product
            ? changedFields(toPayload(initial), payload)
            : payload;
        if (product && Object.keys(body).length === 0) {
            onCancel();
            return;
        }

        setSaving(true);
        try {
            if (product) {
                await api.patch(`/admin/products/${product._id}`, body);
            } else {
                await api.post('/admin/products', body);
            }
            toast.success(product ? 'Product saved' : 'Product added');
            onSaved();
        } catch (err) {
            setError(err.message);
            setSaving(false);
        }
    }

    function leave() {
        if (JSON.stringify(form) === JSON.stringify(initial)) onCancel();
        else setConfirmLeave(true);
    }

    return (
        <form onSubmit={submit} className="max-w-5xl">
            <button
                type="button"
                onClick={leave}
                className="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-brand-700"
            >
                <ArrowLeft size={16} /> All products
            </button>
            <h1 className="wrap-break-word">
                {product ? `Edit ${product.name}` : 'Add product'}
            </h1>

            <div className="mt-6 flex flex-col gap-5">
                <Section title="Basics">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Name" className="sm:col-span-2">
                            <input
                                className="input"
                                {...bind('name')}
                                required
                            />
                        </Field>
                        <Field label="Category">
                            <select
                                className="input"
                                {...bind('categoryId')}
                                required
                            >
                                <option value="">Select category</option>
                                {categories.map((c) => (
                                    <option key={c._id} value={c._id}>
                                        {c.name}
                                        {c.status === 'inactive'
                                            ? ' (inactive)'
                                            : ''}
                                    </option>
                                ))}
                            </select>
                        </Field>
                        <Field label="Brand (optional)">
                            <input className="input" {...bind('brand')} />
                        </Field>
                        <Field
                            label="Status"
                            hint="Only published products show in the store"
                        >
                            <select className="input" {...bind('status')}>
                                <option value="draft">Draft</option>
                                <option value="published">Published</option>
                                <option value="archived">Archived</option>
                            </select>
                        </Field>
                        <Field
                            label="Web address (optional)"
                            hint={
                                product
                                    ? 'Changing this breaks existing links to the product'
                                    : 'Leave empty to create it from the name'
                            }
                        >
                            <input
                                className="input"
                                placeholder="cotton-tshirt"
                                {...bind('slug')}
                            />
                        </Field>
                    </div>
                </Section>

                <Section title="Price and stock">
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <Field label="Price (₹)">
                            <input
                                className="input"
                                type="number"
                                min="0"
                                step="0.01"
                                {...bind('price')}
                                required
                            />
                        </Field>
                        <Field
                            label="Sale price (₹)"
                            hint="Leave empty for no sale"
                        >
                            <input
                                className="input"
                                type="number"
                                min="0"
                                step="0.01"
                                {...bind('salePrice')}
                            />
                        </Field>
                        <Field
                            label="Stock"
                            hint={
                                hasVariants
                                    ? 'Added up from the options below'
                                    : undefined
                            }
                        >
                            <input
                                className="input disabled:bg-slate-100"
                                type="number"
                                min="0"
                                step="1"
                                {...bind('stock')}
                                value={hasVariants ? variantStock : form.stock}
                                disabled={hasVariants}
                                required
                            />
                        </Field>
                        <Field label="SKU" hint="Your unique product code">
                            <input
                                className="input"
                                {...bind('sku')}
                                required
                            />
                        </Field>
                    </div>
                </Section>

                <Section
                    title="Options"
                    hint="Add these only if customers must choose a size or colour. Each option has its own stock."
                >
                    <div className="flex flex-col gap-3">
                        {form.variants.map((v, i) => {
                            const cell = (name, label, props) => (
                                <Field label={label}>
                                    <input
                                        className="input w-full"
                                        value={v[name]}
                                        onChange={(e) =>
                                            updateRow('variants', i, {
                                                [name]: e.target.value,
                                            })
                                        }
                                        {...props}
                                    />
                                </Field>
                            );
                            return (
                                <div
                                    key={i}
                                    role="group"
                                    aria-label={`Option ${i + 1}`}
                                    className="grid grid-cols-2 items-end gap-3 rounded-xl border border-slate-200 p-3 lg:grid-cols-[1fr_1fr_1.3fr_0.8fr_1fr_auto]"
                                >
                                    {cell('size', 'Size')}
                                    {cell('color', 'Colour')}
                                    {cell('sku', 'SKU', { required: true })}
                                    {cell('stock', 'Stock', {
                                        type: 'number',
                                        min: 0,
                                        step: 1,
                                        required: true,
                                    })}
                                    {cell('priceOverride', 'Own price (₹)', {
                                        type: 'number',
                                        min: 0,
                                        step: 0.01,
                                        placeholder: 'Same',
                                    })}
                                    <RemoveButton
                                        label={`Remove option ${i + 1}`}
                                        onClick={() => removeRow('variants', i)}
                                    />
                                </div>
                            );
                        })}
                        <button
                            type="button"
                            className="btn secondary self-start"
                            onClick={() =>
                                set({
                                    variants: [
                                        ...form.variants,
                                        {
                                            size: '',
                                            color: '',
                                            sku: '',
                                            stock: '0',
                                            priceOverride: '',
                                        },
                                    ],
                                })
                            }
                        >
                            <Plus size={16} /> Add option
                        </button>
                    </div>
                </Section>

                <Section title="Photos">
                    <ImagesField
                        images={form.images}
                        uploading={uploading}
                        onUpload={uploadImages}
                        onChange={(images) => set({ images })}
                    />
                </Section>

                <Section title="Details">
                    <div className="flex flex-col gap-4">
                        <Field label="Description">
                            <textarea
                                className="input"
                                rows={4}
                                {...bind('description')}
                            />
                        </Field>
                        <Field label="Highlights" hint="One per line">
                            <textarea
                                className="input"
                                rows={4}
                                {...bind('highlights')}
                            />
                        </Field>
                        <div>
                            <p className="text-sm font-medium text-slate-700">
                                Specifications
                            </p>
                            <div className="mt-1.5 flex flex-col gap-2">
                                {form.specifications.map((s, i) => (
                                    <div key={i} className="flex gap-2">
                                        <input
                                            className="input min-w-0 flex-1"
                                            aria-label={`Specification ${i + 1} name`}
                                            placeholder="Material"
                                            value={s.label}
                                            onChange={(e) =>
                                                updateRow('specifications', i, {
                                                    label: e.target.value,
                                                })
                                            }
                                            required
                                        />
                                        <input
                                            className="input min-w-0 flex-2"
                                            aria-label={`Specification ${i + 1} value`}
                                            placeholder="Cotton"
                                            value={s.value}
                                            onChange={(e) =>
                                                updateRow('specifications', i, {
                                                    value: e.target.value,
                                                })
                                            }
                                            required
                                        />
                                        <RemoveButton
                                            label={`Remove specification ${i + 1}`}
                                            onClick={() =>
                                                removeRow('specifications', i)
                                            }
                                        />
                                    </div>
                                ))}
                                <button
                                    type="button"
                                    className="btn secondary self-start"
                                    onClick={() =>
                                        set({
                                            specifications: [
                                                ...form.specifications,
                                                { label: '', value: '' },
                                            ],
                                        })
                                    }
                                >
                                    <Plus size={16} /> Add specification
                                </button>
                            </div>
                        </div>
                    </div>
                </Section>

                <Section
                    title="Product page info"
                    hint="Expandable sections shown on this product's page. Leave empty to use the site-wide defaults (set under Home page content)."
                >
                    <div className="flex flex-col gap-3">
                        {form.productInfo.map((item, i) => (
                            <div
                                key={i}
                                className="flex flex-col gap-2 rounded-xl border border-slate-200 p-3"
                            >
                                <div className="flex items-end gap-2">
                                    <Field label="Title" className="flex-1">
                                        <input
                                            className="input w-full"
                                            value={item.title}
                                            onChange={(e) =>
                                                updateRow('productInfo', i, {
                                                    title: e.target.value,
                                                })
                                            }
                                            required
                                        />
                                    </Field>
                                    <RemoveButton
                                        label={`Remove info section ${i + 1}`}
                                        onClick={() =>
                                            removeRow('productInfo', i)
                                        }
                                    />
                                </div>
                                <Field label="Text">
                                    <textarea
                                        className="input"
                                        rows={2}
                                        value={item.text || ''}
                                        onChange={(e) =>
                                            updateRow('productInfo', i, {
                                                text: e.target.value,
                                            })
                                        }
                                    />
                                </Field>
                            </div>
                        ))}
                        <button
                            type="button"
                            className="btn secondary self-start"
                            onClick={() =>
                                set({
                                    productInfo: [
                                        ...form.productInfo,
                                        {
                                            id: `info-${Date.now()}`,
                                            title: '',
                                            text: '',
                                        },
                                    ],
                                })
                            }
                        >
                            <Plus size={16} /> Add section
                        </button>
                    </div>
                </Section>
            </div>

            <div className="sticky bottom-0 mt-5 border-t border-slate-200 bg-slate-50 py-4">
                {error && (
                    <p role="alert" className="error-text mb-3">
                        {error}
                    </p>
                )}
                <div className="flex gap-2">
                    <button
                        className="btn"
                        type="submit"
                        disabled={saving || uploading}
                    >
                        {saving
                            ? 'Saving…'
                            : product
                              ? 'Save changes'
                              : 'Add product'}
                    </button>
                    <button
                        className="btn secondary"
                        type="button"
                        onClick={leave}
                        disabled={saving}
                    >
                        Cancel
                    </button>
                </div>
            </div>

            {confirmLeave && (
                <ConfirmDialog
                    title="Discard changes?"
                    message="Your changes to this product have not been saved."
                    confirmLabel="Discard"
                    onConfirm={onCancel}
                    onCancel={() => setConfirmLeave(false)}
                />
            )}
        </form>
    );
}
