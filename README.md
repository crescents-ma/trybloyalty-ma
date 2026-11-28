# trybloyalty.ma

> **Read [AGENTS.md](AGENTS.md) before changing anything:** every addition must be translated into all five languages, and existing URLs must keep their SEO.

Website of TRYB Loyalty for the Moroccan market. Static site built with [Astro](https://astro.build), deployed on Vercel.

## Languages and URLs

| Locale | Path prefix | hreflang |
|---|---|---|
| Français (default) | `/` | `fr-MA` |
| الدارجة | `/darija` | `ar-MA` |
| العربية | `/ar` | `ar` |
| English | `/en` | `en-MA` |
| Español | `/es` | `es-MA` |

Sister sites are declared in every hreflang cluster: trybloyalty.com (`en`, `x-default`), trybloyalty.fr (`fr-FR`), trybloyalty.es (`es-ES`).

**SEO rule:** every URL of the previous Tilda site keeps its exact path, title, meta description and H1. Old URLs that no longer exist are 301-redirected in `vercel.json`. Run the check after every change:

```bash
npm run build && python3 scripts/seo-diff.py
```

## Where things live

- `src/i18n/pages/<locale>.ts` – all page copy per language (French is the source)
- `src/i18n/ui.ts` – navigation, buttons, form labels
- `src/i18n/config.ts` – locales, URL map, sister sites, contact details, rating
- `src/data/posts.json` – blog articles migrated from Tilda (`/news/tpost/...`)
- `src/data/legal.json` – legal documents (`/tpost/...`, noindex)
- `src/components/Pricing.astro` – plan cards; prices are in `pricing.block.plans[].price` (null = placeholder)
- `seo/seo_preservation_map.csv` – snapshot of the old site used by `scripts/seo-diff.py`

## Forms

Set `PUBLIC_FORM_ENDPOINT` (any JSON webhook: CRM, Zapier, Make…) to receive demo and contact requests.
Without it, forms open WhatsApp with the details pre-filled.

## Develop

```bash
npm install
npm run dev
```
