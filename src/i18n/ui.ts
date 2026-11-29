import type { Locale } from './config';

export interface UI {
  nav: { product: string; useCases: string; pricing: string; news: string; contact: string; login: string; cardTypes: string; features: string };
  cta: { demo: string; trial: string; pricing: string; whatsapp: string; readMore: string; allPosts: string };
  lang: string;
  skip: string;
  menu: string;
  close: string;
  rating: (v: string, n: string) => string;
  footer: { tagline: string; madeIn: string; rights: string; product: string; company: string; legal: string; countries: string; privacy: string; terms: string; security: string; cookies: string; cndp: string; api: string; reseller: string; follow: string };
  form: {
    title: string; intro: string; name: string; business: string; phone: string; email: string; city: string; cities: string[]; other: string;
    submit: string; consent: string; privacy: string; terms: string; sent: string; error: string; required: string;
  };
  phone: { addStamp: string; reset: string; reward: string; notifTitle: string; notifBody: string; notifReward: string; client: string; stamps: string; rewardLabel: string; rewardValue: string; shop: string };
  breadcrumbHome: string;
  placeholder: { logos: string; testimonials: string; price: string };
}

const fr: UI = {
  nav: { product: 'Produit', useCases: "Cas d'utilisation", pricing: 'Tarifs', news: 'Actualités', contact: 'Contact', login: 'Connexion', cardTypes: 'Types de cartes', features: 'Fonctionnalités' },
  cta: { demo: 'Réserver une démo', trial: 'Essai gratuit 14 jours', pricing: 'Voir les tarifs', whatsapp: 'Écrire sur WhatsApp', readMore: "Lire l'article", allPosts: 'Tous les articles' },
  lang: 'Langue',
  skip: 'Aller au contenu',
  menu: 'Menu',
  close: 'Fermer',
  rating: (v, n) => `${v.replace('.', ',')}/5 sur ${Number(n).toLocaleString('fr-FR')} avis`,
  footer: { tagline: 'La plateforme de cartes de fidélité digitales pour les commerces au Maroc.', madeIn: 'Fait avec soin à Tanger, Maroc', rights: 'Tous droits réservés.', product: 'Produit', company: 'Entreprise', legal: 'Légal', countries: 'Pays', privacy: 'Confidentialité', terms: 'Conditions', security: 'Sécurité', cookies: 'Cookies', cndp: 'CNDP', api: 'API', reseller: 'Devenir revendeur', follow: 'Suivez-nous' },
  form: {
    title: 'Réservez votre démo gratuite', intro: 'Un conseiller vous montre la plateforme en 20 minutes et répond à vos questions.',
    name: 'Nom complet', business: 'Nom du commerce', phone: 'Téléphone', email: 'E-mail', city: 'Ville', cities: ['Casablanca', 'Rabat', 'Tanger', 'Marrakech', 'Agadir', 'Fès'], other: 'Autre',
    submit: 'Planifier une démo en ligne', consent: 'En envoyant ce formulaire, vous acceptez notre', privacy: 'Politique de confidentialité', terms: 'CGU',
    sent: 'Merci ! Nous vous contactons sous un jour ouvrable.', error: "L'envoi a échoué. Écrivez-nous sur WhatsApp ou appelez-nous.", required: 'Champ obligatoire',
  },
  phone: { addStamp: 'Ajouter un tampon', reset: 'Recommencer', reward: 'Votre café est offert', notifTitle: 'Café Zellige', notifBody: 'Plus que 2 visites avant votre café offert.', notifReward: 'Félicitations ! Votre café offert vous attend.', client: 'CLIENT', stamps: 'TAMPONS', rewardLabel: 'RÉCOMPENSE', rewardValue: '1 café offert', shop: 'Café Zellige' },
  breadcrumbHome: 'Accueil',
  placeholder: { logos: 'Logos clients à fournir', testimonials: 'Témoignages à fournir', price: 'Prix à fournir' },
};

