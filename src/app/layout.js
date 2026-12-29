import './globals.css';
import { Poppins, Source_Serif_4 } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';
import StoreChrome from '../components/StoreChrome';
import { projectConfig } from '../config/projectConfig';

const poppins = Poppins({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-body',
    display: 'swap',
});

const sourceSerif = Source_Serif_4({
    subsets: ['latin'],
    weight: ['600', '700', '800'],
    variable: '--font-heading',
    display: 'swap',
});

export const metadata = {
    title: projectConfig.name,
    description: projectConfig.description,
};

const BACKEND = process.env.BACKEND_URL || 'http://localhost:4000';

/** Data for the header menus; cached for 5 minutes. */
async function fetchNavData(path, fallback) {
    try {
        const res = await fetch(`${BACKEND}/api${path}`, {
            next: { revalidate: 300 },
        });
        if (!res.ok) return fallback;
        return await res.json();
    } catch {
        return fallback;
    }
}

export default async function RootLayout({ children }) {
    const [categories, productPage, siteContent] = await Promise.all([
        fetchNavData('/categories', []),
        fetchNavData('/products?limit=100&sort=-createdAt', { items: [] }),
        fetchNavData('/site-content', {
            announcements: [],
            priceTiles: [],
        }),
    ]);
    const brands = [
        ...new Set(productPage.items.map((p) => p.brand).filter(Boolean)),
    ].sort((a, b) => a.localeCompare(b));

    return (
        <html
            lang="en"
            className={`${poppins.variable} ${sourceSerif.variable}`}
        >
            <body>
                <Toaster position="top-right" />
                <StoreChrome
                    header={
                        <SiteHeader
                            categories={categories}
                            brands={brands}
                            announcements={siteContent.announcements}
                            priceTiles={siteContent.priceTiles}
                        />
                    }
                    footer={<SiteFooter />}
                >
                    {children}
                </StoreChrome>
            </body>
        </html>
    );
}
