# Theme

Back to [PROJECT.md](../PROJECT.md).

Single source of the visual theme: **`src/styles/tailwind-theme.css`**,
imported once from `src/app/globals.css` (`@import '../styles/tailwind-theme.css';`).
Everything inside its `@theme { ... }` block is a Tailwind v4 CSS-first
config — each `--color-brand-600` token is generated into real utility
classes automatically (`bg-brand-600`, `text-brand-600`, `border-brand-600`,
...), no `tailwind.config.js` needed.

## Colors

| Token                                     | Hex                   | Use                                                                                                                                                                 |
| ----------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `brand-50`…`brand-900`                    | `#eef2ff` → `#332c85` | Indigo/violet — primary brand color. Buttons, links, active nav state, logo gradient. Core shade is `brand-600` (`#5b4fe5`).                                        |
| `accent-50`/`100`/`300`/`500`/`600`/`700` | `#fff1ec` → `#d8411f` | Warm orange — secondary CTAs, badges, hover highlights that need to stand out from the indigo brand color (e.g. admin-login footer link, hero "Learn more" button). |
| `ink`                                     | `#111827`             | Near-black, used for heading text.                                                                                                                                  |
| `sale`                                    | `#e11d48`             | Rose/red — sale price text, error text, form validation errors.                                                                                                     |

**Where the palette came from:** picked to match a reference landing-page
design (ShopWave on Dribbble) the user pointed at — indigo/violet primary +
warm-orange accent + near-black headings. Not an arbitrary choice; keep both
scales if restyling rather than introducing a third color family.

## Fonts

- **`font-sans`** (body text) → Inter
- **`font-display`** (headings, logo) → Plus Jakarta Sans, falling back to Inter

Both are loaded via `next/font/google` in `src/app/layout.js`:

```js
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jakarta = Plus_Jakarta_Sans({
    subsets: ['latin'],
    weight: ['600', '700', '800'],
    variable: '--font-jakarta',
});
```

`next/font` exposes each as a CSS variable (`--font-inter`, `--font-jakarta`)
via `className` on `<html>`; `tailwind-theme.css`'s `--font-sans`/
`--font-display` just point at those variables. **Important:** before this,
`globals.css` referenced `'Inter'` as a literal font-family string but never
actually loaded it — it was silently falling back to the OS system font the
whole time. If fonts ever look wrong, check that `layout.js` still sets
`className={`${inter.variable} ${jakarta.variable}`}` on `<html>`.

`h1`/`h2`/`h3`/`.logo` in `globals.css` apply `font-display`; body text and
everything else defaults to `font-sans`.

## Changing the theme

Edit `src/styles/tailwind-theme.css` only — don't redeclare `@theme` blocks
elsewhere. To add a new color scale (e.g. a third accent), follow the same
`--color-<name>-<shade>` pattern and it becomes usable as a Tailwind class
immediately, no rebuild step beyond the normal dev server reload.
