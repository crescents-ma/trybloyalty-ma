import type { Locale } from '../../i18n/config';

// Localized URL of every landing page and hub, keyed by its French URL.
// ar and darija reuse the French slug under their prefix (same rule as the core pages).
type Row = Record<Exclude<Locale, 'fr'>, string>;
const fr = (k: string, en: string, es: string): [string, Row] => [k, { ar: `/ar${k}`, darija: `/darija${k}`, en: `/en${en}`, es: `/es${es}` }];

export const LANDING_SLUGS: Record<string, Row> = Object.fromEntries([
  fr('/carte-de-fidelite-digitale', '/digital-loyalty-card', '/tarjeta-de-fidelidad-digital'),
  fr('/carte-fidelite-tampons', '/stamp-card', '/tarjeta-de-sellos'),
  fr('/carte-fidelite-cashback', '/cashback-card', '/tarjeta-cashback'),
  fr('/carte-abonnement-fidelite', '/membership-card', '/tarjeta-de-bono'),
  fr('/carte-fidelite-points', '/points-card', '/tarjeta-de-puntos'),
  fr('/carte-remise-fidelite', '/discount-card', '/tarjeta-de-descuento'),
  fr('/carte-multipass', '/multipass-card', '/tarjeta-multipass'),
  fr('/coupon-numerique', '/digital-coupon', '/cupon-digital'),
  fr('/carte-cadeau-numerique', '/digital-gift-card', '/tarjeta-regalo-digital'),
  fr('/programme-fidelite/cafe-restaurant', '/loyalty-program/cafe-restaurant', '/programa-de-fidelidad/cafeteria-restaurante'),
  fr('/programme-fidelite/salon-beaute-barbier', '/loyalty-program/beauty-salon-barber', '/programa-de-fidelidad/salon-de-belleza-barberia'),
  fr('/programme-fidelite/parapharmacie', '/loyalty-program/parapharmacy', '/programa-de-fidelidad/parafarmacia'),
  fr('/programme-fidelite/salle-de-sport', '/loyalty-program/gym', '/programa-de-fidelidad/gimnasio'),
  fr('/programme-fidelite/boutique-commerce', '/loyalty-program/retail-store', '/programa-de-fidelidad/tienda'),
  fr('/programme-fidelite/boulangerie-patisserie', '/loyalty-program/bakery', '/programa-de-fidelidad/panaderia-pasteleria'),
  // hubs
  fr('/types-de-cartes', '/card-types', '/tipos-de-tarjetas'),
  fr('/programme-fidelite', '/loyalty-program', '/programa-de-fidelidad'),
]);

/** URL of a landing page/hub in a locale, from its French URL. */
export function landingPath(frSlug: string, locale: Locale): string {
  return locale === 'fr' ? frSlug : LANDING_SLUGS[frSlug]?.[locale] ?? frSlug;
}