const en: UI = {
  nav: { product: 'Product', useCases: 'Use cases', pricing: 'Pricing', news: 'News', contact: 'Contact', login: 'Log in', cardTypes: 'Card types', features: 'Features' },
  cta: { demo: 'Book a demo', trial: 'Free 14-day trial', pricing: 'See pricing', whatsapp: 'Message us on WhatsApp', readMore: 'Read the article', allPosts: 'All articles' },
  lang: 'Language', skip: 'Skip to content', menu: 'Menu', close: 'Close',
  rating: (v, n) => `${v}/5 from ${Number(n).toLocaleString('en-US')} reviews`,
  footer: { tagline: 'The digital loyalty card platform for businesses in Morocco.', madeIn: 'Made with care in Tangier, Morocco', rights: 'All rights reserved.', product: 'Product', company: 'Company', legal: 'Legal', countries: 'Countries', privacy: 'Privacy', terms: 'Terms', security: 'Security', cookies: 'Cookies', cndp: 'CNDP', api: 'API', reseller: 'Become a reseller', follow: 'Follow us' },
  form: {
    title: 'Book your free demo', intro: 'An advisor walks you through the platform in 20 minutes and answers your questions.',
    name: 'Full name', business: 'Business name', phone: 'Phone', email: 'Email', city: 'City', cities: ['Casablanca', 'Rabat', 'Tangier', 'Marrakesh', 'Agadir', 'Fez'], other: 'Other',
    submit: 'Schedule an online demo', consent: 'By sending this form you accept our', privacy: 'Privacy policy', terms: 'Terms of use',
    sent: 'Thank you! We will contact you within one business day.', error: 'Sending failed. Message us on WhatsApp or call us.', required: 'Required field',
  },
  phone: { addStamp: 'Add a stamp', reset: 'Start again', reward: 'Your coffee is free', notifTitle: 'Café Zellige', notifBody: 'Only 2 visits left until your free coffee.', notifReward: 'Congratulations! Your free coffee is waiting.', client: 'CUSTOMER', stamps: 'STAMPS', rewardLabel: 'REWARD', rewardValue: '1 free coffee', shop: 'Café Zellige' },
  breadcrumbHome: 'Home',
  placeholder: { logos: 'Client logos to supply', testimonials: 'Testimonials to supply', price: 'Price to supply' },
};

const es: UI = {
  nav: { product: 'Producto', useCases: 'Casos de uso', pricing: 'Precios', news: 'Noticias', contact: 'Contacto', login: 'Acceder', cardTypes: 'Tipos de tarjetas', features: 'Funciones' },
  cta: { demo: 'Reservar una demo', trial: 'Prueba gratis 14 días', pricing: 'Ver precios', whatsapp: 'Escríbenos por WhatsApp', readMore: 'Leer el artículo', allPosts: 'Todos los artículos' },
  lang: 'Idioma', skip: 'Ir al contenido', menu: 'Menú', close: 'Cerrar',
  rating: (v, n) => `${v.replace('.', ',')}/5 en ${Number(n).toLocaleString('es-ES')} reseñas`,
  footer: { tagline: 'La plataforma de tarjetas de fidelidad digitales para comercios en Marruecos.', madeIn: 'Hecho con cariño en Tánger, Marruecos', rights: 'Todos los derechos reservados.', product: 'Producto', company: 'Empresa', legal: 'Legal', countries: 'Países', privacy: 'Privacidad', terms: 'Condiciones', security: 'Seguridad', cookies: 'Cookies', cndp: 'CNDP', api: 'API', reseller: 'Hazte distribuidor', follow: 'Síguenos' },
  form: {
    title: 'Reserva tu demo gratuita', intro: 'Un asesor te enseña la plataforma en 20 minutos y responde a tus preguntas.',
    name: 'Nombre completo', business: 'Nombre del comercio', phone: 'Teléfono', email: 'Correo electrónico', city: 'Ciudad', cities: ['Casablanca', 'Rabat', 'Tánger', 'Marrakech', 'Agadir', 'Fez'], other: 'Otra',
    submit: 'Programar una demo online', consent: 'Al enviar este formulario aceptas nuestra', privacy: 'Política de privacidad', terms: 'Condiciones de uso',
    sent: '¡Gracias! Te contactamos en un día laborable.', error: 'El envío ha fallado. Escríbenos por WhatsApp o llámanos.', required: 'Campo obligatorio',
  },
  phone: { addStamp: 'Añadir un sello', reset: 'Empezar de nuevo', reward: 'Tu café es gratis', notifTitle: 'Café Zellige', notifBody: 'Solo 2 visitas más para tu café gratis.', notifReward: '¡Enhorabuena! Tu café gratis te espera.', client: 'CLIENTE', stamps: 'SELLOS', rewardLabel: 'PREMIO', rewardValue: '1 café gratis', shop: 'Café Zellige' },
  breadcrumbHome: 'Inicio',
  placeholder: { logos: 'Logos de clientes pendientes', testimonials: 'Testimonios pendientes', price: 'Precio pendiente' },
};

