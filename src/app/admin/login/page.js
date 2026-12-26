'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../../../lib/api';
import { projectConfig } from '../../../config/projectConfig';

export default function AdminLoginPage() {
    const router = useRouter();
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');

    async function submit(e) {
        e.preventDefault();
        setError('');
        try {
            const { user } = await api.post('/auth/login', form);
            if (!['admin', 'staff'].includes(user.role)) {
                setError('This account does not have admin access.');
                return;
            }
            router.push('/admin/dashboard');
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-5">
            <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <p className="logo text-center text-2xl">
                    {projectConfig.logo.text}
                </p>
                <h1 className="mt-4 text-center text-xl">Admin sign in</h1>
                <form onSubmit={submit} className="mt-6">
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
                    {error && <p className="error-text">{error}</p>}
                    <button className="btn mt-1 w-full" type="submit">
                        Sign in
                    </button>
                </form>
                <p className="mt-4 text-center text-xs text-slate-400">
                    No admin account yet? Run{' '}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5">
                        npm run seed:admin
                    </code>{' '}
                    in the backend.
                </p>
            </div>
        </div>
    );
}
