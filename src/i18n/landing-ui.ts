import type { Locale } from './config';

// Interface text of the landing pages and hubs, in every locale.
export interface LandingUI {
  toc: string; launch: string; launchH2: string; faqH2: string; relatedH2: string;
  kinds: { article: string; industry: string; type: string; pillar: string };
  fromPrice: string; trial14: string; cndp: string;
  trialH2: string; trialLead: string; offer: string;
  typesHub: { label: string; title: string; description: string; h1: string; intro: string };
  industriesHub: { label: string; title: string; description: string; h1: string; intro: string };
  hubCta: string;
  home: { sectors: string; compare: string };
  footer: { digitalCard: string; cardTypes: string; sectors: string };
  industries: string[]; // same order as INDUSTRY_KEYS
}

const fr: LandingUI = {
  toc: 'Sur cette page', launch: 'Lancer avec TRYB Loyalty', launchH2: 'Lancer votre carte avec TRYB Loyalty', faqH2: 'Questions fréquentes', relatedH2: 'À voir aussi',
  kinds: { article: 'Article', industry: 'Secteur', type: 'Carte', pillar: 'Guide' },
  fromPrice: 'À partir de 390 DH / mois', trial14: 'Essai gratuit 14 jours', cndp: 'Conforme CNDP',
  trialH2: 'Essayez gratuitement pendant 14 jours', trialLead: 'Sans carte bancaire, puis 60 jours satisfait ou remboursé. Votre carte est prête en moins de 15 minutes.',
  offer: 'À partir de 390 DH par mois, essai gratuit de 14 jours',
  typesHub: { label: 'Types de cartes', title: 'Types de cartes de fidélité digitales | TRYB Loyalty', description: 'Tampons, cashback, abonnement, points, remise, multipass, coupon ou carte cadeau : comparez les 8 cartes de fidélité digitales TRYB Loyalty au Maroc.', h1: 'Les 8 types de cartes de fidélité digitales', intro: 'Chaque commerce a sa mécanique idéale. Choisissez la carte qui correspond à votre panier moyen et à la fréquence de visite de vos clients, dans Apple Wallet et Google Wallet.' },
  industriesHub: { label: 'Par secteur', title: 'Programme de fidélité par secteur au Maroc | TRYB Loyalty', description: 'Cafés, restaurants, salons, parapharmacies, salles de sport, boutiques, boulangeries : un programme de fidélité digital adapté à chaque commerce au Maroc.', h1: 'Un programme de fidélité pour chaque commerce', intro: "Les clients d'un café ne reviennent pas au même rythme que ceux d'un salon ou d'une boutique. Voici comment adapter votre carte de fidélité digitale à votre secteur." },
  hubCta: 'Pas sûr de la carte qui vous convient ? On vous conseille gratuitement.',
  home: { sectors: 'Par secteur', compare: 'Comparer les 8 types de cartes' },
  footer: { digitalCard: 'Carte de fidélité digitale', cardTypes: 'Types de cartes', sectors: 'Secteurs' },
  industries: ['Cafés et restaurants', 'Salons de beauté et barbiers', 'Parapharmacies', 'Salles de sport', 'Boutiques et commerces', 'Boulangeries et pâtisseries'],
};

const en: LandingUI = {
  toc: 'On this page', launch: 'Launch with TRYB Loyalty', launchH2: 'Launch your card with TRYB Loyalty', faqH2: 'Frequently asked questions', relatedH2: 'See also',
  kinds: { article: 'Article', industry: 'Industry', type: 'Card', pillar: 'Guide' },
  fromPrice: 'From 390 DH / month', trial14: 'Free 14-day trial', cndp: 'CNDP compliant',
  trialH2: 'Try it free for 14 days', trialLead: 'No bank card needed, then a 60-day money-back guarantee. Your card is ready in under 15 minutes.',
  offer: 'From 390 DH per month, free 14-day trial',
  typesHub: { label: 'Card types', title: 'Digital loyalty card types | TRYB Loyalty', description: 'Stamps, cashback, membership, points, discount, multipass, coupon or gift card: compare the 8 TRYB Loyalty digital loyalty cards for businesses in Morocco.', h1: 'The 8 types of digital loyalty cards', intro: 'Every business has its ideal reward mechanic. Pick the card that matches your average basket and how often your customers visit, in Apple Wallet and Google Wallet.' },
  industriesHub: { label: 'By industry', title: 'Loyalty programs by industry in Morocco | TRYB Loyalty', description: 'Cafés, restaurants, salons, parapharmacies, gyms, shops and bakeries: a digital loyalty program adapted to every type of business in Morocco.', h1: 'A loyalty program for every business', intro: "Café customers don't come back at the same pace as salon or shop customers. Here is how to adapt your digital loyalty card to your industry." },
  hubCta: 'Not sure which card suits you? Get free advice.',
  home: { sectors: 'By industry', compare: 'Compare the 8 card types' },
  footer: { digitalCard: 'Digital loyalty card', cardTypes: 'Card types', sectors: 'Industries' },
  industries: ['Cafés and restaurants', 'Beauty salons and barbers', 'Parapharmacies', 'Gyms', 'Shops and retail', 'Bakeries and pastry shops'],
};

