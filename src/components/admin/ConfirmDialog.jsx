'use client';

import { useEffect, useRef } from 'react';

/** Modal yes/no question. Render it only while a decision is needed. */
export default function ConfirmDialog({
    title,
    message,
    confirmLabel = 'Delete',
    busy = false,
    onConfirm,
    onCancel,
}) {
    const ref = useRef(null);

    useEffect(() => {
        ref.current?.showModal();
    }, []);

    return (
        <dialog
            ref={ref}
            aria-labelledby="confirm-title"
            onCancel={(e) => {
                e.preventDefault();
                if (!busy) onCancel();
            }}
            className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-2xl bg-white p-6 shadow-2xl backdrop:bg-slate-950/50"
        >
            <h2 id="confirm-title" className="text-xl">
                {title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{message}</p>
            <div className="mt-6 flex justify-end gap-2">
                <button
                    type="button"
                    className="btn secondary"
                    onClick={onCancel}
                    disabled={busy}
                >
                    Cancel
                </button>
                <button
                    type="button"
                    className="btn"
                    onClick={onConfirm}
                    disabled={busy}
                >
                    {busy ? 'Please wait…' : confirmLabel}
                </button>
            </div>
        </dialog>
    );
}
