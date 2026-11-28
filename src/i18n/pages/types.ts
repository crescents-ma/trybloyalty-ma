// Shape of every locale's page copy. French (fr.ts) is the source; ar, darija, en, es mirror it.
export interface Item { t: string; d: string }
export interface Meta { title: string; description: string; ogTitle?: string }

export interface Plan {
  name: string;
  tagline: string;
  features: string[];
  popular?: boolean;
  /** monthly price in DH per billing period; null = placeholder until the client supplies it */
  price: { monthly: number | null; quarterly: number | null; yearly: number | null };
}

export interface PricingBlock {
  billing: { monthly: string; quarterly: string; yearly: string; perMonth: string; billedQuarterly: string; billedYearly: string; from: string; currency: string };
  popular: string;
  choose: string;
  trialNote: string;
  plans: Plan[];
}

export interface PageCopy {
  home: {
    meta: Meta;
    hero: { h1: string; sub: string; customers: string; cndp: string; note: string };
    press: { title: string };
    why: { h2: string; items: Item[] };
    types: { h2: string; intro: string; items: { name: string; d: string; sample: string }[] };
    how: { h2: string; intro: string; steps: Item[] };
    push: { h2: string; sub: string; items: Item[] };
    scanner: { h2: string; sub: string; d: string; cta: string };
    automate: { h2: string; h2b: string; d: string };
    testimonials: { h2: string; sub: string };
    pricing: { h2: string; sub: string };
    managed: { h2: string; q: string; d: string };
    faq: { h2: string; intro: string; items: { q: string; a: string }[] };
    blog: { h2: string };
    final: { h2: string; sub: string };
  };
  product: {
    meta: Meta;
    h1: string;
    intro: string;
    data: { h2: string; items: Item[] };
    issuing: { h2: string; items: Item[] };
    custom: { h2: string; sub: string; items: Item[] };
    push: { h2: string; sub: string; items: Item[] };
    interactive: { h2: string; sub: string; items: Item[] };
    distribution: { h2: string; online: string; offline: string; items: Item[]; offlineItem: Item };
    scanner: { h2: string; sub: string; d: string };
  };
  useCases: {
    meta: Meta;
    h1: string;
    intro: string;
    labels: { activity: string; growth: string; duration: string };
    groups: { h2: string; cases: { activity: string; growth: string; duration: string; quote: string; text: string; author: string }[] }[];
  };
  pricing: {
    meta: Meta;
    h1: string;
    sub: string;
    trial: string;
    block: PricingBlock;
    compareTitle: string;
    rows: { label: string; values: [string, string, string, string] }[];
    included: { h2: string; items: Item[] };
    managed: { h2: string; q: string; d: string };
  };
  contact: {
    meta: Meta;
    h1: string;
    intro: string;
    call: string;
    subjectLabel: string;
    subjects: string[];
    message: string;
    send: string;
  };
  cndp: {
    meta: Meta;
    h1: string;
    whatH2: string;
    what: string[];
    howH2: string;
    howIntro: string;
    how: string[];
    more: string;
  };
  newsMeta: Meta & { h1: string; intro: string };
}
