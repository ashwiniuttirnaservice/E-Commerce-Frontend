# Commit message convention (client)

## Format

First line (the subject):

```
<type>(<scope>): <short summary> DD_Month_YYYY_HH_MM
```

- `<type>`: `feat`, `fix`, `chore`, `refactor`, `style`, `docs`, `test`, etc.
- `<scope>`: the area touched, e.g. `ui`, `admin`, `api`.
- `<short summary>`: imperative, lowercase, no trailing period.
- Timestamp: `date "+%d_%B_%Y_%H_%M"` output, suffixed with ``.

Body: a numbered list, one point per logical change, with the file(s)/module in
parentheses where it helps.

## Rules

1. Never use `Co-Authored-By: Claude...` lines.
2. Never run `git commit` — only prepare the message and open the editor for
   the user to review and confirm.
3. Never run `git commit --amend`, `--no-verify`, or `--force`.
4. Stage specific files with `git add <files>` — never `-A` or `.`.
5. When writing into `.git/COMMIT_EDITMSG` (or any commit message file), never
   remove or edit the `#`-prefixed comment lines git appends below the
   message (the "Please enter the commit message...", branch name, and
   "Changes to be committed" list) — only write/replace the message text
   above them.

## Example (original message, kept for reference)

```
feat(ui): replace inline SVG/emoji icons with lucide-react 26_December_2026_15_34

1. Install lucide-react and add it as a dependency (package.json, package-lock.json)
2. Replace hand-rolled SVG icon components with Lucide icons in the site header (src/components/SiteHeader.js): cart, account, search, mobile menu
3. Swap trust-badge and value-prop SVG paths for Lucide icons on home and about pages (src/app/page.js, src/app/about/page.js)
4. Replace contact-info SVG icons and add a send icon to the contact form (src/app/contact/page.js)
5. Add a logout icon to the account page (src/app/account/page.js)
6. Replace order-progress check, empty-state, and line-item icons on the orders page; swap text arrows for ArrowRight (src/app/my-orders/page.js)
7. Add section icons and a place-order check icon to checkout (src/app/checkout/page.js)
8. Replace empty-cart and remove-item SVGs, swap emoji/arrows for icons on the cart page (src/app/cart/page.js)
9. Replace search and empty-state SVGs, add a filter icon on the products listing page (src/app/products/page.js)
10. Add add-to-cart and success-message icons on the product detail page (src/app/products/[slug]/page.js)
11. Add Lucide icons to add/delete/toggle actions across all admin pages: categories, coupons, products, customers, reviews, and the admin layout's mobile menu
```
