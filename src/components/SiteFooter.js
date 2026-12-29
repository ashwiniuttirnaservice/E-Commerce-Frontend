import Link from 'next/link';
import { Mail, MapPin, Phone, X } from 'lucide-react';
import { FacebookIcon, InstagramIcon } from './icons/BrandIcons';
import { LogoFull } from './Logo';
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
        <footer className="wave-bg bg-brand-50 text-slate-700">
            <div className="container pt-12">
                <div className="flex flex-wrap items-center justify-between gap-6 border-b border-brand-200 pb-8">
                    <div className="flex flex-wrap items-center gap-5">
                        <LogoFull className="w-40" />
                        <p className="max-w-md text-sm">
                            {projectConfig.footer.taglineShort}
                        </p>
                    </div>
                    {socialLinks.length > 0 && (
                        <div className="flex items-center gap-3">
                            {socialLinks.map((s) => (
                                <a
                                    key={s.key}
                                    href={projectConfig.social[s.key]}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-white transition hover:bg-brand-700"
                                >
                                    <s.icon size={16} />
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <div className="container grid grid-cols-2 gap-8 py-10 sm:grid-cols-3">
                <div>
                    <h4 className="text-sm font-semibold text-slate-900">
                        Shop
                    </h4>
                    <ul className="mt-4 flex flex-col gap-2 text-sm">
                        {footerShop.map((l) => (
                            <li key={l.label}>
                                <Link
                                    href={l.href}
                                    className="hover:text-brand-700"
                                >
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-slate-900">
                        Support
                    </h4>
                    <ul className="mt-4 flex flex-col gap-2 text-sm">
                        {footerSupport.map((l, i) => (
                            <li key={i}>
                                <Link
                                    href={l.href}
                                    className="hover:text-brand-700"
                                >
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-slate-900">
                        Get in touch
                    </h4>
                    <ul className="mt-4 flex flex-col gap-2 text-sm">
                        <li>
                            <a
                                href={`mailto:${projectConfig.contact.email}`}
                                className="flex items-center gap-2 hover:text-brand-700"
                            >
                                <Mail size={14} />
                                {projectConfig.contact.email}
                            </a>
                        </li>
                        <li>
                            <a
                                href={`tel:${projectConfig.contact.phone}`}
                                className="flex items-center gap-2 hover:text-brand-700"
                            >
                                <Phone size={14} />
                                {projectConfig.contact.phone}
                                {projectConfig.contact.phoneAlt &&
                                    ` / ${projectConfig.contact.phoneAlt}`}
                            </a>
                        </li>
                        <li className="flex items-start gap-2">
                            <MapPin size={14} className="mt-0.5 shrink-0" />
                            <span>{projectConfig.contact.address}</span>
                        </li>
                        <li>
                            <Link
                                href="/admin/login"
                                className="hover:text-brand-700"
                            >
                                Admin login
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-brand-200">
                <div className="container flex flex-col gap-2 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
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
