# Components

Back to [PROJECT.md](../PROJECT.md).

## Layout (`src/components/`)

| File                | What it is                                                                                                                                                                                                                   |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SiteHeader.js`     | Sticky top nav — logo, search, cart/account links, mobile menu. Client component (uses `usePathname`/`useRouter`/state).                                                                                                     |
| `SiteFooter.js`     | Dark footer — brand/tagline, social links (from `projectConfig.social`), Shop/Support link columns, contact info (`mailto:`/`tel:` links with icons), copyright strip.                                                       |
| `BirthdayPopup.jsx` | Birthday greeting shown for 5 seconds on each page load of the store (not admin). Name, message and duration are constants at the top of the file; photo is `src/assets/birthday-photo.webp`. Rendered by `StoreChrome.jsx`. |

## Brand icons (`src/components/icons/BrandIcons.js`)

`lucide-react` dropped all brand/logo icons for trademark reasons — only `X`
(Twitter) survived, since it's also a generic shape. `InstagramIcon` and
`FacebookIcon` are small faithful inline SVG marks kept here as the one place
to add any other brand/payment-provider logo the app needs later, instead of
inlining one next to whatever component first needs it.

## UI primitives (`src/components/ui/`)

### `Input.jsx`

One component, two modes:

- **Text-like** (`type="text"`, `"email"`, `"password"`, etc.) — label,
  optional leading icon (pass any Lucide icon as `icon={Search}`), optional
  `clearable` "x" button, error/helper text below, built on the existing
  `.input` Tailwind utility class (`globals.css`).
- **`type="file"`** — switches to a dropzone: optional drag-and-drop
  (`draggable`), optional client-side image compression (`compress`, see
  `lib/imageCompressor.js`), optional thumbnail previews (`preview`, via
  `FilePreview.jsx`), optional `maxFileSizeMB` (shows a `react-hot-toast`
  error if exceeded), and (with `clearable`) an "x" that resets the picked
  file(s).

Ported from a sister project (`gdp-progessive-web`) and adapted: dropped its
`cn`/`clsx`/`tailwind-merge` dependency (replaced with a one-line local
class-joiner), dropped its bundled placeholder PNG (replaced with a generic
`ImageOff` icon fallback in `Image.jsx`), retheamed from `primary-*` to this
project's `brand`/`accent` tokens, and translated all UI strings to English.

### `Image.jsx`

`<img>` wrapper: loading skeleton, error state with a retry button, lazy
loading by default, optional `zoomable` (click opens `ImageModal.jsx`).

### `FilePreview.jsx`

Preview for a locally-selected `File` (not yet uploaded) — images render as a
thumbnail via `Image.jsx`; anything else (PDF/doc/etc.) renders as a filename
link that opens the file in a new tab. Uses `URL.createObjectURL`, never
touches the network.

### `ImageModal.jsx`

Full-screen zoomed image viewer, rendered via `createPortal` straight onto
`document.body`. Closes on backdrop click, the X button, or Escape; locks
page scroll while open.

### `accordion/` (compound component)

```jsx
import Accordion from '../components/ui/accordion';

<Accordion defaultOpenId="shipping">
    <Accordion.Item id="shipping">
        <Accordion.Header>Shipping & returns</Accordion.Header>
        <Accordion.Body>...</Accordion.Body>
    </Accordion.Item>
</Accordion>;
```

Single-open-at-a-time group, animated with a CSS `grid-template-rows`
transition (no JS height-measuring, works with dynamically-sized content).
Ported from `gdp-progessive-web`; chevron swapped for Lucide's `ChevronDown`,
colors retheamed to `brand-600`.

**Not yet wired into any page** — available for the checkout "add new
address" toggle (currently a plain `<details>`) and for a future FAQ section.

## Where icons live

- General-purpose icons: import directly from `lucide-react` wherever used.
- Brand/logo marks lucide doesn't have: `components/icons/BrandIcons.js`.
