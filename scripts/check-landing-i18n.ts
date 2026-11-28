// Checks that every landing page exists in every locale with the same structure as the French source.
// usage: node --experimental-strip-types scripts/check-landing-i18n.ts [locale] [types|industries]
import { typePages } from '../src/data/landing/types-pages.ts';
import { industryPages } from '../src/data/landing/industry-pages.ts';
import { LANDING_SLUGS } from '../src/data/landing/slugs.ts';

const [onlyLocale, onlyGroup] = process.argv.slice(2);
const locales = onlyLocale ? [onlyLocale] : ['ar', 'darija', 'en', 'es'];
const groups = (onlyGroup ? [onlyGroup] : ['types', 'industries']) as ('types' | 'industries')[];
let problems = 0;
const fail = (m: string) => { problems++; console.log('FAIL', m); };

for (const l of locales) {
  for (const g of groups) {
    const src = g === 'types' ? typePages : industryPages;
    let mod: any;
    try { mod = await import(`../src/data/landing/i18n/${l}-${g}.ts`); } catch (e) { fail(`${l}-${g}.ts missing or invalid: ${(e as Error).message}`); continue; }
    const pages = mod.pages as any[];
    if (!Array.isArray(pages) || pages.length !== src.length) { fail(`${l}-${g}: expected ${src.length} pages, got ${pages?.length}`); continue; }
    src.forEach((f, i) => {
      const p = pages[i];
      const id = `${l} ${f.slug}`;
      if (p.key !== f.slug) fail(`${id}: key ${p.key} should be ${f.slug}`);
      if (p.slug !== LANDING_SLUGS[f.slug][l as 'en']) fail(`${id}: slug ${p.slug} should be ${LANDING_SLUGS[f.slug][l as 'en']}`);
      if (p.kind !== f.kind) fail(`${id}: kind`);
      const maxT = l === 'ar' || l === 'darija' ? 65 : 60;
      if (!p.title || p.title.length > maxT) fail(`${id}: title length ${p.title?.length} > ${maxT}`);
      if (!p.description || p.description.length < 120 || p.description.length > 160) fail(`${id}: description length ${p.description?.length}`);
      for (const k of ['sections', 'steps', 'faq'] as const) if (p[k]?.length !== f[k].length) fail(`${id}: ${k} ${p[k]?.length} != ${f[k].length}`);
      if (JSON.stringify(p.related) !== JSON.stringify(f.related)) fail(`${id}: related must equal the French related array`);
      if (JSON.stringify(p.pass?.color) !== JSON.stringify(f.pass.color)) fail(`${id}: pass.color must stay ${f.pass.color}`);
      const words = JSON.stringify([p.intro, p.sections, p.steps, p.example, p.faq]).split(/\s+/).length;
      const fw = JSON.stringify([f.intro, f.sections, f.steps, f.example, f.faq]).split(/\s+/).length;
      if (words < fw * 0.7) fail(`${id}: only ${words} words vs ${fw} in French (too short)`);
      if (/pharmaci(e|es)\b|pharmacy\b|farmacia\b|صيدلي/i.test(JSON.stringify(p).replace(/para-?pharmac[^\s"]*|parafarmacia[^\s"]*|شبه\s?(?:ال)?صيدل[^\s"]*|(?:ال)?بارا\s?فارما[^\s"]*|(?:ال)?باراصيدل[^\s"]*/gi, ''))) fail(`${id}: mentions pharmacies`);
    });
    console.log(`${l}-${g}: checked`);
  }
}
console.log(problems ? `${problems} problem(s)` : 'OK');
process.exit(problems ? 1 : 0);
