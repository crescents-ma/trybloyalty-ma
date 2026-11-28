import { SITE, RATING, CONTACT, abs } from '../i18n/config';

// Same Product + AggregateRating block the previous site carried on every page (keeps the review stars).
export const productRating = {
  '@context': 'http://schema.org/',
  '@type': 'Product',
  name: 'TRYB Loyalty',
  aggregateRating: { '@type': 'AggregateRating', ratingValue: RATING.value, bestRating: RATING.best, worstRating: RATING.worst, ratingCount: RATING.count },
};

export const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: 'TRYB Loyalty',
  url: `${SITE}/`,
  logo: `${SITE}/images/tryb-loyalty-logo.png`,
  email: CONTACT.email,
  telephone: CONTACT.phonesTel[0],
  address: { '@type': 'PostalAddress', addressLocality: 'Tanger', addressCountry: 'MA' },
  sameAs: Object.values(CONTACT.social).concat(['https://trybloyalty.com/', 'https://trybloyalty.fr/', 'https://trybloyalty.es/']),
};

export const website = (lang: string) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  name: 'TRYB Loyalty',
  url: `${SITE}/`,
  inLanguage: lang,
  publisher: { '@id': `${SITE}/#organization` },
});

export const service = (description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Cartes de fidélité',
  provider: { '@type': 'Organization', name: 'TRYB Loyalty' },
  areaServed: 'MA',
  description,
});

export const faq = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
});

export const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
});

export const article = (p: { path: string; h1: string; description?: string | null; date?: string | null; cover?: string | null }) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: p.h1,
  description: p.description ?? undefined,
  inLanguage: 'fr-MA',
  mainEntityOfPage: { '@type': 'WebPage', '@id': abs(p.path) },
  image: p.cover ? abs(p.cover) : undefined,
  datePublished: p.date ? p.date.replace(' ', 'T') + ':00+01:00' : undefined,
  author: { '@type': 'Organization', name: 'TRYB Loyalty', url: `${SITE}/` },
  publisher: { '@id': `${SITE}/#organization` },
});
