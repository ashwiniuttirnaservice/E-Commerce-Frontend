import './globals.css';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';

export const metadata = {
    title: 'Standard Store',
    description: 'Standard e-commerce storefront',
};

const footerShop = [
    { href: '/products', label: 'All products' },
    { href: '/cart', label: 'Cart' },
    { href: '/my-orders', label: 'My orders' },
    { href: '/account', label: 'Account' },
];

const footerSupport = [
    { href: '/about', label: 'About us' },
    { href: '/contact', label: 'Contact us' },
    { href: '/contact', label: 'Shipping & returns' },
    { href: '/contact', label: 'FAQs' },
];

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <SiteHeader />

                <main className="container min-h-[60vh] py-8">{children}</main>

                <footer className="mt-20 bg-slate-900 text-slate-300">
                    <div className="container grid grid-cols-2 gap-8 py-14 sm:grid-cols-4">
                        <div className="col-span-2 sm:col-span-1">
                            <p className="bg-linear-to-r from-brand-400 to-brand-200 bg-clip-text text-lg font-extrabold text-transparent">
                                Standard Store
                            </p>
                            <p className="mt-3 text-sm text-slate-400">
                                Quality products, fast delivery, and easy
                                returns — your everyday online store.
                            </p>
                        </div>

                        <div>
                            <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
                                Shop
                            </h4>
                            <ul className="mt-4 flex flex-col gap-2 text-sm">
                                {footerShop.map((l) => (
                                    <li key={l.label}>
                                        <Link
                                            href={l.href}
                                            className="text-slate-400 hover:text-white"
                                        >
                                            {l.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
                                Support
                            </h4>
                            <ul className="mt-4 flex flex-col gap-2 text-sm">
                                {footerSupport.map((l, i) => (
                                    <li key={i}>
                                        <Link
                                            href={l.href}
                                            className="text-slate-400 hover:text-white"
                                        >
                                            {l.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
                                Get in touch
                            </h4>
                            <ul className="mt-4 flex flex-col gap-2 text-sm text-slate-400">
                                <li>support@example.com</li>
                                <li>+91-00000-00000</li>
                                <li>
                                    <Link
                                        href="/admin/login"
                                        className="hover:text-white"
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
                                © {new Date().getFullYear()} Standard Store. All
                                rights reserved.
                            </p>
                            <p>
                                Secure payments · Easy returns · Fast delivery
                            </p>
                        </div>
                    </div>
                </footer>
            </body>
        </html>
    );
}
