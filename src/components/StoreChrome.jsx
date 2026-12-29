'use client';

import { usePathname } from 'next/navigation';
import BirthdayPopup from './BirthdayPopup';

/** Wraps shop pages in the store header and footer; admin pages have their own layout. */
export default function StoreChrome({ header, footer, children }) {
    const pathname = usePathname();
    const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');

    if (isAdmin) return <main>{children}</main>;

    return (
        <>
            {header}
            <main className="container min-h-[60vh] pb-16 pt-8">
                {children}
            </main>
            {footer}
            <BirthdayPopup />
        </>
    );
}
