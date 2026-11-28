// Full XML sitemap: every indexable page in every language, with hreflang alternates, plus all blog articles.
// (The previous site's sitemap listed only 7 pages and its blog sitemap returned 404.)
import { ROUTES, LOCALE_ORDER, alternates, abs, type PageKey } from '../i18n/config';
import posts from '../data/posts.json';
import { LANDING, landingAlternates } from '../data/landing';
import { landingPath } from '../data/landing/slugs';

export function GET() {
  const now = new Date().toISOString().slice(0, 10);
  const urls: string[] = [];
  for (const key of Object.keys(ROUTES) as PageKey[]) {
    const alts = alternates(key);
    const altXml = alts.map((a) => `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join('');
    for (const l of LOCALE_ORDER) {
      const p = ROUTES[key].local[l];
      if (!p) continue;
      urls.push(`<url><loc>${abs(p)}</loc><lastmod>${now}</lastmod>${altXml}</url>`);
    }
  }
  // landing pages and hubs in every language, each with its hreflang cluster
  for (const key of [...LANDING.map((l) => l.key ?? l.slug), '/types-de-cartes', '/programme-fidelite']) {
    const altXml = landingAlternates(key).map((a) => `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join('');
    for (const l of LOCALE_ORDER) urls.push(`<url><loc>${abs(landingPath(key, l))}</loc><lastmod>${now}</lastmod>${altXml}</url>`);
  }
  for (const p of posts) {
    urls.push(`<url><loc>${abs(p.path)}</loc><lastmod>${(p.date || now).slice(0, 10)}</lastmod></url>`);
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
