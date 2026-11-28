import type { PageCopy } from './types';

// French copy. Titles, meta descriptions, H1s and ranking H2s are kept word for word
// from the previous trybloyalty.ma pages (see SEO preservation map).
const fr: PageCopy = {
  home: {
    meta: {
      title: 'Carte de fidélité numérique et digitale | Plateforme de fidélité TRYB Loyalty Maroc',
      description: 'TRYB Loyalty est la plateforme de fidélité digitale n°1 au Maroc. Créez vos cartes de fidélité numériques personnalisées pour booster vos ventes et fidéliser vos clients.',
      ogTitle: 'Créateur de cartes de fidélité numériques pour Apple Wallet et Google Pay | TRYB Loyalty',
    },
    hero: {
      h1: 'Boostez la fidélité de vos clients avec notre plateforme de cartes de fidélité digitales',
      sub: "Doublez votre taux de fidélisation client et augmentez votre chiffre d'affaires de 30% grâce à l'utilisation de cartes de fidélité numériques",
      customers: '+3 000 entreprises nous font confiance',
      cndp: 'Conforme CNDP, loi 09-08',
      note: 'Commencez petit, passez au forfait supérieur si nécessaire.',
    },
    press: { title: 'Ils parlent de nous' },
    why: {
      h2: 'Pourquoi choisir une carte de fidélité digitale via notre plateforme de fidélisation ?',
      items: [
        { t: 'Rétention clients', d: 'Notre plateforme de fidélité permet de créer des cartes de fidélité digitales qui incitent vos clients à revenir, visite après visite.' },
        { t: 'Valorisation de marque', d: "Une carte de fidélité numérique bien conçue renforce l'image de votre entreprise et montre votre engagement envers vos clients." },
        { t: 'Collecte de données', d: "Suivez les habitudes d'achat de vos clients pour adapter vos offres et améliorer votre service." },
      ],
    },
    types: {
      h2: 'La plateforme de fidélité digitale la plus complète au Maroc',
      intro: 'Choisissez parmi 8 types de cartes de fidélité numériques selon vos objectifs.',
      items: [
        { name: 'Tampons', d: 'Achetez 10 articles et recevez le 11e gratuitement.', sample: '7 / 10' },
        { name: 'Cashback', d: 'Créditez un pourcentage de chaque achat, à dépenser lors de la prochaine visite.', sample: '74,50 DH' },
        { name: 'Abonnement', d: 'Vendez des services en gros à vos clients : 10 séances, 5 coupes, 4 lavages.', sample: '3 / 5' },
        { name: 'Récompenses', d: 'Des points par dirham dépensé, échangeables contre des récompenses.', sample: '1 240 pts' },
        { name: 'Remise', d: 'Système de remise classique avec plusieurs niveaux de gains.', sample: '-10 %' },
        { name: 'Multipass', d: 'Des tampons prépayés : le client achète un pack et le consomme visite après visite.', sample: '6 / 10' },
        { name: 'Coupon', d: 'Attirez de nouveaux clients avec des coupons numériques.', sample: '-44 %' },
        { name: 'Chèque-cadeau', d: 'Vendez des cartes-cadeaux numériques à vos clients.', sample: '500 DH' },
      ],
    },
    how: {
      h2: 'Comment utiliser',
      intro: 'Créez votre programme de fidélité digital sans compétence technique grâce à notre plateforme intuitive.',
      steps: [
        { t: 'Créez une promotion', d: 'Par exemple, offrez chaque 11e café ou remboursez 10% de cashback sur chaque paiement.' },
        { t: 'Choisir modèle de carte', d: "Utilisez 1 des 111 modèles prédéfinis ou utilisez notre créateur de cartes pour concevoir votre propre carte." },
        { t: 'Conception et contenu', d: 'Importez votre logo et vos couleurs. Ajoutez des règles de promotion, ajoutez vos coordonnées.' },
        { t: 'Téléchargez la promo créée', d: "Le service génère automatiquement un PDF A4 incluant vos règles de promotion, un QR-code des cartes, et les instructions d’utilisation." },
        { t: 'Promouvez votre carte', d: "Imprimez et placez votre code QR dans des emplacements hors ligne et partagez le lien d'installation des cartes sur les réseaux sociaux." },
      ],
    },
    push: {
      h2: 'PUSH gratuit au lieu de SMS',
      sub: 'Gratuit et illimité. Les notifications arrivent sur l’écran de verrouillage de vos clients.',
      items: [
        { t: 'Transaction', d: 'Notifications PUSH automatiques avec des informations sur les changements de solde. Envoyé instantanément après chaque transaction.' },
        { t: 'Contrôle qualité', d: "Des PUSH automatiques sont envoyés 1h après chaque transaction avec l'offre de laisser un retour sur la qualité du service." },
        { t: 'Marketing', d: 'Les notifications PUSH peuvent être envoyées manuellement. Envoyer des PUSH à l’ensemble de votre clientèle ou à un segment sélectionné.' },
        { t: 'Rappels', d: 'Des PUSH automatiques sont envoyés 28 jours après le dernier achat avec une invitation à effectuer un nouvel achat.' },
        { t: 'Géolocalisation', d: "Notifications PUSH automatiques à moins de 100 mètres de vos emplacements commerciaux. Affiché sur l'écran de verrouillage des titulaires de carte de fidélité." },
        { t: 'Créer à votre façon', d: "L'outil d'automatisation PUSH vous permet de configurer n'importe quel texte ou script pour l'envoi de notifications." },
      ],
    },
    scanner: {
      h2: 'Application Scanneur',
      sub: 'Le moyen le plus simple de récompenser vos clients avec des bonus',
      d: 'Installez notre application gratuite de scanner PWA. Chargez ou retirez des points de fidélité des cartes numériques des clients. Enregistrez vos managers pour une comptabilité séparée.',
      cta: "Ouvrir l'application scanner",
    },
    automate: {
      h2: 'Automatisez votre flux de travail',
      h2b: 'Intégrez plus de 5 000 applications, des possibilités infinies',
      d: 'Connectez TRYB Loyalty à votre caisse, votre CRM, votre boutique en ligne ou votre outil d’e-mailing via notre API, les webhooks et Zapier. Les tampons et points s’ajoutent tout seuls à chaque vente.',
    },
    testimonials: { h2: 'Témoignages', sub: 'Des commerçants au Maroc qui ont remplacé leurs cartes papier.' },
    pricing: { h2: 'Tarification', sub: 'Essai gratuit de 14 jours. Aucune carte bancaire requise.' },
    managed: {
      h2: 'Service totalement géré',
      q: "Vous n'avez pas le temps d'apprendre comment cela fonctionne ? Il existe une solution.",
      d: 'Notre équipe vous aidera à définir la meilleure stratégie, à personnaliser entièrement le service, à vous aider à la mise en œuvre et à la formation des employés, et nous suivrons les statistiques.',
    },
    faq: {
      h2: 'Foire aux questions (FAQ)',
      intro: 'Vous avez des questions sur nos cartes de fidélité numériques et notre plateforme de fidélisation ? Retrouvez ici les réponses aux interrogations les plus fréquentes sur les cartes digitales, leur fonctionnement et les avantages pour votre commerce.',
      items: [
        { q: 'Qu’est-ce qu’une carte de fidélité numérique ?', a: 'Une carte de fidélité numérique est une version dématérialisée des cartes papier traditionnelles. Elle permet aux clients d’accumuler des points, des tampons ou des récompenses via leur smartphone, sans rien perdre ni oublier.' },
        { q: 'Quelle est la différence entre carte de fidélité digitale et carte de fidélité numérique ?', a: 'Les deux termes désignent la même chose. Certains préfèrent dire carte de fidélité digitale, d’autres numérique. Dans les deux cas, il s’agit d’une carte que vos clients utilisent depuis leur téléphone, via Apple Wallet, Google Wallet ou une app mobile.' },
        { q: 'Pourquoi choisir une plateforme de fidélité pour mon commerce ?', a: 'Une plateforme de fidélité comme TRYB Loyalty vous permet de gérer facilement vos cartes de fidélité, vos récompenses et vos statistiques clients. Elle booste la fidélisation et augmente la fréquence d’achat sans effort.' },
        { q: 'TRYB Loyalty propose-t-elle des cartes de fidélité digitales personnalisées ?', a: 'Oui ! TRYB Loyalty vous permet de créer des cartes de fidélité digitales 100% personnalisées à votre marque. Logo, couleurs, règles de fidélisation… tout est configurable depuis votre tableau de bord.' },
        { q: 'Est-ce que la carte de fidélité numérique fonctionne sans application ?', a: 'Oui, vos clients peuvent utiliser leur carte de fidélité numérique directement via Apple Wallet ou Google Wallet, sans avoir à télécharger une application. C’est simple, rapide et sans friction.' },
      ],
    },
    blog: { h2: 'Blog & actu' },
    final: { h2: 'Rejoignez plus de 3 000 PME', sub: 'Commencez petit, passez au forfait supérieur quand vous en avez besoin.' },
  },

  product: {
    meta: {
      title: 'Caractéristiques du produit - Créez votre propre carte de fidélité numérique en moins de 15 minutes.',
      description: 'Fonctionnalité complète pour les promotions à lancement automatique en 15 minutes. Consultation Google Meet gratuite.',
    },
    h1: 'Fonctionnalités du produit',
    intro: 'Tout ce qu’il faut pour émettre, personnaliser et animer vos cartes de fidélité numériques dans Apple Wallet et Google Wallet.',
    data: {
      h2: 'Vos données clients, protégées',
      items: [
        { t: 'CNDP prêt', d: 'Loi marocaine sur la protection des données personnelles (CNDP). Nº D-GC-400/2023.' },
        { t: 'RGPD prêt', d: 'Règlement général sur la protection des données (RGPD), pour vos clients européens.' },
        { t: 'CCPA prêt', d: 'Loi californienne sur la protection de la vie privée des consommateurs (CCPA).' },
        { t: 'CRM', d: "Après avoir rempli le formulaire d'émission de la carte, les données du client sont immédiatement envoyées au CRM." },
        { t: 'Formulaire Web', d: "Concevez votre propre formulaire pour l'émission de cartes. Ajoutez des champs pour obtenir le prénom, le nom, le numéro de téléphone et la date de naissance." },
        { t: 'Contrôle doublons', d: "Lorsque les clients remplissent le formulaire d'émission, un algorithme vérifie la base de clients existante pour les informations en double." },
      ],
    },
    issuing: {
      h2: 'Emission de Cartes',
      items: [
        { t: '111 modèles cartes', d: 'Choisissez simplement celui qui vous convient.' },
        { t: "Formulaire d'émission", d: 'Ajoutez des champs au formulaire de questionnaire et obtenez les données dont vous avez besoin.' },
        { t: 'Votre propre design', d: 'Ajoutez votre logo et votre icône, personnalisez les couleurs. Créez votre carte dans le style de votre marque.' },
        { t: 'Règles promotion', d: "Ajoutez les conditions de la promotion. Montrez au client à quel point il est facile d'obtenir des bonus." },
      ],
    },
    custom: {
      h2: 'Cartes entièrement personnalisables',
      sub: 'Changez vos cartes à la volée',
      items: [
        { t: 'Conception', d: "La couleur, le logo, les conditions de la promotion et toute information sur la carte peuvent être modifiés sans qu'il soit nécessaire de réémettre les cartes." },
        { t: 'Description', d: "Tout changement d'information est immédiatement affiché sur la carte, ce qui vous permet de tenir vos clients informés des dernières nouvelles et de leur montrer les données mises à jour." },
        { t: 'Liens', d: 'Ajoutez et modifiez des liens sociaux, des sites Web, des réservations en ligne et autres.' },
      ],
    },
    push: {
      h2: 'PUSH gratuit au lieu de SMS',
      sub: 'Entièrement gratuit et illimité.',
      items: [
        { t: 'Transaction', d: 'Notifications PUSH automatiques avec des informations sur les changements de solde de bonus. Envoyé instantanément après chaque transaction.' },
        { t: 'Contrôle qualité', d: "Des PUSH automatiques sont envoyés 1h après chaque transaction avec l'offre de laisser un avis sur la qualité du service." },
        { t: 'Marketing', d: "Les notifications sont envoyées manuellement sous forme de message PUSH. Envoyez PUSH à l'ensemble de la clientèle ou à un segment sélectionné." },
        { t: 'Rappel', d: "Les PUSH automatiques sont envoyés 28 jours après le dernier achat avec une invitation à renouveler l'achat." },
        { t: 'Géolocalisation', d: "Notifications PUSH automatiques à moins de 100 mètres de vos emplacements commerciaux. Affiché sur l'écran de verrouillage des titulaires de vos carte de fidélité." },
        { t: 'PUSH à votre façon', d: "Le générateur d'automatisation PUSH vous permet de configurer n'importe quel script pour envoyer des notifications PUSH." },
      ],
    },
    interactive: {
      h2: 'Interactif',
      sub: 'Maintenir une communication parfaite avec vos clients',
      items: [
        { t: 'Contrôle qualité', d: 'Le lien de contrôle de qualité est disponible sur toutes les cartes dans la description.' },
        { t: "Liens d'itinéraire", d: "En cliquant sur l'adresse, l'application de carte sur l'appareil s'ouvrira et dirigera un client vers votre commerce." },
        { t: 'Parrainage', d: 'Le client peut partager la carte avec des amis et gagner des points. Augmentez votre clientèle sans frais supplémentaires.' },
        { t: 'Liens sociaux', d: 'Publiez des liens vers vos réseaux sociaux. Modifiez-les à tout moment.' },
        { t: 'Appel téléphonique', d: 'Lien interactif vers votre numéro de téléphone. Le client peut toujours vous contacter en 1 clic.' },
        { t: 'Liens pages Web', d: "Publiez des liens vers n'importe quel site Web. Modifiez-les à tout moment." },
      ],
    },
    distribution: {
      h2: 'Annoncez votre promotion',
      online: 'En ligne',
      offline: 'Hors ligne',
      items: [
        { t: 'Réseaux sociaux', d: "Partagez le lien de la carte de promotion sur n'importe quel réseau social ou messagerie avec vos clients. C'est gratuit !" },
        { t: 'Importer vos clients', d: 'Vous pouvez télécharger une base de clients et émettre des cartes numériques en quelques minutes.' },
        { t: 'Site Internet', d: 'Émettez des cartes via un widget sur votre site Web.' },
        { t: 'Envoyer les SMS', d: 'Option supplémentaire payante.' },
        { t: 'Parrainage', d: 'Vos clients peuvent partager la carte et recevoir des bonus de votre magasin. Agrandissez votre clientèle gratuitement.' },
        { t: 'État de carte', d: "Contrôlez l'état des cartes installées en ligne avec le CRM." },
      ],
      offlineItem: { t: 'Générer une promo A4', d: 'Code QR, lien direct, règles, instructions.' },
    },
    scanner: {
      h2: 'Application scanner',
      sub: 'Le moyen le plus simple de récompenser les clients avec des bonus',
      d: "Installez notre application scanner des cartes gratuite PWA. Donnez des points et des tampons pour les achats au moment où votre client paie. Fournissez l'application à chaque vendeur de votre magasin et surveillez les statistiques partagées en temps réel.",
    },
  },

  useCases: {
    meta: {
      title: "Cas d'Usage et Témoignages",
      description: "Voir des exemples d'utilisation du produit dans différents commerces et des témoignages de clients",
    },
    h1: "Cas d'Utilisation & Témoignages",
    intro: 'Comment des commerces de beauté, de restauration, de services et de détail utilisent les cartes de fidélité numériques TRYB Loyalty.',
    labels: { activity: 'Activité', growth: 'Croissance', duration: 'Durée' },
    groups: [
      { h2: 'Beauté', cases: [
        { activity: 'Face Fitness', growth: '110.000 DH', duration: '3 mois', quote: 'Nous avons eu des clients réguliers immédiatement après l’ouverture', text: "Lorsque nous avons ouvert un nouvel établissement, nous avons offert une remise de 44% sur le premier massage et rendu chaque 11e massage gratuit. Nous avons fini par réaliser un chiffre d'affaires de 110.000 DH en 3 mois après le lancement et avons considérablement augmenté notre clientèle.", author: 'Mari Fadeeva | FaceFit' },
        { activity: 'Salon de beauté', growth: '130.000 DH', duration: '2 mois', quote: 'Les cartes Cashback nous ont aidés à augmenter nos revenus et à fidéliser nos clients', text: 'Après avoir intégré le cashback dans notre magasin, nos ventes ont augmenté de 12% en seulement 2 mois.', author: 'Victoria Simons | CAP Beauty' },
        { activity: "Studio d'ongles", growth: '180.000 DH', duration: '4 mois', quote: '180.000 DH de croissance de revenus en 4 mois dans notre studio', text: "Nous avons ouvert un nouveau site et voulions attirer des clients réguliers. Après l'intégration des services TRYB Loyalty, nous avons obtenu 485 nouveaux clients et reçu 180.000 DH de revenus au cours des 4 premiers mois de travail.", author: 'Jessica Annero | NailMakerBar' },
      ] },
      { h2: 'Aliments', cases: [
        { activity: 'Poké bar', growth: '120.000 DH', duration: '3 mois', quote: 'Nos clients adorent nos nouvelles cartes digitales', text: 'Nous avons lancé une promotion qui offre chaque 11e poke gratuitement et avons vu 15% de croissance de notre clientèle en quelques mois après cela.', author: 'Vado Ryan | Pokeatery' },
        { activity: 'Café', growth: '90.000 DH', duration: '3 mois', quote: 'Les cartes de fidélité TRYB nous ont aidés à combler les temps d’arrêt dans notre café', text: "Les cartes de fidélité TRYB nous ont vraiment aidés à augmenter notre nombre de clients pendant les heures de déjeuner, alors qu'il était généralement assez vide.", author: 'Kenny Young | Cafe Yooki' },
        { activity: 'Café à emporter', growth: '45.000 DH', duration: '2 mois', quote: '45.000 DH de croissance des revenus en 2 mois', text: 'Nous avons ouvert un nouveau café dans un centre de bureaux. Immédiatement, nous avons décidé de lancer une promotion « 6e tasse de café offerte » et cela ne nous a pris que 15 minutes pour faire le tout !', author: 'Mary Wong | Coffee Point' },
      ] },
      { h2: 'Services', cases: [
        { activity: 'Services de nettoyage', growth: '80.000 DH', duration: '4 mois', quote: 'Nous avons élargi notre clientèle et trouvé de nouveaux clients fidèles', text: 'Nous avons lancé une promotion pour les nouveaux clients ; une remise de 44% sur leur premier service de ménage. Beaucoup de ceux qui l’ont essayé sont devenus des clients réguliers.', author: 'Faruh Oustag | Cleanstory' },
        { activity: 'Clinique dentaire', growth: '210.000 DH', duration: '6 mois', quote: "210.000 DH de croissance du chiffre d'affaires en 6 mois", text: "Nous avons abandonné les cartes de fidélité imprimées et sommes passés au digital, ce qui s'est avéré plus pratique. Nous pouvons désormais envoyer des rappels PUSH gratuits à nos clients réguliers en appuyant simplement sur un bouton.", author: 'Jeremy Amish | Smile Design' },
      ] },
      { h2: 'Commerce de Détail', cases: [
        { activity: 'Fleurs', growth: '120.000 DH', duration: '4 mois', quote: 'TRYB Loyalty nous a aidés à améliorer la fidélisation de nos clients', text: 'Nous sommes passés avec succès des cartes imprimées aux cartes digitales. Les clients ne peuvent plus les perdre ou les oublier à la maison et peuvent toujours utiliser leurs bonus.', author: 'Diana Rayans | Flowerstory' },
        { activity: 'Bar', growth: '110.000 DH', duration: '5 mois', quote: 'TRYB Loyalty a aidé à combler nos temps d’arrêt au bar', text: 'Nous sommes passés des cartes plastiques aux cartes digitales. Les clients ont répondu positivement et ont commencé à rejoindre activement notre nouveau programme de fidélité. Notre clientèle régulière a augmenté de 953 nouveaux clients en un mois seulement.', author: 'Michael Watson | Vinotery Italian Bar' },
        { activity: 'Chaussures & sacs', growth: '140.000 DH', duration: '5 mois', quote: "140.000 DH de croissance du chiffre d'affaires en 5 mois", text: 'Nous avons cessé d’utiliser des remises fixes et sommes passés à un cashback cumulatif. Les revenus et la fidélisation de la clientèle ont augmenté presque instantanément.', author: 'Anjelica Marrow | MixBrands' },
      ] },
    ],
  },

  pricing: {
    meta: {
      title: 'Prix de cartes de fidélité numériques | TRYB Loyalty',
      description: 'Prix des cartes de fidélité numériques pour votre commerce. A partir de 390 dh par mois !',
    },
    h1: 'Tarification',
    sub: 'Programme de fidélité N°1 pour les PME',
    trial: 'Commencez avec n’importe quel forfait avec un essai de 14 jours sans carte de crédit. Besoin de plus de temps ? Prenez votre décision facilement grâce à une option de remboursement sans justification de 60 jours.',
    block: {
      billing: { monthly: 'Mensuel', quarterly: 'Trimestriel', yearly: 'Annuel', perMonth: 'DH / mois', billedQuarterly: 'facturé tous les 3 mois', billedYearly: 'facturé annuellement', from: 'À partir de', currency: 'DH' },
      popular: 'Le plus populaire',
      choose: 'Commencer l’essai gratuit',
      trialNote: 'Essai gratuit de 14 jours. Aucune carte bancaire requise. Prix hors taxes.',
      plans: [
        { name: 'Start', tagline: 'Pour lancer votre première carte', features: ['1 géolocalisation', '1 poste manager', '1 promotion', 'Cartes illimitées', 'Notifications PUSH illimitées'], price: { monthly: null, quarterly: null, yearly: 390 } },
        { name: 'Grow', tagline: 'Pour faire grandir votre clientèle', popular: true, features: ['3 géolocalisations', '10 postes manager', '3 promotions', 'Programme de parrainage', 'Vérification du téléphone'], price: { monthly: null, quarterly: null, yearly: null } },
        { name: 'Business', tagline: 'Pour les commerces à plusieurs points de vente', features: ['10 géolocalisations', '50 postes manager', '10 promotions', 'Automatisation PUSH', 'API'], price: { monthly: null, quarterly: null, yearly: null } },
        { name: 'Franchise', tagline: 'Pour les réseaux et franchises', features: ['Plus de 10 géolocalisations', 'Plus de 50 postes manager', 'Plus de 10 promotions', 'Automatisation PUSH', 'API'], price: { monthly: null, quarterly: null, yearly: null } },
      ],
    },
    compareTitle: 'Comparez nos forfaits',
    rows: [
      { label: 'Types de promotions', values: ['1', '3', '10', '>10'] },
      { label: 'PUSH géolocalisé', values: ['1', '3', '10', '>10'] },
      { label: 'Comptes manager', values: ['1', '10', '50', '>50'] },
      { label: 'Parrainages (partage de promotion)', values: ['—', '✓', '✓', '✓'] },
      { label: 'Concepteur Auto-PUSH', values: ['—', '—', '✓', '✓'] },
      { label: 'Optimiseur PUSH IA', values: ['—', '—', '✓', '✓'] },
      { label: 'Permissions managers', values: ['—', '—', '✓', '✓'] },
      { label: 'Champs personnalisés', values: ['—', '—', '✓', '✓'] },
      { label: 'API', values: ['—', '—', '✓', '✓'] },
      { label: 'Marque blanche', values: ['—', '—', '—', '✓'] },
    ],
    included: {
      h2: 'Inclus dans tous les forfaits',
      items: [
        { t: 'Cartes illimitées', d: "Cartes numériques illimitées : économisez à partir de 15000 DH sur l'émission de cartes plastiques physiques." },
        { t: 'Modèles de cartes', d: '111 modèles de cartes prêts à l’emploi pour différents types de commerce.' },
        { t: 'Cartes personnalisées', d: 'Créez votre propre carte avec un design unique en 5 minutes : couleurs, logo, images de tampon et description.' },
        { t: 'Distribution de cartes', d: 'En ligne via SMS, e-mail et réseaux sociaux ou hors ligne dans les points de vente, avec documents imprimables générés automatiquement (SMS payés séparément).' },
        { t: 'Émission facile des cartes', d: "Vos clients n'auront pas besoin de télécharger d'applications supplémentaires pour installer votre carte sur leurs téléphones." },
        { t: 'CRM', d: "CRM intégré avec segmentation de vos clients pour un envoi ciblé et des ventes en hausse jusqu'à +220%." },
        { t: 'Mode Sandbox', d: 'Testez votre programme de fidélité avant le lancement sans affecter vos statistiques clients réelles.' },
        { t: 'PUSH gratuit', d: 'Remplacement complet des SMS : notifications PUSH illimitées et gratuites pour tous vos clients.' },
        { t: 'PWA Scanner App gratuite', d: 'Attribuez des points et des récompenses à vos clients sans matériel supplémentaire.' },
        { t: 'Contrôle des doublons', d: 'Un client ne peut pas émettre plusieurs cartes pour une même promotion. Votre base ne contient que des clients uniques.' },
        { t: 'Analytique', d: 'Statistiques intégrées pour évaluer l’efficacité de votre programme de fidélité en temps réel.' },
        { t: 'Assistance 24h/24 et 7j/7', d: 'Nous vous aidons à mettre en place et lancer votre promotion et à tirer le meilleur parti du système.' },
      ],
    },
    managed: {
      h2: 'Service totalement géré',
      q: "Vous n'avez pas le temps d'apprendre comment cela fonctionne ? Il existe une solution.",
      d: 'Notre équipe vous aidera à définir la meilleure stratégie, à personnaliser entièrement le service, à vous aider à la mise en œuvre et à la formation des employés, et nous suivrons les statistiques.',
    },
  },

  contact: {
    meta: {
      title: "Contacter l'Équipe Commerciale",
      description: "Dites bonjour à l'équipe commerciale TRYB Loyalty. Nous prendrons contact avec vous dans les plus brefs délais",
    },
    h1: 'Nous Contacter',
    intro: "Remplissez le formulaire ci-dessous si vous souhaitez entrer en contact avec nous. Nous nous assurerons de vous répondre dans un délai d'un jour ouvrable.",
    call: 'Appelez-nous',
    subjectLabel: 'Objet',
    subjects: ['Question de pré-vente', 'Problème de facturation', 'Partenariat / Sponsoring'],
    message: 'Message',
    send: 'Envoyer',
  },

  cndp: {
    meta: {
      title: 'Déclaration de Conformité CNDP',
      description: 'Cette déclaration de conformité au CNDP de TRYB Loyalty explique les éléments clés du RGPD et la manière dont nous nous y conformons.',
    },
    h1: 'Conformité CNDP',
    whatH2: "Qu'est-ce que le CNDP ?",
    what: [
      'La Loi marocaine sur la protection des données à caractère personnel, également connue sous le nom de Loi 09-08 et réglementée par le Centre National de la Protection des Données à Caractère Personnel (C.N.D.P.), est la loi nationale au Maroc qui régit la protection des données et la vie privée. Mise en œuvre par le C.N.D.P., cette loi vise à permettre aux citoyens marocains de mieux contrôler leurs données personnelles tout en simplifiant et en unifiant les règles pour les entreprises, réduisant ainsi la bureaucratie et renforçant la confiance des consommateurs.',
      "Pour en savoir plus sur la protection des données et l'approche du C.N.D.P., consultez leur site officiel.",
    ],
    howH2: 'Comment nous assurons-nous de respecter le CNDP ?',
    howIntro: 'TRYB s’est mis en conformité avec les exigences du CNDP en 2023 en nommant un délégué à la protection des données ("DPO"). En collaboration avec l’équipe de sécurité de l’entreprise, le DPO a veillé à ce que, entre autres :',
    how: [
      'Les politiques et procédures internes sont rédigées, maintenues et suivies dans toutes les opérations commerciales.',
      'Les conditions générales en ligne ont été examinées et modifiées.',
      'La politique de confidentialité en ligne a été examinée et modifiée.',
      'Nous avons préparé un accord de traitement des données qui doit être conclu entre vous et nous dans le cas où vous vous abonnez à nos services. Vous pouvez obtenir une copie en soumettant une demande par e-mail à support@tryb.business.',
      'Des politiques en ligne supplémentaires sont mises à la disposition des utilisateurs et des visiteurs.',
      'Nos relations contractuelles avec nos fournisseurs sont évaluées, et des documents supplémentaires relatifs à la confidentialité et à la protection des données sont conclus, notamment les accords ou avenants de traitement des données.',
      'Des fournisseurs anciens ont été examinés de près, et certains ont été écartés uniquement pour des raisons de sécurité.',
      'Tous les membres de l’entreprise suivent une formation sur la confidentialité et la protection des données. La sécurité des serveurs a été renforcée encore davantage.',
      'Les procédures de sauvegarde ont été modifiées afin de minimiser le stockage d’informations personnelles pour les systèmes supprimés.',
    ],
    more: 'Site officiel de la CNDP',
  },

  newsMeta: {
    title: 'Actualités, trucs et astuces et tendances des programmes de fidélité numériques.',
    description: 'Lisez les dernières actualités au Maroc sur les programmes de fidélité numériques, les trucs et astuces à appliquer à votre programme et les dernières tendances.',
    h1: 'Actualités',
    intro: 'Guides, conseils et nouvelles de TRYB Loyalty sur les cartes de fidélité numériques au Maroc.',
  },
};

export default fr;