const es: LandingUI = {
  toc: 'En esta página', launch: 'Lanzar con TRYB Loyalty', launchH2: 'Lanza tu tarjeta con TRYB Loyalty', faqH2: 'Preguntas frecuentes', relatedH2: 'Ver también',
  kinds: { article: 'Artículo', industry: 'Sector', type: 'Tarjeta', pillar: 'Guía' },
  fromPrice: 'Desde 390 DH / mes', trial14: 'Prueba gratis 14 días', cndp: 'Conforme a la CNDP',
  trialH2: 'Pruébalo gratis durante 14 días', trialLead: 'Sin tarjeta bancaria y con 60 días de garantía de devolución. Tu tarjeta está lista en menos de 15 minutos.',
  offer: 'Desde 390 DH al mes, prueba gratis de 14 días',
  typesHub: { label: 'Tipos de tarjetas', title: 'Tipos de tarjetas de fidelidad digitales | TRYB Loyalty', description: 'Sellos, cashback, bono, puntos, descuento, multipass, cupón o tarjeta regalo: compara las 8 tarjetas de fidelidad digitales de TRYB Loyalty en Marruecos.', h1: 'Los 8 tipos de tarjetas de fidelidad digitales', intro: 'Cada comercio tiene su mecánica ideal. Elige la tarjeta que encaja con tu ticket medio y con la frecuencia de visita de tus clientes, en Apple Wallet y Google Wallet.' },
  industriesHub: { label: 'Por sector', title: 'Programa de fidelidad por sector en Marruecos | TRYB Loyalty', description: 'Cafeterías, restaurantes, salones, parafarmacias, gimnasios, tiendas y panaderías: un programa de fidelidad digital adaptado a cada comercio en Marruecos.', h1: 'Un programa de fidelidad para cada comercio', intro: 'Los clientes de una cafetería no vuelven al mismo ritmo que los de un salón o una tienda. Así puedes adaptar tu tarjeta de fidelidad digital a tu sector.' },
  hubCta: '¿No sabes qué tarjeta te conviene? Te asesoramos gratis.',
  home: { sectors: 'Por sector', compare: 'Comparar los 8 tipos de tarjetas' },
  footer: { digitalCard: 'Tarjeta de fidelidad digital', cardTypes: 'Tipos de tarjetas', sectors: 'Sectores' },
  industries: ['Cafeterías y restaurantes', 'Salones de belleza y barberías', 'Parafarmacias', 'Gimnasios', 'Tiendas y comercios', 'Panaderías y pastelerías'],
};

