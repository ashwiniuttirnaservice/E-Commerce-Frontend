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

export default function AdminPriceTilesPage() {
    const [priceTiles, setPriceTiles] = useState(null);
    const [budgetRail, setBudgetRail] = useState(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        api.get('/admin/site-content')
            .then((d) => {
                setPriceTiles(d.priceTiles);
                setBudgetRail(d.budgetRail);
            })
            .catch((err) => toast.error(err.message));
    }, []);

    const updateTile = (i, value) =>
        setPriceTiles((list) =>
            list.map((p, idx) => (idx === i ? value : p)),
        );
    const removeTile = (i) =>
        setPriceTiles((list) => list.filter((_, idx) => idx !== i));
    const addTile = () => setPriceTiles((list) => [...list, 0]);

    async function submit(e) {
        e.preventDefault();
        setSaving(true);
        try {
            const updated = await api.patch('/admin/site-content', {
                priceTiles,
                budgetRail,
            });
            setPriceTiles(updated.priceTiles);
            setBudgetRail(updated.budgetRail);
            toast.success('Shop by price saved');
        } catch (err) {
            toast.error(err.message);
        } finally {
            setSaving(false);
        }
    }

    if (!priceTiles || !budgetRail)
        return <p className="text-slate-500">Loading…</p>;

    return (
        <form onSubmit={submit} className="max-w-3xl">
            <BackLink />
            <h1>Shop by price</h1>
            <p className="mt-1 text-sm text-slate-500">
                Price tiles on the home page, and the budget rail's cutoff.
            </p>

            <div className="mt-6">
                <Section>
                    <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap gap-2">
                            {priceTiles.map((price, i) => (
                                <div
                                    key={i}
                                    className="flex items-center gap-1 rounded-lg border border-slate-200 p-1.5"
                                >
                                    <span className="pl-1 text-sm text-slate-500">
                                        ₹
                                    </span>
                                    <input
                                        className="input w-24 border-0 shadow-none"
                                        type="number"
                                        min="0"
                                        value={price}
                                        onChange={(e) =>
                                            updateTile(
                                                i,
                                                Number(e.target.value),
                                            )
                                        }
                                    />
                                    <RemoveButton
                                        label={`Remove price tile ${i + 1}`}
                                        onClick={() => removeTile(i)}
                                    />
                                </div>
                            ))}
                            <button
                                type="button"
                                className="btn secondary"
                                onClick={addTile}
                            >
                                <Plus size={16} /> Add tile
                            </button>
                        </div>
                        <Field
                            label="Budget rail cutoff (₹)"
                            className="max-w-xs"
                        >
                            <input
                                className="input w-full"
                                type="number"
                                min="0"
                                value={budgetRail.maxPrice}
                                onChange={(e) =>
                                    setBudgetRail({
                                        maxPrice: Number(e.target.value),
                                    })
                                }
                            />
                        </Field>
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
