# Architecture

Back to [PROJECT.md](../PROJECT.md).

Next.js 16, App Router, React 19, Tailwind CSS v4. Talks to a separate
backend (`../api`, NestJS) over `/api/*`, proxied via `rewrites()` in
`next.config.js` to `process.env.BACKEND_URL` (defaults to
`http://localhost:4000`).

## Folder layout

```
client/
├── PROJECT.md, docs/          — project docs (this file's folder)
├── next.config.js             — API rewrite proxy, agentUpgrade off
├── .prettierrc, .prettierignore
├── src/
│   ├── app/                   — App Router: one folder per route
│   │   ├── layout.js          — root layout: fonts, <Toaster/>, header/footer
│   │   ├── globals.css        — base styles, @theme import, .btn/.input/etc.
│   │   ├── page.js            — home
│   │   ├── about/, contact/, account/, cart/, checkout/, my-orders/,
│   │   │   products/, products/[slug]/
│   │   └── admin/             — admin/layout.js (auth check + sidebar nav)
│   │       ├── login/, dashboard/, products/, categories/, coupons/,
│   │       │   customers/, orders/, reviews/
│   ├── components/
│   │   ├── SiteHeader.js, SiteFooter.js
│   │   ├── icons/BrandIcons.js
│   │   └── ui/                — Input, Image, ImageModal, FilePreview, accordion/
│   ├── config/projectConfig.js
│   ├── lib/                   — api.js, status.js, imageCompressor.js
│   └── styles/tailwind-theme.css
```

See [components.md](components.md) for what's in `components/`,
[theme.md](theme.md) for `styles/`, and [config.md](config.md) for
`config/projectConfig.js`.

## Routes

Every page under `src/app/` renders through the shared root `layout.js`
(fonts, toaster, header, footer) except nothing opts out of it — there's no
route-group split (e.g. `(storefront)` vs `(admin)`) at the layout level.
`admin/layout.js` nests inside the root layout and adds its own client-side
auth check (`GET /users/me`, redirects to `/admin/login` if the role isn't
`admin`/`staff`) plus the admin sidebar — it does **not** protect routes at
the server/middleware level, just client-side after mount.

## Server vs. Client Components

Only two pages are Server Components (no `'use client'`): the home page
(`app/page.js`) and `about/page.js` — both fetch data directly with `fetch()`
at render time (no loading state needed) and render static content.

**Every other page is a Client Component**, including `cart`, `checkout`,
`products`, `account`, `my-orders`, and all of `admin/*` — each fetches its
own data in `useEffect` via `lib/api.js` and holds local state (filters, form
fields, etc.). This was flagged early as a missed opportunity for SEO/initial
paint on `products` and `products/[slug]` in particular (a crawler sees an
empty shell before the client fetch runs), but hasn't been changed — fine for
authenticated/interactive pages (cart, checkout, admin), less ideal for pages
real customers browse before logging in.

`SiteHeader.js`/`SiteFooter.js`: the header is a Client Component (search
state, mobile menu, active-link highlighting via `usePathname`); the footer
is not — it's static enough to stay a Server Component.

## Data fetching

`src/lib/api.js` wraps `fetch` against the backend (credentials included for
the httpOnly cookie-based auth), used throughout for `GET`/`POST`/`PATCH`/
`DELETE`/`upload`. No React Query / SWR / other data-fetching library — every
page manages its own `useState`/`useEffect` fetch-on-mount pattern directly.

## Fonts & theme

Loaded via `next/font/google` in `layout.js` (Inter + Plus Jakarta Sans), fed
into Tailwind's theme via CSS variables. Full detail in
[theme.md](theme.md).
