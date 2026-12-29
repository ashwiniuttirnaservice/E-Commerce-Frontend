'use client';

import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../../../lib/api';
import { HERO_ICON_NAMES } from '../../../../lib/heroIcons';
import {
    BackLink,
    Field,
    RemoveButton,
    Section,
} from '../../../../components/admin/ContentFormParts';

export default function AdminHeroSlidesPage() {
    const [items, setItems] = useState(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        api.get('/admin/site-content')
            .then((d) => setItems(d.heroSlides))
            .catch((err) => toast.error(err.message));
    }, []);

    const update = (i, changes) =>
        setItems((list) =>
            list.map((row, idx) => (idx === i ? { ...row, ...changes } : row)),
        );
    const remove = (i) =>
        setItems((list) => list.filter((_, idx) => idx !== i));
    const add = () =>
        setItems((list) => [
            ...list,
            {
                id: `slide-${Date.now()}`,
                eyebrow: '',
                title: '',
                subtitle: '',
                cta: { label: '', href: '' },
                theme: 'brand',
                productSource: null,
                icon: HERO_ICON_NAMES[0],
                image: null,
            },
        ]);

    async function submit(e) {
        e.preventDefault();
        setSaving(true);
        try {
            const updated = await api.patch('/admin/site-content', {
                heroSlides: items,
            });
            setItems(updated.heroSlides);
            toast.success('Hero banner slides saved');
        } catch (err) {
            toast.error(err.message);
        } finally {
            setSaving(false);
        }
    }

    if (!items) return <p className="text-slate-500">Loading…</p>;

    return (
        <form onSubmit={submit} className="max-w-3xl">
            <BackLink />
            <h1>Hero banner slides</h1>
            <p className="mt-1 text-sm text-slate-500">
                The rotating banner at the top of the home page.
            </p>

            <div className="mt-6">
                <Section>
                    <div className="flex flex-col gap-4">
                        {items.map((s, i) => (
                            <div
                                key={i}
                                className="rounded-xl border border-slate-200 p-3"
                            >
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <Field label="Eyebrow">
                                        <input
                                            className="input w-full"
                                            value={s.eyebrow || ''}
                                            onChange={(e) =>
                                                update(i, {
                                                    eyebrow: e.target.value,
                                                })
                                            }
                                        />
                                    </Field>
                                    <Field label="Title">
                                        <input
                                            className="input w-full"
                                            value={s.title}
                                            onChange={(e) =>
                                                update(i, {
                                                    title: e.target.value,
                                                })
                                            }
                                            required
                                        />
                                    </Field>
                                    <Field
                                        label="Subtitle"
                                        className="sm:col-span-2"
                                    >
                                        <input
                                            className="input w-full"
                                            value={s.subtitle || ''}
                                            onChange={(e) =>
                                                update(i, {
                                                    subtitle: e.target.value,
                                                })
                                            }
                                        />
                                    </Field>
                                    <Field label="Button label">
                                        <input
                                            className="input w-full"
                                            value={s.cta?.label || ''}
                                            onChange={(e) =>
                                                update(i, {
                                                    cta: {
                                                        ...s.cta,
                                                        label: e.target.value,
                                                    },
                                                })
                                            }
                                        />
                                    </Field>
                                    <Field label="Button link">
                                        <input
                                            className="input w-full"
                                            value={s.cta?.href || ''}
                                            onChange={(e) =>
                                                update(i, {
                                                    cta: {
                                                        ...s.cta,
                                                        href: e.target.value,
                                                    },
                                                })
                                            }
                                        />
                                    </Field>
                                    <Field label="Theme">
                                        <select
                                            className="input w-full"
                                            value={s.theme}
                                            onChange={(e) =>
                                                update(i, {
                                                    theme: e.target.value,
                                                })
                                            }
                                        >
                                            <option value="brand">Brand</option>
                                            <option value="dark">Dark</option>
                                            <option value="accent">
                                                Accent
                                            </option>
                                            <option value="sky">Sky</option>
                                        </select>
                                    </Field>
                                    <Field label="Icon">
                                        <select
                                            className="input w-full"
                                            value={s.icon || ''}
                                            onChange={(e) =>
                                                update(i, {
                                                    icon: e.target.value,
                                                })
                                            }
                                        >
                                            {HERO_ICON_NAMES.map((name) => (
                                                <option
                                                    key={name}
                                                    value={name}
                                                >
                                                    {name}
                                                </option>
                                            ))}
                                        </select>
                                    </Field>
                                    <Field label="Fill with products from">
                                        <select
                                            className="input w-full"
                                            value={s.productSource || ''}
                                            onChange={(e) =>
                                                update(i, {
                                                    productSource:
                                                        e.target.value || null,
                                                })
                                            }
                                        >
                                            <option value="">
                                                None (use icon)
                                            </option>
                                            <option value="deals">Deals</option>
                                            <option value="new-arrivals">
                                                New arrivals
                                            </option>
                                        </select>
                                    </Field>
                                </div>
                                <div className="mt-3 flex justify-end">
                                    <RemoveButton
                                        label={`Remove slide ${i + 1}`}
                                        onClick={() => remove(i)}
                                    />
                                </div>
                            </div>
                        ))}
                        <button
                            type="button"
                            className="btn secondary self-start"
                            onClick={add}
                        >
                            <Plus size={16} /> Add slide
                        </button>
                    </div>
                </Section>
            </div>

            <div className="sticky bottom-0 mt-5 border-t border-slate-200 bg-slate-50 py-4">
                <button className="btn" type="submit" disabled={saving}>
                    {saving ? 'Saving…' : 'Save changes'}
                </button>
            </div>
        </form>
    );
}
