import './globals.css';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';
import { projectConfig } from '../config/projectConfig';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
    subsets: ['latin'],
    weight: ['600', '700', '800'],
    variable: '--font-jakarta',
    display: 'swap',
});

export const metadata = {
    title: projectConfig.name,
    description: projectConfig.description,
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
            <body>
                <Toaster position="top-right" />
                <SiteHeader />

                <main className="container min-h-[60vh] py-8">{children}</main>

                <SiteFooter />
            </body>
        </html>
    );
}
