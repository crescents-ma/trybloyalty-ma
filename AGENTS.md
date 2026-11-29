# AGENTS.md — rules for anyone (human or AI) changing trybloyalty.ma

Website of TRYB Loyalty for the Moroccan market. Static Astro site, deployed on Vercel from `main`
(project `trybloyalty-ma`, preview at https://trybloyalty-ma.vercel.app). See README.md for the file layout.

## 1. Every piece of content exists in all five languages

**Whenever you add or change visible content, add or change it in all five locales in the same change.**
Never ship a page, section, button, FAQ, form label or landing page in French only.

| Locale | Prefix | hreflang | Notes |
|---|---|---|---|
| Français (source) | `/` | `fr-MA` | Master copy; write it first |
| الدارجة | `/darija` | `ar-MA` | Moroccan Darija in Arabic script, natural merchant wording |
| العربية | `/ar` | `ar` | Modern Standard Arabic |
| English | `/en` | `en-MA` | |
| Español | `/es` | `es-MA` | Neutral Spanish, tú form |

Where translations live:
- Core pages (home, product, use cases, pricing, contact, CNDP): `src/i18n/pages/<locale>.ts` — same shape as `fr.ts`.
- Buttons, navigation, form labels, landing/hub interface text: `src/i18n/ui.ts`.
- Landing pages (pillar, card types, trades): French in `src/data/landing/types-pages.ts` and `industry-pages.ts`;
  translations in `src/data/landing/i18n/<locale>-types.ts` and `<locale>-industries.ts` (same order, same `key`).
- Localized URLs of landing pages and hubs: `src/data/landing/slugs.ts`. Add a row for every new landing page.

Translation rules:
- Translate for search, not word for word: use the terms people in Morocco type in that language.
- Terminology: a loyalty stamp is "ختم / الأختام" in Arabic (client's choice) and "تامبون / التامبونات" in Darija.
- Keep brand and product names in Latin script: TRYB Loyalty, Apple Wallet, Google Wallet, PUSH, CNDP, PWA, API, plan names.
- `title` ≤ 60 characters (≤ 65 for Arabic scripts), `description` 120–160 characters, keyword in title, H1 and intro.
- Never invent statistics, client names, testimonials or product features. Product facts come from `src/i18n/pages/fr.ts`
  and from the client's confirmations below.
- Blog articles (`src/data/posts.json`) are French only, as on the previous site (the News section stays French).
  Translated landing pages do not link to individual French articles. New blog articles should get translated versions
  at localized URLs when they are added.

## 2. Never break existing rankings

Every URL of the previous Tilda site keeps its exact path, title, meta description, H1 and canonical.
URLs that no longer exist are 301-redirected in `vercel.json`. After every change:

```bash
npm run build && python3 scripts/seo-diff.py
```

It must print `0 problem(s)`. Do not edit `seo/seo_preservation_map.csv`.
Every page also keeps the Product/AggregateRating markup (`productRating` in `src/lib/schema.ts`).

## 3. Product facts confirmed by the client

- Gift cards: the recipient receives the card by email with a link to install it. The amount is loaded manually at the
  till (scanner app) or online through the merchant's own payment gateway via the API (Business plan only).
- Memberships, multipass and gift cards are paid at the merchant's till or on the merchant's website with the merchant's
  own payment gateway. TRYB Loyalty does not collect payments.
- TRYB works with parapharmacies, not pharmacies. Never write about pharmacies, medicines or prescriptions.
- Prices: only Start yearly (390 DH/month) is confirmed; other prices are placeholders until the client sends them.

## 4. Before you push

- `npm run build` passes and `scripts/seo-diff.py` prints `0 problem(s)`.
- No broken internal links (every `href="/..."` resolves to a file in `dist/`).
- New pages are in the sitemap (`src/pages/sitemap.xml.ts`) with hreflang alternates for all five languages.
- Work that would break the live preview goes on a branch first; merge into `main` when complete.
