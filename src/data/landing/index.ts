import type { LandingPage } from './types';
import type { Locale } from '../../i18n/config';
import { LOCALES, LOCALE_ORDER, abs } from '../../i18n/config';
import { typePages } from './types-pages';
import { industryPages } from './industry-pages';
import { landingPath } from './slugs';
import posts from '../posts.json';
import { pages as arTypes } from './i18n/ar-types';
import { pages as arInd } from './i18n/ar-industries';
import { pages as darTypes } from './i18n/darija-types';
import { pages as darInd } from './i18n/darija-industries';
import { pages as enTypes } from './i18n/en-types';
import { pages as enInd } from './i18n/en-industries';
import { pages as esTypes } from './i18n/es-types';
import { pages as esInd } from './i18n/es-industries';

const withKey = (p: LandingPage[]) => p.map((x) => ({ ...x, key: x.key ?? x.slug }));

/** Landing pages per locale, split into card types (incl. pillar) and trades. */
export const BY_LOCALE: Record<Locale, { types: LandingPage[]; industries: LandingPage[] }> = {
  fr: { types: withKey(typePages), industries: withKey(industryPages) },
  ar: { types: arTypes, industries: arInd },
  darija: { types: darTypes, industries: darInd },
  en: { types: enTypes, industries: enInd },
  es: { types: esTypes, industries: esInd },
};

export const pagesFor = (l: Locale) => [...BY_LOCALE[l].types, ...BY_LOCALE[l].industries];
export const LANDING = pagesFor('fr');

/** Short label + href for a related French slug (landing page, hub or blog article), in a locale. */
export function linkFor(frSlug: string, l: Locale): { href: string; label: string; kind: string } | null {
  const page = pagesFor(l).find((p) => p.key === frSlug);
  if (page) return { href: page.slug, label: page.h1, kind: page.kind };
  if (l === 'fr') {
    const post = posts.find((x) => x.path === frSlug);
    if (post) return { href: post.path, label: post.h1, kind: 'article' };
  }
  return null; // blog articles are French only
}

/** hreflang alternates of a landing page or hub (by French slug); x-default = French version. */
export function landingAlternates(frSlug: string) {
  const out = LOCALE_ORDER.map((l) => ({ hreflang: LOCALES[l].hreflang, href: abs(landingPath(frSlug, l)) }));
  out.push({ hreflang: 'x-default', href: abs(frSlug) });
  return out;
}

export const HUB_KEYS = { types: '/types-de-cartes', industries: '/programme-fidelite' } as const;
