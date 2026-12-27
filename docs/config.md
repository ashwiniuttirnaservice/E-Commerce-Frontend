# Project config

Back to [PROJECT.md](../PROJECT.md).

**`src/config/projectConfig.js`** is the single source of truth for project
identity — name, tagline, logo, contact details, social links. Change the
brand here once instead of hunting down every page/component that hardcodes
"Shree Kala Trading", an email address, etc.

```js
import { projectConfig } from '../config/projectConfig';
<p>{projectConfig.name}</p>;
```

## Shape

| Key                                                 | What it's for                                                                                                                                                                                                                                                                                        |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name` / `shortName`                                | Full and short display name. `name` is used as the `<title>` (`layout.js` metadata) and in several body-copy mentions (`about` page).                                                                                                                                                                |
| `tagline` / `description`                           | `description` → `<meta name="description">`. `tagline` is a short one-liner, currently unused directly (see `footer.taglineShort` for the one actually shown).                                                                                                                                       |
| `logo.text` / `logo.src` / `logo.alt`               | `logo.text` is what renders today — there's no logo **image** file in the project yet (no `public/` folder). `logo.src` is `null` as a placeholder; once a real logo asset exists, set this and swap the `.logo` `<span>`/`<p>` markup (in `SiteHeader.js`, `admin/login/page.js`) for an `<Image>`. |
| `contact.email` / `.phone` / `.address`             | Used in the footer (as `mailto:`/`tel:` links) and the `/contact` page's info cards.                                                                                                                                                                                                                 |
| `social.instagram` / `.twitter` / `.facebook`       | Full URLs. `SiteFooter.js` only renders an icon for a platform whose URL is non-empty — leave one blank (`''`) to hide it rather than linking nowhere.                                                                                                                                               |
| `footer.copyrightName` / `.taglineShort` / `.strip` | What actually appears in the footer: brand name, the longer descriptive line under it, and the "Secure payments · Easy returns · Fast delivery" bottom strip.                                                                                                                                        |

## Where it's used today

- `app/layout.js` — page `<title>`/description, footer brand/tagline/contact/copyright (via `SiteFooter.js`)
- `components/SiteHeader.js` — header logo text
- `components/SiteFooter.js` — everything footer-related, social row
- `app/admin/login/page.js` — admin login logo text
- `app/contact/page.js` — email/phone/address info cards
- `app/about/page.js` — two body-copy mentions of the store name

If you add a new page/component that needs the brand name, email, etc., pull
it from `projectConfig` rather than typing the literal string again.
