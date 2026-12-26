# Decisions

Back to [PROJECT.md](../PROJECT.md).

Running log of notable choices on this project and the reasoning behind
them — so a later change doesn't accidentally undo something deliberate.
Newest at the top.

---

### Accordion, Input (with file/upload mode), Image, ImageModal, FilePreview ported from `gdp-progessive-web`

A sister project (`~/Desktop/gp/gdp-progessive-web`) already had well-built,
dependency-light versions of these. Ported rather than rebuilt from scratch,
with these deliberate changes on the way in:

- Dropped its `cn`/`clsx`/`tailwind-merge` helper — replaced with a one-line
  local class-joiner, to avoid two new dependencies for something this small.
- Dropped its bundled placeholder PNG asset — replaced with a generic
  `ImageOff` Lucide icon fallback, rather than copying another project's
  image file in.
- Retheamed all colors from their `primary-*` Tailwind scale to this
  project's `brand`/`accent` tokens.
- Translated all UI strings (Marathi in the source) to English.
- `react-hot-toast` **was** installed (the one new dependency that came with
  this port) — used by `Input`'s file mode to show a "file too large" error.
  Confirmed with the user before installing.

### No general UI library (no shadcn/Radix/MUI)

Considered when asked to build a reusable `Input` component. Decided against
pulling one in: the project already has a `.input` Tailwind utility class, a
theme (`brand`/`accent` tokens), and `lucide-react` for icons — a styled-input
wrapper built on those is simpler and smaller than reconciling a whole second
styling convention. Default to hand-building shared components on top of
existing Tailwind + theme unless something is genuinely complex enough to
justify a dependency (file upload UI was judged complex enough; a plain
styled `<input>` was not).

### lucide-react for all icons, no exceptions

Replaced every hand-rolled inline SVG icon, emoji icon, and text symbol
(`★`, `✓`, `→`) across the entire client app with `lucide-react` icons.
Chosen for: per-icon imports (tree-shakeable, keeps bundles small — relevant
since most pages are Client Components already), zero runtime deps, and it's
what the rest of the Next.js/Tailwind ecosystem defaults to.

**Caveat discovered along the way:** this version of `lucide-react` dropped
all brand/logo icons (Instagram, Facebook, Twitter, etc.) for trademark
reasons — only `X` survived, since it doubles as a generic shape. Custom
brand marks live in `components/icons/BrandIcons.js` instead.

### Color/font theme, split into its own file

Centralized the Tailwind v4 `@theme` block (previously inline in
`globals.css`) into `src/styles/tailwind-theme.css`, imported once. Palette
and type choices were pulled from a reference design (ShopWave, a Dribbble
landing page the user pointed at) rather than invented from scratch — indigo
brand color, warm-orange accent, Plus Jakarta Sans headings + Inter body.

**Bug caught during this work:** `globals.css` had referenced `'Inter'` as a
font-family string from the start, but it was never actually loaded (no
`next/font`, no Google Fonts `<link>`) — it had silently been falling back to
the OS system font the whole time. Fixed by loading both fonts properly via
`next/font/google` in `layout.js`.

### `projectConfig.js` as the single source of brand identity

Project name, tagline, contact details, and social links were hardcoded in
several places (header, footer, contact page, admin login, about page copy).
Centralized into one config object so changing the brand means editing one
file.

### Prettier: 4-space indentation

Set up `.prettierrc` with `tabWidth: 4` and a `npm run format` script,
scoped to the `client/` folder only (not `api/`), per explicit request.
