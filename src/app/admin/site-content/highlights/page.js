'use client';

import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../../../lib/api';
import { HIGHLIGHT_ICONS } from '../../../../lib/highlightIcons';
import {
    BackLink,
    Field,
    RemoveButton,
    Section,
} from '../../../../components/admin/ContentFormParts';

const HIGHLIGHT_ICON_NAMES = Object.keys(HIGHLIGHT_ICONS);

export default function AdminHighlightsPage() {
    const [items, setItems] = useState(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        api.get('/admin/site-content')
            .then((d) => setItems(d.highlights))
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
            { title: '', desc: '', icon: HIGHLIGHT_ICON_NAMES[0] },
        ]);

    async function submit(e) {
        e.preventDefault();
        setSaving(true);
        try {
            const updated = await api.patch('/admin/site-content', {
                highlights: items,
            });
            setItems(updated.highlights);
            toast.success('Service highlights saved');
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
            <h1>Service highlights</h1>
            <p className="mt-1 text-sm text-slate-500">
                Shown under the hero banner and on product pages.
            </p>

            <div className="mt-6">
                <Section>
                    <div className="flex flex-col gap-3">
                        {items.map((h, i) => (
                            <div
                                key={i}
                                className="grid grid-cols-2 items-end gap-3 rounded-xl border border-slate-200 p-3 lg:grid-cols-[1fr_1fr_1fr_auto]"
                            >
                                <Field label="Title">
                                    <input
                                        className="input w-full"
                                        value={h.title}
                                        onChange={(e) =>
                                            update(i, {
                                                title: e.target.value,
                                            })
                                        }
                                        required
                                    />
                                </Field>
                                <Field label="Description">
                                    <input
                                        className="input w-full"
                                        value={h.desc || ''}
                                        onChange={(e) =>
                                            update(i, { desc: e.target.value })
                                        }
                                    />
                                </Field>
                                <Field label="Icon">
                                    <select
                                        className="input w-full"
                                        value={h.icon}
                                        onChange={(e) =>
                                            update(i, { icon: e.target.value })
                                        }
                                    >
                                        {HIGHLIGHT_ICON_NAMES.map((name) => (
                                            <option key={name} value={name}>
                                                {name}
                                            </option>
                                        ))}
                                    </select>
                                </Field>
                                <RemoveButton
                                    label={`Remove highlight ${i + 1}`}
                                    onClick={() => remove(i)}
                                />
                            </div>
                        ))}
                        <button
                            type="button"
                            className="btn secondary self-start"
                            onClick={add}
                        >
                            <Plus size={16} /> Add highlight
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
