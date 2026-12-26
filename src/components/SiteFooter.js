import Link from 'next/link';
import { Mail, Phone, X } from 'lucide-react';
import { FacebookIcon, InstagramIcon } from './icons/BrandIcons';
import { projectConfig } from '../config/projectConfig';

const footerShop = [
    { href: '/products', label: 'All products' },
    { href: '/cart', label: 'Cart' },
    { href: '/my-orders', label: 'My orders' },
    { href: '/account', label: 'Account' },
];

// "Shipping & returns" and "FAQs" don't have their own pages yet — they
// pointed at /contact too, which read as 3 distinct links going nowhere
// different. Keeping just the honest ones until those pages exist.
const footerSupport = [
    { href: '/about', label: 'About us' },
    { href: '/contact', label: 'Contact us' },
];

const socialLinks = [
    { key: 'instagram', label: 'Instagram', icon: InstagramIcon },
    { key: 'twitter', label: 'Twitter', icon: X },
    { key: 'facebook', label: 'Facebook', icon: FacebookIcon },
].filter((s) => projectConfig.social[s.key]);

export default function SiteFooter() {
    return (
        <footer className="mt-20 bg-slate-900 text-slate-300">
            <div className="container grid grid-cols-2 gap-8 py-14 sm:grid-cols-4">
                <div className="col-span-2 sm:col-span-1">
                    <p className="bg-linear-to-r from-brand-400 to-brand-200 bg-clip-text font-display text-lg font-extrabold text-transparent">
                        {projectConfig.footer.copyrightName}
                    </p>
                    <p className="mt-3 text-sm text-slate-400">
                        {projectConfig.footer.taglineShort}
                    </p>
                    {socialLinks.length > 0 && (
                        <div className="mt-4 flex items-center gap-2">
                            {socialLinks.map((s) => (
                                <a
                                    key={s.key}
                                    href={projectConfig.social[s.key]}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-slate-400 transition hover:border-brand-400 hover:text-brand-300"
                                >
                                    <s.icon size={16} />
                                </a>
                            ))}
                        </div>
                    )}
                </div>

                <div>
                    <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-white">
                        Shop
                    </h4>
                    <ul className="mt-4 flex flex-col gap-2 text-sm">
                        {footerShop.map((l) => (
                            <li key={l.label}>
                                <Link
                                    href={l.href}
                                    className="text-slate-400 hover:text-brand-300"
                                >
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-white">
                        Support
                    </h4>
                    <ul className="mt-4 flex flex-col gap-2 text-sm">
                        {footerSupport.map((l, i) => (
                            <li key={i}>
                                <Link
                                    href={l.href}
                                    className="text-slate-400 hover:text-brand-300"
                                >
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-white">
                        Get in touch
                    </h4>
                    <ul className="mt-4 flex flex-col gap-2 text-sm text-slate-400">
                        <li>
                            <a
                                href={`mailto:${projectConfig.contact.email}`}
                                className="flex items-center gap-2 hover:text-brand-300"
                            >
                                <Mail size={14} />
                                {projectConfig.contact.email}
                            </a>
                        </li>
                        <li>
                            <a
                                href={`tel:${projectConfig.contact.phone}`}
                                className="flex items-center gap-2 hover:text-brand-300"
                            >
                                <Phone size={14} />
                                {projectConfig.contact.phone}
                            </a>
                        </li>
                        <li>
                            <Link
                                href="/admin/login"
                                className="hover:text-accent-300"
                            >
                                Admin login
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-slate-800">
                <div className="container flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        ©{' '}
                        <span suppressHydrationWarning>
                            {new Date().getFullYear()}
                        </span>{' '}
                        {projectConfig.footer.copyrightName}. All rights
                        reserved.
                    </p>
                    <p>{projectConfig.footer.strip}</p>
                </div>
            </div>
        </footer>
    );
}
