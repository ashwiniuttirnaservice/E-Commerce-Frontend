'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { api } from '../../lib/api';
import { notifyStoreChanged } from '../../lib/storeEvents';

const QUICK_LINKS = [
    {
        href: '/my-orders',
        label: 'My Orders',
        desc: 'Track and manage your orders',
    },
    { href: '/cart', label: 'Cart', desc: 'Review items before checkout' },
];

export default function AccountPage() {
    const [user, setUser] = useState(null);
    const [mode, setMode] = useState('login');
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
    });
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    function loadMe() {
        api.get('/users/me')
            .then(setUser)
            .catch(() => setUser(null));
    }

    useEffect(loadMe, []);

    async function submit(e) {
        e.preventDefault();
        setError('');
        setSubmitting(true);
        try {
            if (mode === 'login') {
                await api.post('/auth/login', {
                    email: form.email,
                    password: form.password,
                });
            } else {
                await api.post('/auth/register', form);
            }
            loadMe();
            notifyStoreChanged();
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    }

    async function logout() {
        await api.post('/auth/logout', {});
        setUser(null);
        notifyStoreChanged();
    }

    if (user) {
        const initial = user.name?.charAt(0).toUpperCase() || '?';
        return (
            <div className="mx-auto max-w-md">
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-brand-500 to-brand-700 text-2xl font-bold text-white">
                        {initial}
                    </div>
                    <h1 className="mt-4">{user.name}</h1>
                    <p className="text-sm text-slate-500">{user.email}</p>

                    <dl className="mt-6 space-y-2 text-left text-sm">
                        <div className="flex justify-between border-b border-slate-100 py-2">
                            <dt className="text-slate-500">Phone</dt>
                            <dd className="font-medium">{user.phone || '—'}</dd>
                        </div>
                        <div className="flex justify-between py-2">
                            <dt className="text-slate-500">Role</dt>
                            <dd className="font-medium capitalize">
                                {user.role}
                            </dd>
                        </div>
                    </dl>
                    <button
                        className="btn secondary mt-6 w-full flex items-center justify-center gap-1.5"
                        onClick={logout}
                    >
                        <LogOut size={16} />
                        Log out
                    </button>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4">
                    {QUICK_LINKS.map((l) => (
                        <Link
                            key={l.href}
                            href={l.href}
                            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                        >
                            <p className="font-semibold text-slate-900">
                                {l.label}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                                {l.desc}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex rounded-lg bg-slate-100 p-1 text-sm font-semibold">
                <button
                    className={`flex-1 rounded-md py-2 transition ${mode === 'login' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-500'}`}
                    onClick={() => setMode('login')}
                >
                    Sign in
                </button>
                <button
                    className={`flex-1 rounded-md py-2 transition ${mode === 'register' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-500'}`}
                    onClick={() => setMode('register')}
                >
                    Register
                </button>
            </div>

            <h1 className="mt-6 text-xl">
                {mode === 'login' ? 'Welcome back' : 'Create an account'}
            </h1>
            <form onSubmit={submit} className="mt-4">
                {mode === 'register' && (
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
                )}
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
                    <label>Password</label>
                    <input
                        className="input"
                        type="password"
                        value={form.password}
                        onChange={(e) =>
                            setForm({ ...form, password: e.target.value })
                        }
                        required
                    />
                </div>
                {mode === 'register' && (
                    <div className="form-field">
                        <label>Phone</label>
                        <input
                            className="input"
                            value={form.phone}
                            onChange={(e) =>
                                setForm({ ...form, phone: e.target.value })
                            }
                        />
                    </div>
                )}
                {error && <p className="error-text">{error}</p>}
                <button
                    className="btn mt-1 w-full"
                    type="submit"
                    disabled={submitting}
                >
                    {submitting
                        ? 'Please wait…'
                        : mode === 'login'
                          ? 'Sign in'
                          : 'Register'}
                </button>
            </form>
        </div>
    );
}
