'use client';

import { Mail } from 'lucide-react';
import Input from '../ui/Input';

export default function Newsletter() {
    return (
        <section className="mt-20 overflow-hidden rounded-3xl bg-slate-900 px-8 py-14 text-center text-white">
            <h2 className="text-white">Stay in the loop</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">
                Get early access to new arrivals, offers and restocks —
                straight to your inbox.
            </p>
            <form className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
                <div className="flex-1">
                    <Input
                        type="email"
                        icon={Mail}
                        required
                        placeholder="you@example.com"
                        className="border-0 shadow-sm focus:ring-2 focus:ring-brand-400"
                    />
                </div>
                <button type="submit" className="btn accent">
                    Subscribe
                </button>
            </form>
        </section>
    );
}
