/**
 * Single source of truth for project identity — name, tagline, logo,
 * contact details, etc. Import from here instead of hardcoding these
 * values again in pages/components, so changing the brand means
 * editing one file instead of grepping the whole app.
 *
 * Usage:
 *   import { projectConfig } from '../config/projectConfig';
 *   <p>{projectConfig.name}</p>
 */

export const projectConfig = {
    name: 'Shree Kala Trading',
    shortName: 'Shree Kala',
    tagline: 'Quality products, fast delivery, and easy returns.',
    description: 'Shree Kala Trading online store',

    // Image files live in src/assets (logo-mark.png, logo-full.png) and are
    // rendered by components/Logo.jsx. The two text lines sit beside the mark.
    logo: {
        text: 'Shree Kala',
        subtext: 'Trading',
        alt: 'Shree Kala Trading logo',
    },

    contact: {
        email: 'support@example.com',
        phone: '9370919162',
        phoneAlt: '9890211843',
        address:
            'Shop No-8054, Roongtha Shopping Hub, Kamod Nagar, Nashik - 422009',
    },

    social: {
        instagram: 'https://instagram.com/yourstore',
        twitter: 'https://x.com/yourstore',
        facebook: 'https://facebook.com/yourstore',
    },

    footer: {
        copyrightName: 'Shree Kala Trading',
        taglineShort:
            'Quality products, fast delivery, and easy returns — your everyday online store.',
        strip: 'Secure payments · Easy returns · Fast delivery',
    },
};

export default projectConfig;
