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
    name: 'Standard Store',
    shortName: 'Standard',
    tagline: 'Quality products, fast delivery, and easy returns.',
    description: 'Standard e-commerce storefront',

    // No image file exists yet — the logo is rendered as styled text
    // (see `.logo` in globals.css / src/styles/tailwind-theme.css).
    // Once a real logo image is added (e.g. public/logo.svg), set
    // `logo.src` and swap the <span>/<p> logo markup for an <Image>.
    logo: {
        text: 'Standard Store',
        src: null,
        alt: 'Standard Store logo',
    },

    contact: {
        email: 'support@example.com',
        phone: '+91-00000-00000',
        address: 'Pune, Maharashtra, India',
    },

    social: {
        instagram: 'https://instagram.com/yourstore',
        twitter: 'https://x.com/yourstore',
        facebook: 'https://facebook.com/yourstore',
    },

    footer: {
        copyrightName: 'Standard Store',
        taglineShort:
            'Quality products, fast delivery, and easy returns — your everyday online store.',
        strip: 'Secure payments · Easy returns · Fast delivery',
    },
};

export default projectConfig;
