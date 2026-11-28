// Schema for the French SEO landing pages (card types, trades, pillar).
export interface LandingPage {
  /** URL path, e.g. "/carte-fidelite-tampons" */
  slug: string;
  /** French URL of this page (= slug for French pages); links translations together */
  key?: string;
  kind: 'pillar' | 'type' | 'industry';
  /** main search query the page targets */
  keyword: string;
  /** <title>, max 60 characters */
  title: string;
  /** meta description, 140–160 characters */
  description: string;
  h1: string;
  /** 2–3 sentences under the H1 */
  intro: string;
  /** the wallet pass shown in the hero */
  pass: { shop: string; label: string; value: string; stamps?: number; color: string };
  /** 4–6 content sections; paragraphs are plain text (no HTML) */
  sections: { h2: string; paragraphs: string[]; bullets?: string[] }[];
  /** how to launch it with TRYB Loyalty, 3–4 real steps */
  steps: { t: string; d: string }[];
  /** an illustrative scenario, always presented as an example (no fake client names or results) */
  example: { title: string; text: string };
  faq: { q: string; a: string }[];
  /** slugs of related landing pages (and blog paths) */
  related: string[];
}