const ar: LandingUI = {
  toc: 'في هذه الصفحة', launch: 'الإطلاق مع TRYB Loyalty', launchH2: 'أطلق بطاقتك مع TRYB Loyalty', faqH2: 'الأسئلة الشائعة', relatedH2: 'اطّلع أيضًا على',
  kinds: { article: 'مقال', industry: 'قطاع', type: 'بطاقة', pillar: 'دليل' },
  fromPrice: 'ابتداءً من 390 درهم / شهر', trial14: 'تجربة مجانية لمدة 14 يومًا', cndp: 'مطابق للجنة CNDP',
  trialH2: 'جرّب مجانًا لمدة 14 يومًا', trialLead: 'دون بطاقة بنكية، مع ضمان استرداد المبلغ لمدة 60 يومًا. بطاقتك جاهزة في أقل من 15 دقيقة.',
  offer: 'ابتداءً من 390 درهم شهريًا، تجربة مجانية لمدة 14 يومًا',
  typesHub: { label: 'أنواع البطاقات', title: 'أنواع بطاقات الولاء الرقمية | TRYB Loyalty', description: 'أختام، استرداد نقدي، اشتراك، نقاط، خصم، باقة مسبقة الدفع، قسيمة أو بطاقة هدية: قارن بين بطاقات الولاء الرقمية الثماني من TRYB Loyalty في المغرب.', h1: 'الأنواع الثمانية لبطاقات الولاء الرقمية', intro: 'لكل متجر آلية المكافأة التي تناسبه. اختر البطاقة التي تلائم متوسط سلة مشترياتك وعدد زيارات عملائك، في Apple Wallet وGoogle Wallet.' },
  industriesHub: { label: 'حسب القطاع', title: 'برنامج الولاء حسب القطاع في المغرب | TRYB Loyalty', description: 'مقاهٍ، مطاعم، صالونات، شبه صيدليات، قاعات رياضة، متاجر ومخابز: برنامج ولاء رقمي يناسب كل نشاط تجاري في المغرب.', h1: 'برنامج ولاء لكل نشاط تجاري', intro: 'لا يعود زبائن المقهى بنفس وتيرة زبائن الصالون أو المتجر. إليك كيف تكيّف بطاقة الولاء الرقمية مع قطاعك.' },
  hubCta: 'لست متأكدًا من البطاقة المناسبة لك؟ نقدّم لك المشورة مجانًا.',
  home: { sectors: 'حسب القطاع', compare: 'قارن بين أنواع البطاقات الثمانية' },
  footer: { digitalCard: 'بطاقة الولاء الرقمية', cardTypes: 'أنواع البطاقات', sectors: 'القطاعات' },
  industries: ['المقاهي والمطاعم', 'صالونات التجميل والحلاقة', 'شبه الصيدليات', 'قاعات الرياضة', 'المتاجر والمحلات', 'المخابز والحلويات'],
};

const darija: LandingUI = {
  toc: 'فهاد الصفحة', launch: 'بدا مع TRYB Loyalty', launchH2: 'طلق الكارطة ديالك مع TRYB Loyalty', faqH2: 'الأسئلة اللي كتتعاود', relatedH2: 'شوف حتى',
  kinds: { article: 'مقال', industry: 'قطاع', type: 'كارطة', pillar: 'دليل' },
  fromPrice: 'من 390 درهم / الشهر', trial14: 'جرّب فابور 14 يوم', cndp: 'مطابق لـ CNDP',
  trialH2: 'جرّب فابور 14 يوم', trialLead: 'بلا كارطة بنكية، ومن بعد 60 يوم إلا ما عجبكش نرجعو ليك فلوسك. الكارطة ديالك كتوجد ف أقل من 15 دقيقة.',
  offer: 'من 390 درهم فالشهر، تجربة فابور 14 يوم',
  typesHub: { label: 'أنواع الكارطات', title: 'أنواع كارطات الفيدليتي ديجيتال | TRYB Loyalty', description: 'التامبونات، الكاشباك، الأبونمون، النقط، الريميز، Multipass، الكوبون ولا كارطة الكادو: قارن بين 8 كارطات فيدليتي ديجيتال ديال TRYB Loyalty فالمغرب.', h1: '8 أنواع ديال كارطات الفيدليتي ديجيتال', intro: 'كل محل عندو الطريقة اللي كتناسبو. ختار الكارطة اللي كتمشي مع الشرية ديال الكليان ديالك وشحال من مرة كيجيو، فـ Apple Wallet و Google Wallet.' },
  industriesHub: { label: 'على حساب القطاع', title: 'برنامج الفيدليتي على حساب القطاع فالمغرب | TRYB Loyalty', description: 'القهاوي، الريسطورات، الصالونات، البارافارماسي، صالات الرياضة، البوتيكات والمخابز: برنامج فيدليتي ديجيتال مناسب لكل محل فالمغرب.', h1: 'برنامج فيدليتي لكل محل', intro: 'الكليان ديال القهوة ماكيرجعوش بحال الكليان ديال الصالون ولا البوتيك. ها كيفاش تقاد كارطة الفيدليتي ديجيتال على حساب القطاع ديالك.' },
  hubCta: 'ماعارفش أشمن كارطة تناسبك؟ نعاونوك فابور.',
  home: { sectors: 'على حساب القطاع', compare: 'قارن بين 8 أنواع ديال الكارطات' },
  footer: { digitalCard: 'كارطة الفيدليتي ديجيتال', cardTypes: 'أنواع الكارطات', sectors: 'القطاعات' },
  industries: ['القهاوي والريسطورات', 'الصالونات والحلاقة', 'البارافارماسي', 'صالات الرياضة', 'البوتيكات والحوانت', 'المخابز والحلويات'],
};

export const LANDING_UI: Record<Locale, LandingUI> = { fr, en, es, ar, darija };
export const lui = (l: Locale) => LANDING_UI[l];
