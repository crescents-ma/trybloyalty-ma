// Locales of trybloyalty.ma. French stays at the root so every ranking URL is unchanged.
export type Locale = 'fr' | 'ar' | 'darija' | 'en' | 'es';

export interface LocaleInfo {
  code: Locale;
  htmlLang: string;
  hreflang: string;
  dir: 'ltr' | 'rtl';
  prefix: string;
  short: string;
  name: string;
  ogLocale: string;
}

export const LOCALES: Record<Locale, LocaleInfo> = {
  fr: { code: 'fr', htmlLang: 'fr-MA', hreflang: 'fr-MA', dir: 'ltr', prefix: '', short: 'FR', name: 'Français', ogLocale: 'fr_MA' },
  ar: { code: 'ar', htmlLang: 'ar', hreflang: 'ar', dir: 'rtl', prefix: '/ar', short: 'ع', name: 'العربية', ogLocale: 'ar_AR' },
  darija: { code: 'darija', htmlLang: 'ar-MA', hreflang: 'ar-MA', dir: 'rtl', prefix: '/darija', short: 'دارجة', name: 'الدارجة', ogLocale: 'ar_MA' },
  en: { code: 'en', htmlLang: 'en-MA', hreflang: 'en-MA', dir: 'ltr', prefix: '/en', short: 'EN', name: 'English', ogLocale: 'en_US' },
  es: { code: 'es', htmlLang: 'es-MA', hreflang: 'es-MA', dir: 'ltr', prefix: '/es', short: 'ES', name: 'Español', ogLocale: 'es_ES' },
};

export const LOCALE_ORDER: Locale[] = ['fr', 'darija', 'ar', 'en', 'es'];
export const TRANSLATED: Locale[] = ['ar', 'darija', 'en', 'es'];

export const SITE = 'https://trybloyalty.ma';

export type PageKey = 'home' | 'product' | 'useCases' | 'pricing' | 'contact' | 'cndp' | 'news';

// Local paths per locale, plus the sister sites' equivalents (taken from the
// hreflang tags of the previous site: .com = world, .fr = France, .es = Spain).
export const ROUTES: Record<PageKey, { local: Partial<Record<Locale, string>>; sisters: { en: string; 'fr-FR': string; 'es-ES': string } }> = {
  home: {
    local: { fr: '/', ar: '/ar', darija: '/darija', en: '/en', es: '/es' },
    sisters: { en: 'https://trybloyalty.com/', 'fr-FR': 'https://trybloyalty.fr/', 'es-ES': 'https://trybloyalty.es/' },
  },
  product: {
    local: { fr: '/produit', ar: '/ar/produit', darija: '/darija/produit', en: '/en/product', es: '/es/producto' },
    sisters: { en: 'https://trybloyalty.com/product', 'fr-FR': 'https://trybloyalty.fr/produit', 'es-ES': 'https://trybloyalty.es/producto' },
  },
  useCases: {
    local: { fr: '/cas-utilisation', ar: '/ar/cas-utilisation', darija: '/darija/cas-utilisation', en: '/en/use-cases', es: '/es/casos-de-uso' },
    sisters: { en: 'https://trybloyalty.com/use-cases', 'fr-FR': 'https://trybloyalty.fr/cas-utilisation', 'es-ES': 'https://trybloyalty.es/casos-de-uso' },
  },
  pricing: {
    local: { fr: '/tarifs', ar: '/ar/tarifs', darija: '/darija/tarifs', en: '/en/pricing', es: '/es/precios' },
    sisters: { en: 'https://trybloyalty.com/pricing', 'fr-FR': 'https://trybloyalty.fr/tarifs', 'es-ES': 'https://trybloyalty.es/precio' },
  },
  contact: {
    local: { fr: '/contact', ar: '/ar/contact', darija: '/darija/contact', en: '/en/contact', es: '/es/contacto' },
    sisters: { en: 'https://trybloyalty.com/contact', 'fr-FR': 'https://trybloyalty.fr/contact', 'es-ES': 'https://trybloyalty.es/contacto' },
  },
  cndp: {
    local: { fr: '/cndp', ar: '/ar/cndp', darija: '/darija/cndp', en: '/en/cndp', es: '/es/cndp' },
    sisters: { en: 'https://trybloyalty.com/gdpr', 'fr-FR': 'https://trybloyalty.fr/rgpd', 'es-ES': 'https://trybloyalty.es/rgpd' },
  },
  news: {
    local: { fr: '/news' },
    sisters: { en: 'https://trybloyalty.com/news', 'fr-FR': 'https://trybloyalty.fr/news', 'es-ES': 'https://trybloyalty.es/noticias' },
  },
};

export function path(key: PageKey, locale: Locale): string {
  return ROUTES[key].local[locale] ?? ROUTES[key].local.fr!;
}

export function abs(p: string): string {
  return p.startsWith('http') ? p : SITE + (p === '/' ? '/' : p);
}

/** hreflang alternates for a page: every local version + the three sister sites + x-default (.com). */
export function alternates(key: PageKey): { hreflang: string; href: string }[] {
  const r = ROUTES[key];
  const out: { hreflang: string; href: string }[] = [];
  for (const l of LOCALE_ORDER) {
    const p = r.local[l];
    if (p) out.push({ hreflang: LOCALES[l].hreflang, href: abs(p) });
  }
  out.push({ hreflang: 'en', href: r.sisters.en });
  out.push({ hreflang: 'fr-FR', href: r.sisters['fr-FR'] });
  out.push({ hreflang: 'es-ES', href: r.sisters['es-ES'] });
  out.push({ hreflang: 'x-default', href: r.sisters.en });
  return out;
}

// Contact details and outbound links carried over from the previous site.
export const CONTACT = {
  phones: ['+212 667 60 02 62', '+212 663 86 44 45'],
  phonesTel: ['+212667600262', '+212663864445'],
  whatsapp: '212667600262',
  email: 'support@tryb.business',
  app: 'https://app.trybcard.com/',
  scanner: 'https://app.trybcard.com/scanner-app/fr/',
  api: 'https://app.swaggerhub.com/apis-docs/CRESCENTS/TRYBLoyalty/2.0.0',
  reseller: 'https://affiliate.trybloyalty.com/register?lang=fr&utm_source=website-ma&utm_medium=referral&utm_content=footer-link',
  social: {
    facebook: 'https://facebook.com/trybbusiness/',
    instagram: 'https://instagram.com/trybofficial/',
    linkedin: 'https://www.linkedin.com/company/trybofficial',
    youtube: 'https://youtube.com/@trybofficial',
  },
};

export const LEGAL = {
  privacy: '/tpost/0u4als1ir1-politique-de-confidentialit',
  terms: '/tpost/ol5p0o6sp1-conditions-dutilisation',
  acceptable: '/tpost/4ghtpeeb61-politique-dutilisation-acceptable',
  cookies: '/tpost/bem8x98971-politique-de-cookies',
  subscription: '/tpost/lrfjpxb1k1-contrat-dabonnement',
  whiteLabel: '/tpost/sgh83hp4l1-politique-de-marque-prive',
};

// The aggregate rating the previous site published on every page (kept as-is, now also shown on the page).
export const RATING = { value: '4.9', count: '7812', best: '5', worst: '0' };