const ar: UI = {
  nav: { product: 'المنتج', useCases: 'حالات الاستخدام', pricing: 'الأسعار', news: 'المقالات', contact: 'اتصل بنا', login: 'تسجيل الدخول', cardTypes: 'أنواع البطاقات', features: 'الميزات' },
  cta: { demo: 'احجز عرضًا تجريبيًا', trial: 'تجربة مجانية لمدة 14 يومًا', pricing: 'اطّلع على الأسعار', whatsapp: 'راسلنا على واتساب', readMore: 'اقرأ المقال', allPosts: 'كل المقالات' },
  lang: 'اللغة', skip: 'انتقل إلى المحتوى', menu: 'القائمة', close: 'إغلاق',
  rating: (v, n) => `${v}/5 من ${Number(n).toLocaleString('en-US')} تقييم`,
  footer: { tagline: 'منصة بطاقات الولاء الرقمية للمتاجر في المغرب.', madeIn: 'صُنع بعناية في طنجة، المغرب', rights: 'جميع الحقوق محفوظة.', product: 'المنتج', company: 'الشركة', legal: 'قانوني', countries: 'الدول', privacy: 'الخصوصية', terms: 'الشروط', security: 'الأمان', cookies: 'ملفات تعريف الارتباط', cndp: 'CNDP', api: 'API', reseller: 'كن موزّعًا', follow: 'تابعنا' },
  form: {
    title: 'احجز عرضك التجريبي المجاني', intro: 'يعرض عليك أحد مستشارينا المنصة في 20 دقيقة ويجيب عن أسئلتك.',
    name: 'الاسم الكامل', business: 'اسم المتجر', phone: 'الهاتف', email: 'البريد الإلكتروني', city: 'المدينة', cities: ['الدار البيضاء', 'الرباط', 'طنجة', 'مراكش', 'أكادير', 'فاس'], other: 'أخرى',
    submit: 'حدّد موعد العرض عبر الإنترنت', consent: 'بإرسال هذا النموذج فإنك توافق على', privacy: 'سياسة الخصوصية', terms: 'شروط الاستخدام',
    sent: 'شكرًا لك! سنتواصل معك خلال يوم عمل واحد.', error: 'تعذّر الإرسال. راسلنا على واتساب أو اتصل بنا.', required: 'حقل إلزامي',
  },
  phone: { addStamp: 'أضف ختمًا', reset: 'ابدأ من جديد', reward: 'قهوتك مجانية', notifTitle: 'مقهى الزليج', notifBody: 'تبقّت زيارتان فقط على قهوتك المجانية.', notifReward: 'تهانينا! قهوتك المجانية في انتظارك.', client: 'العميل', stamps: 'الأختام', rewardLabel: 'المكافأة', rewardValue: 'قهوة مجانية', shop: 'مقهى الزليج' },
  breadcrumbHome: 'الرئيسية',
  placeholder: { logos: 'شعارات العملاء (قريبًا)', testimonials: 'آراء العملاء (قريبًا)', price: 'السعر (قريبًا)' },
};

const darija: UI = {
  nav: { product: 'المنتوج', useCases: 'أمثلة', pricing: 'الأثمنة', news: 'المقالات', contact: 'تواصل معانا', login: 'دخول', cardTypes: 'أنواع الكارطات', features: 'شنو كاين' },
  cta: { demo: 'حجز ديمو', trial: 'جرّب فابور 14 يوم', pricing: 'شوف الأثمنة', whatsapp: 'كتب لينا فواتساب', readMore: 'قرا المقال', allPosts: 'كاع المقالات' },
  lang: 'اللغة', skip: 'دوز للمحتوى', menu: 'القائمة', close: 'سدّ',
  rating: (v, n) => `${v}/5 على ${Number(n).toLocaleString('en-US')} تقييم`,
  footer: { tagline: 'المنصة ديال كارطات الفيدليتي الديجيتال للمحلات فالمغرب.', madeIn: 'تصاوبات بالمعقول فطنجة، المغرب', rights: 'جميع الحقوق محفوظة.', product: 'المنتوج', company: 'الشركة', legal: 'قانوني', countries: 'البلدان', privacy: 'الخصوصية', terms: 'الشروط', security: 'الأمان', cookies: 'الكوكيز', cndp: 'CNDP', api: 'API', reseller: 'ولّي موزّع', follow: 'تبعنا' },
  form: {
    title: 'حجز الديمو ديالك فابور', intro: 'واحد من الفريق ديالنا غادي يورّيك المنصة ف 20 دقيقة ويجاوبك على الأسئلة ديالك.',
    name: 'السمية الكاملة', business: 'سمية المحل', phone: 'التيليفون', email: 'الإيميل', city: 'المدينة', cities: ['كازا', 'الرباط', 'طنجة', 'مراكش', 'أكادير', 'فاس'], other: 'مدينة خرا',
    submit: 'حجز ديمو أونلاين', consent: 'ملّي كتصيفط هاد الفورمولير، راك متافق مع', privacy: 'سياسة الخصوصية', terms: 'شروط الاستعمال',
    sent: 'شكرا! غادي نتاصلو بيك ف نهار خدمة.', error: 'ماتصيفطش. كتب لينا فواتساب ولا عيّط لينا.', required: 'خاصك تعمر هادي',
  },
  phone: { addStamp: 'زيد تامبون', reset: 'عاود من اللول', reward: 'القهوة ديالك فابور', notifTitle: 'قهوة الزليج', notifBody: 'باقي ليك غير جوج زيارات وتاخد القهوة فابور.', notifReward: 'مبروك! القهوة ديالك فابور كتسناك.', client: 'الكليان', stamps: 'التامبونات', rewardLabel: 'الكادو', rewardValue: 'قهوة فابور', shop: 'قهوة الزليج' },
  breadcrumbHome: 'الرئيسية',
  placeholder: { logos: 'لوغوات الكليان (قريبا)', testimonials: 'شهادات الكليان (قريبا)', price: 'الثمن (قريبا)' },
};

export const UI_STRINGS: Record<Locale, UI> = { fr, en, es, ar, darija };
export const ui = (l: Locale) => UI_STRINGS[l];
