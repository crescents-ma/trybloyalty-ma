import type { LandingPage } from './types';

// French landing pages by trade (kind "industry").
// Product facts come from src/i18n/pages/fr.ts only. Examples are illustrative scenarios,
// with no client names, testimonials or invented results.
export const industryPages: LandingPage[] = [
  // 1. Cafés, snacks, restaurants, salons de thé
  {
    slug: '/programme-fidelite/cafe-restaurant',
    kind: 'industry',
    keyword: 'programme de fidélité café restaurant',
    title: 'Programme de fidélité café restaurant | TRYB Loyalty',
    description:
      'Programme de fidélité café restaurant au Maroc : 10e café offert, cashback, cafés prépayés et push gratuits dans Apple et Google Wallet. Essai 14 jours.',
    h1: 'Programme de fidélité café restaurant : faites revenir vos habitués',
    intro:
      'Un programme de fidélité café restaurant fonctionne quand il suit le rythme de vos clients : le café du matin avant le bureau, le déjeuner rapide, le thé de fin d’après-midi. Avec TRYB Loyalty, la carte s’ajoute à Apple Wallet ou Google Wallet en scannant un QR code sur le comptoir, sans application à télécharger, et vous parlez à vos habitués par notification gratuite.',
    pass: { shop: 'Café du Coin', label: 'TAMPONS', value: '7 / 10', stamps: 7, color: '#3b2418' },
    sections: [
      {
        h2: 'Pourquoi un programme de fidélité café restaurant au Maroc',
        paragraphs: [
          'Dans un café de quartier à Casablanca ou à Rabat, une bonne partie du chiffre d’affaires vient de clients qui passent plusieurs fois par semaine. Rien ne les empêche pourtant d’essayer le coffee shop ouvert deux rues plus loin. Et la carte papier à tamponner se perd, se froisse, sans que vous sachiez jamais qui la détient.',
          'La carte digitale règle ces trois problèmes. Elle reste dans le téléphone, se met à jour à chaque passage, et chaque installation crée une fiche dans votre CRM. Vous savez enfin combien de clients reviennent, et à quelle fréquence.',
          'Pour un snack, un restaurant ou un salon de thé, la logique est la même : récompenser le retour plutôt que brader le premier achat. Une récompense qui se rapproche à chaque visite donne une raison concrète de revenir chez vous.',
        ],
      },
      {
        h2: 'Quelle carte choisir selon votre établissement',
        paragraphs: [
          'Le bon type de carte dépend de votre ticket moyen et de la fréquence des visites. TRYB Loyalty propose 8 types de cartes ; pour la restauration, quatre se prêtent particulièrement bien à l’usage quotidien.',
          'Un salon de thé peut combiner tampons sur les boissons et chèque-cadeau pour les plateaux de pâtisseries. Commencez toutefois avec une seule promotion : c’est plus clair pour l’équipe comme pour les clients.',
        ],
        bullets: [
          'Carte à tampons pour le café et le snack : un tampon par boisson ou par formule, le 10e café offert.',
          'Cashback pour le restaurant à table : 5 % de chaque addition crédités sur la carte, à déduire lors du prochain repas. Une addition de 300 DH rapporte 15 DH, que le client a envie de dépenser chez vous.',
          'Multipass pour les habitués du bureau : un pack de 10 cafés prépayés, consommé visite après visite. Vous encaissez d’avance.',
          'Chèque-cadeau pour les occasions : un dîner à offrir pour un anniversaire, des parents ou l’Aïd, vendu à un montant fixe comme 200 ou 500 DH.',
        ],
      },
      {
        h2: 'Notifications push : parler à vos habitués sans payer de SMS',
        paragraphs: [
          'Chaque carte installée devient un canal direct vers l’écran de verrouillage de votre client, avec des notifications push gratuites et illimitées, là où le SMS est facturé au message.',
          'Plusieurs envois se font tout seuls. Après chaque passage, le client reçoit son nouveau solde, par exemple « plus que 3 cafés avant le vôtre offert ». Une heure après, un message de contrôle qualité l’invite à donner son avis. Sans visite depuis 28 jours, il reçoit un rappel automatique. Et à moins de 100 mètres de votre terrasse, la notification géolocalisée lui rappelle la formule du jour.',
          'Les envois manuels servent pour l’actualité : un nouveau plat, un match retransmis. Pendant le Ramadan, quand beaucoup de cafés ouvrent après le ftour, un message en fin d’après-midi annonce vos horaires de soirée ou votre formule ftour, à toute votre clientèle ou à un segment de votre CRM.',
        ],
      },
      {
        h2: 'Au comptoir : un scan avec le téléphone, sans matériel',
        paragraphs: [
          'Il n’y a pas de terminal à acheter. Le serveur ou le caissier ouvre l’application scanner PWA sur un smartphone ou une tablette, scanne la carte du client et ajoute le tampon ou le montant du cashback. La carte se met à jour dans la foulée.',
          'Le paiement ne change pas : espèces, carte bancaire ou paiement mobile, le scan se fait après l’encaissement. Chaque serveur peut avoir son compte manager, pour savoir qui attribue les tampons et garder une comptabilité séparée.',
          'Fixez une règle simple, comme un tampon par boisson ou par commande de 20 DH. Les règles de la promotion apparaissent aussi sur la carte, ce qui évite les discussions à la caisse.',
        ],
      },
      {
        h2: 'Ce qu’il faut mesurer après le lancement',
        paragraphs: [
          'Le tableau de bord montre en temps réel les cartes installées, les tampons distribués et les récompenses utilisées. Si les installations stagnent, c’est souvent que le QR code est mal placé ou que l’équipe ne propose pas la carte.',
          'Au bout de deux ou trois mois, vous saurez si la récompense est bien calibrée : si personne n’atteint le 10e tampon, l’objectif est trop loin.',
        ],
        bullets: [
          'Les cartes installées par semaine, comparées à vos tickets.',
          'La part de clients qui reviennent après leur première visite avec la carte.',
          'Le délai entre deux visites, et son évolution après les rappels automatiques.',
          'Les avis reçus via le message de contrôle qualité.',
        ],
      },
    ],
    steps: [
      { t: 'Choisissez votre récompense', d: 'Créez la promotion : 10e café offert, 5 % de cashback ou 10 cafés prépayés. Testez-la en mode sandbox.' },
      { t: 'Habillez la carte à vos couleurs', d: 'Partez d’un des 111 modèles, ajoutez logo, couleurs, adresse, lien vers votre menu et règles de la promotion.' },
      { t: 'Affichez le QR code', d: 'Imprimez le PDF A4 généré automatiquement et posez-le sur le comptoir et les tables. Partagez le lien d’installation sur Instagram et WhatsApp.' },
      { t: 'Équipez l’équipe', d: 'Installez le scanner PWA sur les téléphones de la caisse et créez un compte manager par serveur.' },
    ],
    example: {
      title: 'Exemple : un café de quartier à Casablanca',
      text: 'Imaginons un café du Maârif fréquenté par des employés de bureau le matin et des étudiants l’après-midi. Il lance une carte à tampons avec le 10e café offert et pose le QR code près de la caisse et sur chaque table. Le serveur propose la carte en rendant la monnaie. Les habitués qui passent devant reçoivent la notification géolocalisée ; ceux absents depuis 28 jours, le rappel automatique. Pendant le Ramadan, le gérant annonce par message l’ouverture après le ftour, puis ajuste la règle selon les cartes installées et les cafés offerts.',
    },
    faq: [
      { q: 'Mes clients doivent-ils télécharger une application ?', a: 'Non. Le client scanne le QR code, remplit un court formulaire et la carte s’ajoute à Apple Wallet sur iPhone ou à Google Wallet sur Android. Il n’y a rien d’autre à installer.' },
      { q: 'Combien coûte un programme de fidélité pour un café ?', a: 'Les forfaits commencent à 390 DH par mois, avec cartes et notifications push illimitées. Essai gratuit de 14 jours sans carte bancaire, remboursement sans justification sous 60 jours.' },
      { q: 'Le scan ralentit-il le service aux heures de pointe ?', a: 'Le scan se fait en quelques secondes avec le téléphone de la caisse, après l’encaissement. Placez le scanner là où le client paie et gardez une règle simple.' },
      { q: 'Les données de mes clients sont-elles protégées ?', a: 'TRYB Loyalty est conforme à la loi 09-08 et à la CNDP (N° D-GC-400/2023). Vous choisissez les champs du formulaire et ne collectez que ce dont vous avez besoin, par exemple le prénom et le téléphone.' },
    ],
    related: [
      '/carte-fidelite-tampons',
      '/carte-fidelite-cashback',
      '/carte-multipass',
      '/programme-fidelite/boulangerie-patisserie',
      '/news/tpost/tmmk1vkvp1-carte-de-fidlit-quelle-stratgie-adopter',
    ],
  },

  // 2. Salons de coiffure, barbiers, instituts, hammams, spas, ongleries
  {
    slug: '/programme-fidelite/salon-beaute-barbier',
    kind: 'industry',
    keyword: 'carte de fidélité salon de beauté',
    title: 'Carte de fidélité salon de beauté et barbier | TRYB Loyalty',
    description:
      'Carte de fidélité salon de beauté, barbier, hammam ou spa : coupes offertes, forfaits, chèques-cadeaux et relance après 28 jours. Sans application.',
    h1: 'Carte de fidélité salon de beauté, barbier et spa',
    intro:
      'Une carte de fidélité salon de beauté doit suivre le rythme réel de vos clientes et clients : une coupe toutes les trois ou quatre semaines, un brushing avant chaque occasion, un soin ou un hammam de temps en temps. TRYB Loyalty crée cette carte dans Apple Wallet et Google Wallet, ajoutée en scannant un QR code au salon, sans application à télécharger.',
    pass: { shop: 'Barber Medina', label: 'TAMPONS', value: '4 / 6', stamps: 4, color: '#4a1f3d' },
    sections: [
      {
        h2: 'Pourquoi une carte de fidélité salon de beauté plutôt qu’une carte papier',
        paragraphs: [
          'Salons de coiffure, barbiers, instituts, hammams, spas et ongleries vivent de la récurrence. Il suffit pourtant d’un créneau complet ou d’une nouvelle adresse vue sur Instagram pour qu’une cliente essaie ailleurs. Et la carte en carton, oubliée dans un sac, ne vous permet pas de la recontacter.',
          'Avec une carte digitale, chaque passage est enregistré, la carte reste dans le téléphone et l’installation crée une fiche client dans votre CRM. Vous pouvez demander la date de naissance dans le formulaire d’inscription pour préparer une attention le mois de l’anniversaire, et segmenter votre clientèle pour cibler vos messages.',
          'Pour un barbier, c’est aussi une façon d’ancrer l’habitude : quand le client voit qu’il en est à 4 coupes sur 6, il revient plus naturellement chez vous que chez le voisin.',
        ],
      },
      {
        h2: 'Les mécaniques qui marchent en coiffure et en esthétique',
        paragraphs: [
          'Chaque métier de la beauté a son rythme et son ticket moyen. Voici les types de cartes TRYB Loyalty les plus adaptés.',
          'Pour attirer de nouvelles clientes, un coupon numérique peut offrir une réduction sur une première prestation, par exemple -20 % sur la première pose de vernis semi-permanent dans une onglerie. Gardez ce coupon séparé de la carte de fidélité : l’un fait venir, l’autre fait revenir.',
        ],
        bullets: [
          'Tampons pour le barbier et la coiffure homme : un tampon par coupe, la 6e coupe offerte ou une taille de barbe offerte à la 5e visite.',
          'Abonnement pour les forfaits : 5 brushings, 4 soins du visage ou 10 séances d’épilation vendus d’avance, décomptés à chaque rendez-vous.',
          'Multipass pour le hammam et le spa : un pack de 10 entrées prépayées, utilisé visite après visite.',
          'Cashback pour les instituts au ticket élevé : 5 % de chaque prestation crédités sur la carte, à utiliser au prochain rendez-vous ou sur les produits vendus au salon.',
          'Chèque-cadeau pour offrir un soin : demandé avant l’Aïd, pour la fête des mères ou pendant la saison des mariages.',
        ],
      },
      {
        h2: 'Relances, avis et périodes fortes',
        paragraphs: [
          'Le rappel automatique envoyé 28 jours après le dernier passage correspond presque exactement au cycle d’une coupe ou d’un entretien de barbe. Le client reçoit une notification sur son écran de verrouillage au moment où il commence à en avoir besoin, sans que vous ayez à y penser.',
          'Une heure après chaque rendez-vous, le message de contrôle qualité propose de laisser un avis : un retour négatif arrive ainsi chez vous plutôt que sur les réseaux sociaux.',
          'Les envois manuels, gratuits et illimités, servent à lisser l’agenda. Avant l’Aïd, barbiers et salons sont pris d’assaut les deux derniers jours : un message une semaine avant invite à venir plus tôt. En été, saison des mariages, une notification annonce vos créneaux libres. La carte peut aussi contenir un lien de réservation, votre téléphone en un clic et un lien vers votre WhatsApp.',
        ],
      },
      {
        h2: 'Au salon : qui scanne et à quel moment',
        paragraphs: [
          'Le geste se fait à la caisse, avec l’application scanner PWA installée sur le téléphone du salon ou de chaque coiffeur, sans autre matériel. L’employé scanne la carte, ajoute le tampon ou décompte une séance du forfait, et la carte se met à jour immédiatement.',
          'Chaque collaborateur peut avoir son compte manager : vous voyez qui a attribué quoi, ce qui évite les tampons de complaisance. Pour les forfaits payés d’avance, écrivez dans les règles de la promotion ce qui est inclus et la durée de validité prévue.',
          'Les paiements en espèces restent fréquents dans beaucoup de salons de quartier : cela ne change rien, la carte fonctionne indépendamment du mode de paiement.',
        ],
      },
      {
        h2: 'Les indicateurs à suivre',
        paragraphs: [
          'Les statistiques du tableau de bord montrent en temps réel les cartes installées, les passages enregistrés et les récompenses utilisées. Croisez-les avec votre agenda pour voir si vos clients reviennent plus régulièrement.',
          'Revenez-y chaque mois : un forfait qui ne se vend pas est peut-être trop cher, une relance qui ne ramène personne mérite un autre texte.',
        ],
        bullets: [
          'Les cartes installées par rapport aux clients reçus chaque semaine.',
          'Le délai entre deux visites, prestation par prestation.',
          'Le nombre de clients relancés après 28 jours qui reviennent effectivement.',
          'Les ventes de forfaits et de chèques-cadeaux, notamment avant l’Aïd et en été.',
          'Les avis reçus après chaque rendez-vous.',
        ],
      },
    ],
    steps: [
      { t: 'Choisissez la mécanique', d: 'Créez votre promotion : 6e coupe offerte, forfait de 5 brushings, pack hammam ou cashback. Testez-la en mode sandbox avant le lancement.' },
      { t: 'Personnalisez la carte', d: 'Choisissez un des 111 modèles, ajoutez logo, couleurs, lien de réservation et téléphone. Toute modification s’affiche ensuite sur les cartes sans les réémettre.' },
      { t: 'Diffusez le QR code', d: 'Imprimez le PDF A4 généré automatiquement pour le miroir, la caisse et la salle d’attente, et partagez le lien d’installation sur Instagram et WhatsApp.' },
      { t: 'Formez l’équipe', d: 'Installez le scanner PWA sur les téléphones du salon et créez un compte manager par collaborateur pour suivre les passages de chacun.' },
    ],
    example: {
      title: 'Exemple : un barbier à Rabat',
      text: 'Prenons un barbier du quartier Hassan, à Rabat, avec deux fauteuils et des habitués qui viennent toutes les trois semaines. Il lance une carte à tampons : la 6e coupe est offerte. Le QR code est collé sur le miroir, le lien partagé sur WhatsApp, et chaque passage est scanné avec son téléphone. Les clients qui ne sont pas revenus depuis 28 jours reçoivent automatiquement un rappel. Dix jours avant l’Aïd, il envoie un message pour inviter à venir en début de semaine plutôt que la veille. Il ajoute ensuite un chèque-cadeau pour ceux qui veulent offrir une coupe et une barbe à un proche.',
    },
    faq: [
      { q: 'Quelle carte de fidélité choisir pour un barbier ?', a: 'La carte à tampons est la plus simple : un tampon par coupe et une coupe offerte au bout de 5 ou 6 visites. Si vous vendez des forfaits payés d’avance, la carte abonnement décompte les coupes restantes.' },
      { q: 'Puis-je vendre des forfaits de soins avec la carte ?', a: 'Oui. Le client paie le forfait au salon comme d’habitude, puis vous chargez la carte abonnement ou multipass avec le nombre de séances. Chaque rendez-vous décompte une séance, et le client voit ce qui lui reste dans son téléphone.' },
      { q: 'Comment relancer une cliente qui ne revient plus ?', a: 'Le rappel automatique part 28 jours après la dernière visite. Vous pouvez aussi envoyer manuellement une notification push gratuite à toute votre clientèle ou à un segment de votre CRM.' },
      { q: 'La carte fonctionne-t-elle sur iPhone et Android ?', a: 'Oui, elle s’ajoute à Apple Wallet sur iPhone et à Google Wallet sur Android, sans application à télécharger. Le client scanne simplement le QR code affiché au salon.' },
      { q: 'Combien coûte une carte de fidélité pour un salon ?', a: 'À partir de 390 DH par mois, avec cartes et notifications push illimitées. L’essai gratuit dure 14 jours, sans carte bancaire.' },
    ],
    related: [
      '/carte-fidelite-tampons',
      '/carte-abonnement-fidelite',
      '/carte-cadeau-numerique',
      '/coupon-numerique',
      '/programme-fidelite/salle-de-sport',
    ],
  },

  // 3. Pharmacies et parapharmacies
  {
    slug: '/programme-fidelite/pharmacie-parapharmacie',
    kind: 'industry',
    keyword: 'programme de fidélité pharmacie Maroc',
    title: 'Programme de fidélité pharmacie Maroc | TRYB Loyalty',
    description:
      'Programme de fidélité pharmacie au Maroc centré sur la parapharmacie : cashback, points et push gratuits, médicaments exclus. Conforme CNDP, essai 14 jours.',
    h1: 'Programme de fidélité pharmacie Maroc : misez sur la parapharmacie',
    intro:
      'Un programme de fidélité pharmacie au Maroc repose sur une règle simple : on fidélise sur la parapharmacie, la dermocosmétique et l’hygiène, jamais sur les médicaments. TRYB Loyalty vous permet de créer cette carte dans Apple Wallet et Google Wallet, ajoutée en scannant un QR code au comptoir, sans application à télécharger.',
    pass: { shop: 'Parapharmacie du Centre', label: 'CASHBACK', value: '86,40 DH', color: '#0f4c45' },
    sections: [
      {
        h2: 'Programme de fidélité pharmacie au Maroc : ce qui est possible',
        paragraphs: [
          'L’officine n’est pas un commerce comme les autres. La promotion des médicaments est strictement encadrée, et un patient qui vient pour une ordonnance ne doit jamais être incité à acheter davantage. Un programme de fidélité sérieux exclut donc les médicaments, qu’ils soient sur ordonnance ou en vente libre, et ne fait aucune promesse liée à la santé.',
          'En revanche, une large part du comptoir relève de la parapharmacie : soins du visage et du corps, protection solaire, hygiène, capillaire, produits pour bébé. C’est sur ces achats, répétés et souvent comparés d’une adresse à l’autre, qu’une carte de fidélité a du sens, pour une officine comme pour une parapharmacie indépendante à Casablanca, Marrakech ou Agadir.',
          'Avant de lancer votre programme, vérifiez les règles applicables auprès de votre ordre professionnel, et indiquez clairement sur la carte les produits concernés et ceux qui sont exclus.',
        ],
      },
      {
        h2: 'Quelle carte pour une officine ou une parapharmacie',
        paragraphs: [
          'En parapharmacie, la valeur du panier varie beaucoup : un tube de crème solaire, une routine de soin complète, des couches chaque semaine. Les types de cartes basés sur le montant dépensé sont donc souvent plus justes que les tampons.',
          'La carte à tampons garde un intérêt sur des produits d’achat répété hors médicament, comme les produits pour bébé : le 10e paquet de lingettes offert, par exemple. Dans tous les cas, écrivez les exclusions dans les règles de la promotion pour que le préparateur n’ait pas à trancher au comptoir.',
        ],
        bullets: [
          'Cashback : 5 % de chaque achat de parapharmacie crédités sur la carte, à utiliser sur un prochain achat de parapharmacie. Un panier de 400 DH rapporte 20 DH.',
          'Récompenses (points) : 1 point par dirham dépensé en parapharmacie, échangeable contre des récompenses simples, comme une trousse de voyage ou un soin offert.',
          'Remise à plusieurs niveaux : -5 % sur la dermocosmétique pour les clientes régulières, puis -10 % au-delà d’un cumul que vous fixez.',
          'Chèque-cadeau : un montant à dépenser en soins et cosmétiques, apprécié pour la fête des mères ou une naissance.',
        ],
      },
      {
        h2: 'Notifications : informer sans pousser à consommer',
        paragraphs: [
          'Les notifications push, gratuites et illimitées, sont utiles en pharmacie à condition de rester sobre. Le message automatique de transaction indique le nouveau solde de cashback ou de points après chaque passage. Le rappel automatique envoyé 28 jours après le dernier achat peut signaler qu’un solde attend le client, sans jamais parler de traitement.',
          'Les envois manuels servent à l’information pratique : horaires pendant le Ramadan, jours de garde, arrivée de la gamme solaire avant l’été. La notification géolocalisée, à moins de 100 mètres de l’officine, peut annoncer une animation au rayon parapharmacie.',
          'Évitez tout message qui ressemblerait à un conseil médical ou qui inciterait à acheter un médicament. Ce cadre protège à la fois votre officine et la confiance de vos patients.',
        ],
      },
      {
        h2: 'Au comptoir : un geste distinct de la délivrance',
        paragraphs: [
          'L’application scanner PWA s’installe sur le smartphone ou la tablette du comptoir, sans matériel supplémentaire. Après l’encaissement, le préparateur scanne la carte et saisit uniquement le montant de parapharmacie du ticket. Les médicaments n’entrent jamais dans le calcul.',
          'Chaque membre de l’équipe peut avoir son compte manager, pour savoir qui a crédité quoi. Si votre logiciel le permet, l’API, les webhooks et Zapier, selon le forfait, autorisent une attribution automatique limitée à la parapharmacie.',
          'Côté données, la plateforme est conforme à la loi 09-08 et à la CNDP (N° D-GC-400/2023). Limitez le formulaire d’inscription au prénom et au téléphone, éventuellement la date de naissance : aucune information de santé n’a sa place dans un programme de fidélité.',
        ],
      },
      {
        h2: 'Ce qu’il faut mesurer',
        paragraphs: [
          'Les statistiques intégrées montrent les cartes installées, les montants crédités et les récompenses utilisées. En parapharmacie, regardez surtout la régularité des achats et, avec votre caisse, la part des ventes de parapharmacie réalisée par les porteurs de carte.',
          'Un cashback qui s’accumule sans jamais être utilisé n’a pas d’effet : dans ce cas, rappelez le solde disponible dans un message manuel ou abaissez le seuil de récompense.',
        ],
        bullets: [
          'Le nombre de cartes installées chaque semaine.',
          'Le panier moyen de parapharmacie des porteurs de carte.',
          'Le taux d’utilisation du cashback ou des récompenses.',
          'Le retour des clients après le rappel des 28 jours.',
        ],
      },
    ],
    steps: [
      { t: 'Définissez le périmètre', d: 'Listez les rayons concernés (dermocosmétique, solaire, hygiène, bébé) et choisissez la mécanique : cashback, points ou remise. Les médicaments restent exclus.' },
      { t: 'Créez la carte', d: 'Partez d’un des 111 modèles, ajoutez le logo de l’officine, vos couleurs, vos horaires et des règles de promotion claires qui mentionnent les exclusions.' },
      { t: 'Testez avant d’ouvrir', d: 'Vérifiez le parcours en mode sandbox, puis validez le fonctionnement avec l’équipe pendant les 14 jours d’essai gratuit.' },
      { t: 'Lancez au comptoir', d: 'Imprimez le PDF A4 avec le QR code pour le comptoir et le rayon parapharmacie, puis installez le scanner PWA sur les postes de l’équipe.' },
    ],
    example: {
      title: 'Exemple : une officine de quartier à Fès',
      text: 'Imaginons une officine de quartier à Fès dont la clientèle vient surtout pour les ordonnances, mais qui a développé un rayon dermocosmétique et bébé. Le pharmacien lance une carte cashback de 5 % valable uniquement sur la parapharmacie, et l’indique en toutes lettres dans les règles. Le QR code est affiché près du rayon solaire et à la caisse. Après chaque achat, le préparateur saisit le montant de parapharmacie dans le scanner. Avant l’été, un message annonce l’arrivée des protections solaires ; pendant le Ramadan, un autre précise les nouveaux horaires. Aucune notification ne mentionne de médicament ou de traitement.',
    },
    faq: [
      { q: 'Peut-on faire un programme de fidélité sur les médicaments ?', a: 'Nous recommandons de les exclure complètement. La promotion des médicaments est strictement encadrée, et un programme de fidélité ne doit jamais inciter à en consommer. Concentrez la carte sur la parapharmacie, la dermocosmétique, l’hygiène et les produits pour bébé, et vérifiez les règles de votre profession.' },
      { q: 'Quelles données clients faut-il collecter ?', a: 'Le minimum : prénom et téléphone, éventuellement la date de naissance, et jamais de donnée de santé. TRYB Loyalty est conforme CNDP (N° D-GC-400/2023).' },
      { q: 'Cashback ou points, que choisir en parapharmacie ?', a: 'Le cashback est plus simple à comprendre : 5 % de chaque achat de parapharmacie deviennent un montant en dirhams. Les points conviennent si vous voulez proposer des récompenses précises, comme un produit offert à partir d’un certain total.' },
      { q: 'La carte fonctionne-t-elle sans application ?', a: 'Oui, elle s’ajoute à Apple Wallet ou Google Wallet en scannant un QR code, sans rien à télécharger.' },
      { q: 'Combien coûte la solution ?', a: 'À partir de 390 DH par mois, avec cartes et notifications push illimitées, et un essai gratuit de 14 jours sans carte bancaire.' },
    ],
    related: [
      '/carte-fidelite-cashback',
      '/carte-fidelite-points',
      '/carte-remise-fidelite',
      '/programme-fidelite/boutique-commerce',
      '/news/tpost/g2z02kask1-carte-de-fidlit-numrique-et-cndp-amp-rgp',
    ],
  },

  // 4. Salles de sport, clubs, studios yoga et crossfit
  {
    slug: '/programme-fidelite/salle-de-sport',
    kind: 'industry',
    keyword: 'carte de fidélité salle de sport',
    title: 'Carte de fidélité salle de sport | TRYB Loyalty',
    description:
      'Carte de fidélité salle de sport : carte 10 séances, suivi des passages, parrainage et relance des adhérents inactifs, dans Apple Wallet et Google Wallet.',
    h1: 'Carte de fidélité salle de sport : séances, abonnements et parrainage',
    intro:
      'Une carte de fidélité salle de sport sert surtout à une chose : que vos adhérents continuent de venir après le premier mois. TRYB Loyalty place la carte 10 séances, le suivi des passages et les relances dans Apple Wallet et Google Wallet, ajoutés en scannant un QR code à l’accueil, sans application à télécharger.',
    pass: { shop: 'Studio Fit', label: 'SÉANCES', value: '6 / 10', stamps: 6, color: '#1f2a44' },
    sections: [
      {
        h2: 'Pourquoi une carte de fidélité salle de sport',
        paragraphs: [
          'Dans une salle de sport, le vrai sujet n’est pas d’attirer des inscrits en septembre ou en janvier, c’est de les garder. Un adhérent qui espace ses séances finit par ne plus venir, puis ne renouvelle pas. Clubs, studios de yoga, box de crossfit et salles de quartier connaissent le même schéma, à Casablanca comme à Tanger ou Agadir.',
          'Une carte digitale rend la fréquentation visible pour l’adhérent comme pour vous. Chaque passage est enregistré, la carte affiche ce qui reste sur un forfait, et le CRM vous indique qui n’est plus venu depuis plusieurs semaines. C’est cette information qui permet d’agir avant le non-renouvellement.',
          'Pour les adhérents, la carte est dans le téléphone, avec un lien vers le planning, le numéro de l’accueil en un clic et l’itinéraire vers la salle.',
        ],
      },
      {
        h2: 'Carte séances, abonnement ou points : les bonnes mécaniques',
        paragraphs: [
          'Le type de carte dépend de la façon dont vous vendez vos cours et vos entrées. TRYB Loyalty propose 8 types de cartes ; cinq se prêtent bien au sport.',
          'Pour un abonnement mensuel classique, la carte peut servir de carte de membre et de compteur d’assiduité, avec les conditions de l’abonnement écrites dans les règles de la promotion. Un changement de tarif ou de planning s’affiche ensuite sur toutes les cartes, sans les réémettre.',
        ],
        bullets: [
          'Abonnement pour les carnets : une carte 10 séances de yoga, de pilates ou de boxe, décomptée à chaque cours. L’adhérent voit en temps réel combien il lui en reste.',
          'Multipass pour les entrées prépayées : un pack de 10 entrées à la salle de musculation ou à la piscine, consommé visite après visite.',
          'Tampons pour récompenser l’assiduité : un tampon par séance, une séance avec un coach offerte au 10e passage.',
          'Récompenses (points) pour les clubs qui vendent aussi boissons, compléments ou vêtements : des points par dirham dépensé, échangeables contre des avantages.',
          'Coupon pour la séance d’essai : une première séance gratuite ou à prix réduit pour un nouveau visiteur.',
        ],
      },
      {
        h2: 'Parrainage et relances : les deux leviers d’une salle',
        paragraphs: [
          'Le bouche-à-oreille compte beaucoup dans le sport : on s’inscrit plus facilement avec un ami. Avec le programme de parrainage, l’adhérent partage la carte avec un proche et gagne des points ou un bonus que vous définissez. Vous élargissez votre base sans budget publicitaire. Le parrainage est inclus à partir du forfait Grow.',
          'Le rappel automatique envoyé 28 jours après le dernier passage est le signal d’un adhérent en train de décrocher. Le message peut proposer un cours découverte, une séance avec un coach ou simplement rappeler le planning. Le message de contrôle qualité, envoyé une heure après la séance, vous signale vite un vestiaire mal entretenu ou un cours trop chargé.',
          'Le calendrier sportif au Maroc a ses temps forts. Pendant le Ramadan, beaucoup déplacent leur entraînement après le ftour ou tard le soir : une notification manuelle, gratuite, annonce les nouveaux horaires. Après l’Aïd, à la rentrée de septembre et avant l’été, un message ciblé vers les adhérents inactifs relance la reprise.',
        ],
      },
      {
        h2: 'À l’accueil : scanner chaque passage',
        paragraphs: [
          'L’accueil installe l’application scanner PWA sur une tablette ou un téléphone. À l’arrivée, l’adhérent présente sa carte, le réceptionniste ou le coach la scanne et décompte une séance ou ajoute un tampon. Pas de badge à fabriquer, pas de lecteur à acheter.',
          'Chaque coach ou réceptionniste peut avoir son compte manager. Les clubs équipés d’un logiciel de gestion peuvent relier TRYB Loyalty via l’API, les webhooks ou Zapier, selon le forfait.',
          'Le paiement de l’abonnement se fait comme aujourd’hui, en espèces, par carte ou par virement ; la carte digitale enregistre ensuite les séances et les passages.',
        ],
      },
      {
        h2: 'Les indicateurs à surveiller',
        paragraphs: [
          'Le tableau de bord donne le nombre de cartes installées, de séances décomptées et de récompenses utilisées. Pour une salle de sport, trois questions comptent plus que les autres : combien d’adhérents viennent chaque semaine, combien décrochent, et combien reviennent après une relance.',
          'Suivez ces chiffres avant et après chaque période sensible, comme le Ramadan ou l’été, pour savoir quels messages font revenir vos adhérents.',
        ],
        bullets: [
          'La fréquentation moyenne par adhérent et par mois.',
          'Le nombre d’adhérents sans passage depuis 28 jours.',
          'Les renouvellements de cartes séances et d’abonnements.',
          'Les inscriptions venues du parrainage.',
        ],
      },
    ],
    steps: [
      { t: 'Choisissez la formule', d: 'Créez une carte abonnement 10 séances, une carte à tampons d’assiduité ou une carte points, et testez-la en mode sandbox.' },
      { t: 'Personnalisez la carte', d: 'Choisissez un des 111 modèles, ajoutez le logo de la salle, vos couleurs, le lien vers le planning ou la réservation et le téléphone de l’accueil.' },
      { t: 'Inscrivez vos adhérents', d: 'Affichez le PDF A4 avec QR code à l’accueil et dans les vestiaires, importez votre base d’adhérents existante et partagez le lien d’installation sur vos réseaux.' },
      { t: 'Scannez à chaque passage', d: 'Installez le scanner PWA à l’accueil et créez un compte manager par coach ou réceptionniste.' },
    ],
    example: {
      title: 'Exemple : un studio de yoga à Tanger',
      text: 'Prenons un studio de yoga à Tanger qui vend des cours à l’unité et des carnets. Il remplace ses cartes en carton par une carte abonnement 10 séances : l’élève paie son carnet à l’accueil, la carte est chargée, et chaque cours décompte une séance. Le QR code est affiché à l’entrée et le lien partagé dans le groupe WhatsApp des élèves. Les élèves sans cours depuis 28 jours reçoivent un rappel automatique, et le studio envoie chaque dimanche le planning de la semaine. Pendant le Ramadan, il annonce par notification ses séances du soir après le ftour. Il active aussi le parrainage pour que chaque élève puisse inviter une amie.',
    },
    faq: [
      { q: 'Peut-on gérer une carte 10 séances avec TRYB Loyalty ?', a: 'Oui. La carte abonnement affiche le nombre de séances restantes et se décompte à chaque passage avec le scanner. L’adhérent voit son solde dans Apple Wallet ou Google Wallet.' },
      { q: 'Comment relancer les adhérents qui ne viennent plus ?', a: 'Une notification automatique part 28 jours après le dernier passage. Vous pouvez aussi envoyer gratuitement un message manuel à toute votre base ou à un segment de votre CRM.' },
      { q: 'Le parrainage est-il inclus ?', a: 'Le programme de parrainage est disponible à partir du forfait Grow. L’adhérent partage la carte avec un proche et reçoit des points ou un bonus que vous définissez.' },
      { q: 'Faut-il un lecteur de badge ?', a: 'Non. L’application scanner PWA fonctionne sur un smartphone ou une tablette, avec la caméra. Aucun matériel supplémentaire n’est nécessaire.' },
      { q: 'Combien coûte une carte de fidélité pour une salle de sport ?', a: 'À partir de 390 DH par mois, avec cartes et notifications push illimitées. Essai gratuit de 14 jours sans carte bancaire et remboursement sans justification possible sous 60 jours.' },
    ],
    related: [
      '/carte-abonnement-fidelite',
      '/carte-multipass',
      '/carte-fidelite-points',
      '/coupon-numerique',
      '/programme-fidelite/salon-beaute-barbier',
    ],
  },

  // 5. Boutiques : prêt-à-porter, chaussures, concept stores, épiceries fines, proximité
  {
    slug: '/programme-fidelite/boutique-commerce',
    kind: 'industry',
    keyword: 'programme de fidélité boutique',
    title: 'Programme de fidélité boutique et commerce | TRYB Loyalty',
    description:
      'Programme de fidélité boutique : cashback, points, remise ou chèque-cadeau pour le prêt-à-porter, les concept stores et les commerces de proximité au Maroc.',
    h1: 'Programme de fidélité boutique : mode, concept stores et commerces de quartier',
    intro:
      'Un programme de fidélité boutique doit récompenser aussi bien le client qui vient trois fois par an et dépense beaucoup que celui du quartier qui passe chaque semaine. TRYB Loyalty adapte la carte à ces deux cas, dans Apple Wallet et Google Wallet, ajoutée en scannant un QR code en caisse, sans application à télécharger.',
    pass: { shop: 'Concept Store', label: 'POINTS', value: '1 240 pts', color: '#33285a' },
    sections: [
      {
        h2: 'Un programme de fidélité boutique adapté à votre rythme de vente',
        paragraphs: [
          'Une boutique de prêt-à-porter à Casablanca, un concept store à Marrakech, une épicerie fine à Rabat ou une supérette de quartier n’ont pas les mêmes clients. Les uns les voient quelques fois par an, pour l’Aïd ou la rentrée ; les autres chaque semaine.',
          'Dans les deux cas, le problème est le même : vous ne savez pas qui revient. La carte digitale crée une fiche client à chaque installation, enregistre chaque achat et vous permet de recontacter vos clients gratuitement par notification push, sans passer par des SMS payants.',
          'Elle remplace aussi les remises improvisées en caisse. Au lieu d’accorder une réduction au cas par cas, vous appliquez une règle écrite, visible sur la carte, la même pour tout le monde.',
        ],
      },
      {
        h2: 'Cashback, points ou remise : comment choisir',
        paragraphs: [
          'Quand le panier est élevé et les visites espacées, les mécaniques basées sur le montant dépensé sont les plus justes. Quand le panier est petit et fréquent, la simplicité compte davantage.',
          'Le cashback a un avantage sur la remise immédiate : la valeur reste chez vous et se dépense lors de la visite suivante, ce qui crée une raison de revenir. La remise à niveaux, elle, convient pour distinguer vos meilleurs clients sans toucher à vos prix affichés.',
        ],
        bullets: [
          'Cashback pour le prêt-à-porter et les chaussures : 5 % de chaque achat crédités sur la carte. Une paire à 800 DH rapporte 40 DH à dépenser lors du prochain achat.',
          'Récompenses (points) pour le concept store et l’épicerie fine : 1 point par dirham dépensé, échangeable contre un produit ou un bon d’achat.',
          'Remise à plusieurs niveaux pour les meilleurs clients : -5 % dès l’inscription, -10 % au-delà d’un montant cumulé que vous fixez.',
          'Tampons pour le commerce de proximité : un tampon par achat de plus de 50 DH, un produit offert au 10e.',
          'Chèque-cadeau et coupon : un chèque-cadeau de 300 ou 500 DH pour l’Aïd et les anniversaires, un coupon pour faire venir de nouveaux clients à l’ouverture ou pendant les soldes.',
        ],
      },
      {
        h2: 'Les temps forts du commerce au Maroc',
        paragraphs: [
          'Le calendrier commercial marocain se prête bien aux notifications manuelles. Les semaines qui précèdent l’Aïd el-Fitr sont celles des vêtements neufs pour les enfants et des tenues de fête ; la rentrée de septembre concentre les achats de chaussures et de cartables ; l’été apporte les mariages et le retour des Marocains résidant à l’étranger. Un message envoyé au bon segment, au bon moment, ne coûte rien avec les notifications push.',
          'Pendant le Ramadan, les horaires changent et beaucoup de boutiques restent ouvertes tard après le ftour : une notification annonce vos horaires de soirée. La notification géolocalisée, déclenchée à moins de 100 mètres du magasin, est particulièrement utile dans une rue commerçante ou un centre commercial, où le client passe souvent devant sans entrer.',
          'Le rappel automatique 28 jours après le dernier achat convient aux commerces de proximité. Pour le prêt-à-porter, privilégiez les messages liés aux collections, et le contrôle qualité une heure après l’achat pour recueillir les avis.',
        ],
      },
      {
        h2: 'En caisse : un geste simple, quel que soit le paiement',
        paragraphs: [
          'Le vendeur ouvre l’application scanner PWA sur son téléphone ou la tablette de la caisse, scanne la carte du client et saisit le montant du ticket ou ajoute un tampon. Espèces, carte bancaire ou paiement mobile : le mode de paiement ne change rien.',
          'Chaque vendeur peut avoir son compte manager, pour suivre l’activité par employé ou par magasin ; avec plusieurs boutiques, la même carte fonctionne partout, selon les géolocalisations du forfait. Si vous vendez en ligne, l’API, les webhooks et Zapier relient votre site ou votre caisse pour attribuer les points automatiquement.',
          'Vous avez déjà un fichier clients ? Importez-le pour émettre des cartes en quelques minutes.',
        ],
      },
      {
        h2: 'Les chiffres à suivre',
        paragraphs: [
          'Les statistiques intégrées montrent le nombre de cartes installées, les montants crédités et les récompenses utilisées. Croisez-les avec vos ventes pour voir l’effet réel du programme sur votre chiffre d’affaires.',
          'Si le cashback s’accumule sans être dépensé, rappelez le solde par notification avant une nouvelle collection. Si peu de clients installent la carte, faites-la proposer systématiquement en caisse.',
        ],
        bullets: [
          'La part des tickets associés à une carte de fidélité.',
          'La fréquence d’achat des porteurs de carte.',
          'Le taux d’utilisation du cashback ou des points.',
          'Les ventes de chèques-cadeaux avant l’Aïd et les fêtes.',
        ],
      },
    ],
    steps: [
      { t: 'Choisissez la mécanique', d: 'Cashback, points, remise ou tampons : créez la promotion qui correspond à votre panier moyen et testez-la en mode sandbox.' },
      { t: 'Créez la carte', d: 'Partez d’un des 111 modèles, ajoutez logo, couleurs, adresse, lien vers votre Instagram ou votre site et les règles de la promotion.' },
      { t: 'Inscrivez vos clients', d: 'Affichez le PDF A4 avec QR code en caisse et en cabine, importez votre fichier clients et partagez le lien sur vos réseaux et sur WhatsApp.' },
      { t: 'Équipez vos vendeurs', d: 'Installez le scanner PWA sur les téléphones de la boutique et créez un compte manager par vendeur.' },
    ],
    example: {
      title: 'Exemple : un magasin de chaussures à Casablanca',
      text: 'Imaginons un magasin de chaussures du Maârif, à Casablanca, avec une clientèle de familles. Il remplace les remises accordées au cas par cas par un cashback de 5 % crédité sur la carte. Le vendeur propose la carte à chaque passage en caisse et scanne le ticket. Trois semaines avant l’Aïd el-Fitr, le gérant envoie une notification aux porteurs de carte pour présenter la collection enfants et rappeler leur solde disponible. Fin août, un second message vise la rentrée. Il ajoute un chèque-cadeau de 300 DH pour les clients qui cherchent un cadeau.',
    },
    faq: [
      { q: 'Quelle carte de fidélité pour une boutique de vêtements ?', a: 'Le cashback est souvent le plus adapté : il récompense le montant dépensé et ramène le client pour utiliser son solde. Pour distinguer les meilleurs clients, une remise à plusieurs niveaux est aussi possible.' },
      { q: 'Puis-je utiliser la carte dans plusieurs magasins ?', a: 'Oui. La carte fonctionne dans tous vos points de vente, avec un compte manager pour chaque vendeur. Le nombre de géolocalisations et de managers dépend du forfait.' },
      { q: 'Je vends aussi en ligne, est-ce compatible ?', a: 'Oui. Via l’API, les webhooks ou Zapier, vous pouvez relier votre boutique en ligne pour attribuer les points automatiquement ; l’API est incluse à partir du forfait Business. Vous pouvez aussi émettre des cartes via un widget sur votre site.' },
      { q: 'Mes clients paient en espèces, est-ce un problème ?', a: 'Non. Le scan de la carte se fait après l’encaissement, quel que soit le mode de paiement.' },
      { q: 'Combien coûte un programme de fidélité pour une boutique ?', a: 'À partir de 390 DH par mois, avec cartes et notifications push illimitées. Essai gratuit de 14 jours sans carte bancaire.' },
    ],
    related: [
      '/carte-fidelite-cashback',
      '/carte-fidelite-points',
      '/carte-remise-fidelite',
      '/carte-cadeau-numerique',
      '/programme-fidelite/pharmacie-parapharmacie',
    ],
  },

  // 6. Boulangeries, pâtisseries, msemen et baghrir, viennoiseries
  {
    slug: '/programme-fidelite/boulangerie-patisserie',
    kind: 'industry',
    keyword: 'carte de fidélité boulangerie',
    title: 'Carte de fidélité boulangerie pâtisserie | TRYB Loyalty',
    description:
      'Carte de fidélité boulangerie et pâtisserie : tampons, packs prépayés et push gratuits pour le Ramadan et l’Aïd, dans Apple et Google Wallet. Sans appli.',
    h1: 'Carte de fidélité boulangerie et pâtisserie, sans papier ni application',
    intro:
      'Une carte de fidélité boulangerie doit aller aussi vite que votre comptoir le matin : un client, un pain, quelques secondes. TRYB Loyalty met cette carte dans Apple Wallet et Google Wallet, ajoutée en scannant un QR code près de la caisse, sans application à télécharger, et vous permet de prévenir vos clients gratuitement avant le Ramadan et l’Aïd.',
    pass: { shop: 'Boulangerie du Quartier', label: 'TAMPONS', value: '8 / 10', stamps: 8, color: '#6a3d14' },
    sections: [
      {
        h2: 'Pourquoi une carte de fidélité boulangerie digitale',
        paragraphs: [
          'La boulangerie est le commerce de la fréquence : certains clients passent chaque jour pour le pain, d’autres le week-end pour les viennoiseries, le msemen ou le baghrir du petit-déjeuner. Ils viennent souvent parce que vous êtes sur leur chemin. Le jour où une autre boulangerie ouvre au coin de la rue, cette habitude peut changer vite.',
          'La carte papier se perd et ne vous apprend rien sur vos clients. La carte digitale reste dans le téléphone, se met à jour à chaque passage et crée une fiche dans votre CRM, ce qui vous permet d’écrire gratuitement à vos habitués.',
          'Pour une pâtisserie, la logique est un peu différente : les visites sont moins fréquentes, mais le panier est plus élevé, avec des gâteaux d’anniversaire, des plateaux de gâteaux marocains ou des commandes pour les fêtes. La carte doit récompenser ces deux comportements.',
        ],
      },
      {
        h2: 'Tampons, multipass ou points : les mécaniques adaptées',
        paragraphs: [
          'Le ticket moyen d’une boulangerie est faible et la fréquence élevée : la mécanique doit être lisible en une seconde au comptoir, par le client comme par la vendeuse.',
          'Fixez un montant minimum pour le tampon, sinon un pain à quelques dirhams compte autant qu’une commande de 80 DH. Et commencez par une seule promotion : votre équipe la retiendra plus facilement en période de rush.',
        ],
        bullets: [
          'Tampons pour le pain et les viennoiseries : un tampon par achat à partir de 15 DH, une viennoiserie ou un petit-déjeuner offert au 10e passage.',
          'Multipass pour les habitués : un pack de 10 petits-déjeuners prépayés, consommé jour après jour. Le client paie une fois et ne cherche plus sa monnaie.',
          'Récompenses (points) pour la pâtisserie : des points par dirham dépensé, échangeables contre une boîte de gâteaux ou une réduction sur une commande.',
          'Chèque-cadeau pour les occasions : un montant à offrir pour un gâteau d’anniversaire, une naissance ou un plateau de fête.',
          'Coupon pour une ouverture : une viennoiserie offerte au premier achat pour faire découvrir votre adresse.',
        ],
      },
      {
        h2: 'Ramadan et Aïd : les périodes où la carte compte le plus',
        paragraphs: [
          'Le Ramadan est souvent le mois le plus chargé pour une boulangerie-pâtisserie marocaine : msemen, harcha, baghrir, chebakia, sellou et pain pour le ftour, avec une affluence concentrée en fin d’après-midi. Une notification push manuelle envoyée quelques jours avant le début du mois peut annoncer vos horaires, vos spécialités et la possibilité de commander à l’avance. La carte contient d’ailleurs votre numéro de téléphone en un clic.',
          'Avant l’Aïd el-Fitr, les commandes de gâteaux secs, cornes de gazelle et ghriba arrivent en masse. Un message envoyé une à deux semaines avant permet d’étaler les commandes au lieu de les recevoir toutes la veille. Après les fêtes, le rappel automatique 28 jours après le dernier achat relance les clients qui ne sont pas revenus.',
          'Le reste de l’année, la notification géolocalisée à moins de 100 mètres rappelle votre fournée du matin aux passants, et le contrôle qualité une heure après l’achat vous renseigne sur un produit ou l’accueil.',
        ],
      },
      {
        h2: 'Au comptoir : rapide même aux heures de pointe',
        paragraphs: [
          'La vendeuse ou le vendeur ouvre l’application scanner PWA sur le téléphone de la boutique, scanne la carte présentée par le client et ajoute un tampon ou décompte une unité du multipass. L’opération prend quelques secondes et se fait après le paiement, en espèces comme par carte.',
          'Aux pointes du matin et d’avant le ftour, affichez le QR code d’inscription bien en vue, pour que les nouveaux clients installent la carte en attendant leur tour. Chaque employé peut avoir son compte manager, pour suivre les tampons attribués par personne.',
          'Si vous avez plusieurs points de vente, la même carte fonctionne partout, avec un nombre de géolocalisations qui dépend du forfait.',
        ],
      },
      {
        h2: 'Ce qu’il faut mesurer',
        paragraphs: [
          'Le tableau de bord vous donne les cartes installées, les tampons distribués et les récompenses utilisées en temps réel. Pour une boulangerie, la question principale est simple : vos habitués passent-ils plus souvent, et reviennent-ils après une absence ?',
          'Comparez ces chiffres d’une période à l’autre, par exemple d’un Ramadan à l’autre, pour savoir quels messages et quelles récompenses fonctionnent vraiment chez vous.',
        ],
        bullets: [
          'Le nombre de cartes installées chaque semaine.',
          'La fréquence de passage des porteurs de carte.',
          'Les packs multipass vendus et renouvelés.',
          'Les commandes de fêtes reçues après vos notifications de Ramadan et d’Aïd.',
        ],
      },
    ],
    steps: [
      { t: 'Créez la promotion', d: 'Tampons, multipass ou points : définissez la règle, par exemple un tampon par achat à partir de 15 DH et une viennoiserie offerte au 10e. Testez-la en mode sandbox.' },
      { t: 'Personnalisez la carte', d: 'Choisissez un des 111 modèles, ajoutez votre logo, vos couleurs, vos horaires, votre téléphone et un lien vers votre page Instagram.' },
      { t: 'Affichez le QR code', d: 'Imprimez le PDF A4 généré automatiquement et placez-le en vitrine et près de la caisse. Partagez le lien d’installation avec vos clients sur WhatsApp.' },
      { t: 'Scannez à chaque passage', d: 'Installez le scanner PWA sur le téléphone du comptoir et créez un compte manager par employé.' },
    ],
    example: {
      title: 'Exemple : une boulangerie-pâtisserie à Agadir',
      text: 'Prenons une boulangerie-pâtisserie de quartier à Agadir. Elle lance une carte à tampons : un tampon par achat à partir de 15 DH, une viennoiserie offerte au 10e, avec le QR code à la caisse et en vitrine. Une semaine avant le Ramadan, la gérante envoie une notification pour annoncer le msemen, la chebakia et les horaires d’avant le ftour, avec le numéro de téléphone pour commander. Dix jours avant l’Aïd, un second message invite à réserver les plateaux de gâteaux. Elle suit chaque semaine les cartes installées et les tampons distribués.',
    },
    faq: [
      { q: 'Quelle récompense proposer dans une boulangerie ?', a: 'Une récompense simple et immédiate : une viennoiserie, un pain spécial ou un petit-déjeuner offert au 10e passage. Fixez un montant minimum par tampon pour que la récompense reste compatible avec vos marges.' },
      { q: 'Le scan ne va-t-il pas ralentir la file le matin ?', a: 'Le scan prend quelques secondes avec le téléphone de la caisse. Les nouveaux clients peuvent installer la carte en scannant le QR code pendant qu’ils attendent leur tour.' },
      { q: 'Mes clients plus âgés sauront-ils l’utiliser ?', a: 'La carte s’ajoute en scannant un QR code, sans application ; il suffit ensuite de montrer l’écran à la caisse. Votre équipe peut aider à l’installer la première fois.' },
      { q: 'Puis-je vendre des packs prépayés ?', a: 'Oui, avec la carte multipass : le client paie un pack, par exemple 10 petits-déjeuners, et chaque passage décompte une unité. Il voit le solde restant dans Apple Wallet ou Google Wallet.' },
      { q: 'Combien coûte une carte de fidélité pour une boulangerie ?', a: 'À partir de 390 DH par mois, notifications push illimitées incluses. Essai gratuit de 14 jours sans carte bancaire et remboursement sans justification sous 60 jours.' },
    ],
    related: [
      '/carte-fidelite-tampons',
      '/carte-multipass',
      '/carte-cadeau-numerique',
      '/programme-fidelite/cafe-restaurant',
      '/news/tpost/j238kbu751-faut-il-proposer-une-carte-de-fidlit-dig',
    ],
  },
];
