'use client';

import { useState } from 'react';

const INFO = [
    {
        title: 'Email us',
        value: 'support@example.com',
        icon: <path d="M3 5h18v14H3zM3 7l9 6 9-6" />,
    },
    {
        title: 'Call us',
        value: '+91-00000-00000',
        icon: (
            <path d="M3 5c0 9 7 16 16 16l2-5-6-2-2 2c-2-1-4-3-5-5l2-2-2-6z" />
        ),
    },
    {
        title: 'Visit us',
        value: 'Pune, Maharashtra, India',
        icon: (
            <path d="M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12zM12 11a2 2 0 100-4 2 2 0 000 4z" />
        ),
    },
];

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [sent, setSent] = useState(false);

    function submit(e) {
        e.preventDefault();
        setSent(true);
    }

    return (
        <div>
            <section className="text-center">
                <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
                    Contact
                </p>
                <h1 className="mt-2">We'd love to hear from you</h1>
                <p className="mx-auto mt-2 max-w-lg text-slate-500">
                    Questions about an order, a product, or anything else —
                    reach out and we'll get back to you.
                </p>
            </section>

            <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {INFO.map((i) => (
                    <div
                        key={i.title}
                        className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm"
                    >
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                {i.icon}
                            </svg>
                        </span>
                        <p className="text-sm font-semibold text-slate-900">
                            {i.title}
                        </p>
                        <p className="text-sm text-slate-500">{i.value}</p>
                    </div>
                ))}
            </section>

            <section className="mx-auto mt-12 max-w-xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                {sent ? (
                    <div className="text-center">
                        <h2>Thanks for reaching out!</h2>
                        <p className="mt-2 text-slate-500">
                            We've received your message and will reply within
                            1-2 business days.
                        </p>
                    </div>
                ) : (
                    <form onSubmit={submit}>
                        <div className="form-field">
                            <label>Name</label>
                            <input
                                className="input"
                                value={form.name}
                                onChange={(e) =>
                                    setForm({ ...form, name: e.target.value })
                                }
                                required
                            />
                        </div>
                        <div className="form-field">
                            <label>Email</label>
                            <input
                                className="input"
                                type="email"
                                value={form.email}
                                onChange={(e) =>
                                    setForm({ ...form, email: e.target.value })
                                }
                                required
                            />
                        </div>
                        <div className="form-field">
                            <label>Message</label>
                            <textarea
                                className="input"
                                rows={4}
                                value={form.message}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        message: e.target.value,
                                    })
                                }
                                required
                            />
                        </div>
                        <button className="btn w-full" type="submit">
                            Send message
                        </button>
                    </form>
                )}
            </section>
        </div>
    );
}
