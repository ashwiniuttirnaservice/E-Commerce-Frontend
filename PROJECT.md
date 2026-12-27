# Shree Kala Trading — client

Index for the frontend's project-level documentation. Each linked file covers
one topic in more depth than belongs here. Start here, then follow a link.

- **[docs/architecture.md](docs/architecture.md)** — folder structure, App
  Router layout, server vs. client components, data fetching.
- **[docs/components.md](docs/components.md)** — what's in `src/components`
  (UI primitives, icons, accordion), what each does, and when to reach for it.
- **[docs/theme.md](docs/theme.md)** — the `brand`/`accent` color tokens,
  fonts, and how `tailwind-theme.css` wires into Tailwind.
- **[docs/config.md](docs/config.md)** — `projectConfig.js`: what it holds and
  how to change the brand name, contact details, social links, etc.
- **[docs/decisions.md](docs/decisions.md)** — a running log of notable
  choices made on this project (why X was picked over Y) and the reasoning,
  so a later change doesn't accidentally undo something deliberate.

## Quick facts

- **Framework:** Next.js 16 (App Router), React 19, Tailwind CSS v4.
- **Icons:** [lucide-react](https://lucide.dev) everywhere, plus a handful of
  custom brand-logo SVGs the library doesn't ship (see `components.md`).
- **No general UI library** (no shadcn/Radix/MUI) — shared inputs/accordion
  etc. are hand-built on top of plain Tailwind, see `decisions.md` for why.
- **Formatting:** `npm run format` (Prettier, 4-space indent, single quotes —
  see `.prettierrc`).
- **Commit message convention:** `.claude/rules/commit-message.md`.
