import type { LandingPage } from './types';
import { typePages } from './types-pages';
import { industryPages } from './industry-pages';
import posts from '../posts.json';

export const LANDING: LandingPage[] = [...typePages, ...industryPages];
export const bySlug = (s: string) => LANDING.find((p) => p.slug === s);

/** Short label + href for any related slug (landing page or blog article). */
export function linkFor(slug: string): { href: string; label: string; kind: string } | null {
  const l = bySlug(slug);
  if (l) return { href: l.slug, label: l.h1, kind: l.kind };
  const p = posts.find((x) => x.path === slug);
  if (p) return { href: p.path, label: p.h1, kind: 'article' };
  return null;
}

export const HUBS = {
  types: { path: '/types-de-cartes', label: 'Types de cartes' },
  industries: { path: '/programme-fidelite', label: 'Par secteur' },
};
