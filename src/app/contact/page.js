'use client';

import { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { projectConfig } from '../../config/projectConfig';
import { api } from '../../lib/api';

const INFO = [
    {
        title: 'Email us',
        value: projectConfig.contact.email,
        icon: Mail,
    },
    {
        title: 'Call us',
        value: projectConfig.contact.phoneAlt
            ? `${projectConfig.contact.phone} / ${projectConfig.contact.phoneAlt}`
            : projectConfig.contact.phone,
        icon: Phone,
    },
    {
        title: 'Visit us',
        value: projectConfig.contact.address,
        icon: MapPin,
    },
];

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [sent, setSent] = useState(false);
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    async function submit(e) {
        e.preventDefault();
        setError('');
        setSubmitting(true);
        try {
            await api.post('/contact', form);
            setSent(true);
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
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
                            <i.icon size={20} strokeWidth={1.8} />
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
                        {error && <p className="error-text">{error}</p>}
                        <button
                            className="btn w-full flex items-center justify-center gap-1.5"
                            type="submit"
                            disabled={submitting}
                        >
                            <Send size={16} />
                            {submitting ? 'Sending…' : 'Send message'}
                        </button>
                    </form>
                )}
            </section>
        </div>
    );
}
