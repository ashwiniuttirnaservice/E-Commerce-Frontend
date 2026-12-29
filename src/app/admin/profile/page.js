'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../../lib/api';

function Section({ title, hint, children }) {
    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg">{title}</h2>
            {hint && <p className="mt-1 text-sm text-slate-500">{hint}</p>}
            <div className="mt-4">{children}</div>
        </section>
    );
}

function Field({ label, hint, className = '', children }) {
    return (
        <label className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
            <span className="text-sm font-medium text-slate-700">{label}</span>
            {children}
            {hint && <span className="text-xs text-slate-500">{hint}</span>}
        </label>
    );
}

export default function AdminProfilePage() {
    const [user, setUser] = useState(null);
    const [profileForm, setProfileForm] = useState({ name: '', phone: '' });
    const [savingProfile, setSavingProfile] = useState(false);

    const [passwordForm, setPasswordForm] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [savingPassword, setSavingPassword] = useState(false);

    function load() {
        api.get('/users/me').then((u) => {
            setUser(u);
            setProfileForm({ name: u.name || '', phone: u.phone || '' });
        });
    }

    useEffect(load, []);

    async function saveProfile(e) {
        e.preventDefault();
        setSavingProfile(true);
        try {
            await api.patch('/users/me', profileForm);
            toast.success('Profile updated');
            load();
        } catch (err) {
            toast.error(err.message);
        } finally {
            setSavingProfile(false);
        }
    }

    async function savePassword(e) {
        e.preventDefault();
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            toast.error('New passwords do not match');
            return;
        }
        setSavingPassword(true);
        try {
            await api.patch('/users/me/password', {
                currentPassword: passwordForm.currentPassword,
                newPassword: passwordForm.newPassword,
            });
            toast.success('Password changed');
            setPasswordForm({
                currentPassword: '',
                newPassword: '',
                confirmPassword: '',
            });
        } catch (err) {
            toast.error(err.message);
        } finally {
            setSavingPassword(false);
        }
    }

    if (!user) return <p className="text-slate-500">Loading…</p>;

    const initial = (user.name || user.email || '?').charAt(0).toUpperCase();

    return (
        <div className="max-w-3xl">
            <Link
                href="/admin/dashboard"
                className="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-brand-700"
            >
                <ArrowLeft size={16} /> Dashboard
            </Link>
            <h1>My profile</h1>

            <div className="mt-6 flex flex-col gap-5">
                <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xl font-bold text-brand-700">
                        {initial}
                    </div>
                    <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900">
                            {user.name}
                        </p>
                        <p className="truncate text-sm text-slate-500">
                            {user.email}
                        </p>
                        <span className="badge badge-gray mt-1 inline-block capitalize">
                            {user.role}
                        </span>
                    </div>
                </div>

                <form onSubmit={saveProfile}>
                    <Section
                        title="Profile details"
                        hint="Your name and phone number, shown to other staff."
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field label="Name">
                                <input
                                    className="input"
                                    value={profileForm.name}
                                    onChange={(e) =>
                                        setProfileForm({
                                            ...profileForm,
                                            name: e.target.value,
                                        })
                                    }
                                    required
                                />
                            </Field>
                            <Field label="Phone">
                                <input
                                    className="input"
                                    value={profileForm.phone}
                                    onChange={(e) =>
                                        setProfileForm({
                                            ...profileForm,
                                            phone: e.target.value,
                                        })
                                    }
                                />
                            </Field>
                        </div>
                        <button
                            className="btn mt-5"
                            type="submit"
                            disabled={savingProfile}
                        >
                            {savingProfile ? 'Saving…' : 'Save changes'}
                        </button>
                    </Section>
                </form>

                <form onSubmit={savePassword}>
                    <Section
                        title="Change password"
                        hint="Use at least 8 characters."
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field label="Current password" className="sm:col-span-2">
                                <input
                                    className="input"
                                    type="password"
                                    value={passwordForm.currentPassword}
                                    onChange={(e) =>
                                        setPasswordForm({
                                            ...passwordForm,
                                            currentPassword: e.target.value,
                                        })
                                    }
                                    required
                                />
                            </Field>
                            <Field label="New password">
                                <input
                                    className="input"
                                    type="password"
                                    value={passwordForm.newPassword}
                                    onChange={(e) =>
                                        setPasswordForm({
                                            ...passwordForm,
                                            newPassword: e.target.value,
                                        })
                                    }
                                    minLength={8}
                                    required
                                />
                            </Field>
                            <Field label="Confirm new password">
                                <input
                                    className="input"
                                    type="password"
                                    value={passwordForm.confirmPassword}
                                    onChange={(e) =>
                                        setPasswordForm({
                                            ...passwordForm,
                                            confirmPassword: e.target.value,
                                        })
                                    }
                                    minLength={8}
                                    required
                                />
                            </Field>
                        </div>
                        <button
                            className="btn mt-5"
                            type="submit"
                            disabled={savingPassword}
                        >
                            {savingPassword ? 'Saving…' : 'Change password'}
                        </button>
                    </Section>
                </form>
            </div>
        </div>
    );
}
