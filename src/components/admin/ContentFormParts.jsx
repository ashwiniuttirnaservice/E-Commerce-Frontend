'use client';

import Link from 'next/link';
import { ArrowLeft, Trash2 } from 'lucide-react';

export function BackLink() {
    return (
        <Link
            href="/admin/dashboard"
            className="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-brand-700"
        >
            <ArrowLeft size={16} /> Dashboard
        </Link>
    );
}

export function Section({ title, hint, children }) {
    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            {title && <h2 className="text-lg">{title}</h2>}
            {hint && <p className="mt-1 text-sm text-slate-500">{hint}</p>}
            <div className={title || hint ? 'mt-4' : ''}>{children}</div>
        </section>
    );
}

export function Field({ label, className = '', children }) {
    return (
        <label className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
            <span className="text-sm font-medium text-slate-700">{label}</span>
            {children}
        </label>
    );
}

export function RemoveButton({ label, onClick }) {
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
