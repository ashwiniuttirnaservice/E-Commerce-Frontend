'use client';

import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../../../lib/api';
import {
    BackLink,
    Field,
    RemoveButton,
    Section,
} from '../../../../components/admin/ContentFormParts';

export default function AdminAnnouncementsPage() {
    const [items, setItems] = useState(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        api.get('/admin/site-content')
            .then((d) => setItems(d.announcements))
            .catch((err) => toast.error(err.message));
    }, []);

    const update = (i, changes) =>
        setItems((list) =>
            list.map((row, idx) => (idx === i ? { ...row, ...changes } : row)),
        );
    const remove = (i) =>
        setItems((list) => list.filter((_, idx) => idx !== i));
    const add = () => setItems((list) => [...list, { text: '', href: '' }]);

    async function submit(e) {
        e.preventDefault();
        setSaving(true);
        try {
            const updated = await api.patch('/admin/site-content', {
                announcements: items,
            });
            setItems(updated.announcements);
            toast.success('Announcement bar saved');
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
            <h1>Announcement bar</h1>
            <p className="mt-1 text-sm text-slate-500">
                Rotating messages shown at the very top of every page.
            </p>

            <div className="mt-6">
                <Section>
                    <div className="flex flex-col gap-3">
                        {items.map((a, i) => (
                            <div
                                key={i}
                                className="flex items-end gap-2 rounded-xl border border-slate-200 p-3"
                            >
                                <Field label="Text" className="flex-1">
                                    <input
                                        className="input w-full"
                                        value={a.text}
                                        onChange={(e) =>
                                            update(i, { text: e.target.value })
                                        }
                                        required
                                    />
                                </Field>
                                <Field label="Link" className="flex-1">
                                    <input
                                        className="input w-full"
                                        value={a.href || ''}
                                        onChange={(e) =>
                                            update(i, { href: e.target.value })
                                        }
                                        placeholder="/products"
                                    />
                                </Field>
                                <RemoveButton
                                    label={`Remove announcement ${i + 1}`}
                                    onClick={() => remove(i)}
                                />
                            </div>
                        ))}
                        <button
                            type="button"
                            className="btn secondary self-start"
                            onClick={add}
                        >
                            <Plus size={16} /> Add announcement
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
