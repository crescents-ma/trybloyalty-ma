import type { LandingPage } from './types';

// French SEO landing pages: the pillar page and the 8 card types.
// Facts used here come from src/i18n/pages/fr.ts only. Examples are illustrative scenarios.
export const typePages: LandingPage[] = [
  // 1. Pillar
  {
    slug: '/carte-de-fidelite-digitale',
    kind: 'pillar',
    keyword: 'carte de fidélité digitale',
    title: 'Carte de fidélité digitale et numérique | TRYB Loyalty',
    description: "Carte de fidélité digitale ou numérique dans Apple Wallet et Google Wallet : fonctionnement, 8 types de cartes, prix dès 390 DH/mois et conformité CNDP.",
    h1: 'Carte de fidélité digitale : le guide pour les commerces au Maroc',
    intro: "Une carte de fidélité digitale, aussi appelée carte de fidélité numérique, remplace la carte en carton par un pass enregistré dans Apple Wallet ou Google Wallet. Le client l'ajoute en scannant un QR code, sans télécharger d'application, et vous la gérez depuis un tableau de bord. Ce guide explique son fonctionnement, les 8 types de cartes possibles et ce qu'elle coûte.",
    pass: { shop: 'Café Atlas', label: 'TAMPONS', value: '7 / 10', stamps: 7, color: '#1F3A5F' },
    sections: [
      {
        h2: "Qu'est-ce qu'une carte de fidélité digitale ?",
        paragraphs: [
          "C'est la version dématérialisée de la carte que l'on tamponne au comptoir. Au lieu d'un carton glissé dans un portefeuille, le client garde un pass dans l'application Cartes (Wallet) de son iPhone ou dans Google Wallet sur Android. Ce pass affiche votre logo, vos couleurs, le solde du client (tampons, points ou montant) et un QR code que votre équipe scanne à chaque passage.",
          "On parle indifféremment de carte de fidélité digitale ou de carte de fidélité numérique : les deux expressions désignent exactement le même outil. « Digitale » est plus courant dans le vocabulaire marketing, « numérique » dans les textes officiels et la presse. Pour un commerçant de Casablanca ou de Fès, l'enjeu n'est pas le mot mais l'usage : une carte que le client a toujours sur lui, puisqu'elle vit dans son téléphone.",
          "La différence avec une application de fidélité est importante. Une application demande au client de la chercher dans un store, de l'installer, de créer un compte et de lui laisser de la place sur son téléphone. Un pass Wallet s'ajoute en deux gestes depuis le navigateur et s'appuie sur une application déjà présente. Pour un café de quartier ou une parapharmacie, c'est souvent ce qui sépare un programme que les clients rejoignent d'un programme qu'ils ignorent.",
        ],
      },
      {
        h2: 'Comment fonctionne une carte dans Apple Wallet et Google Wallet',
        paragraphs: [
          "Tout commence par un QR code. Vous l'affichez près de la caisse, sur la vitrine ou sur un chevalet de table, et vous partagez le même lien d'installation sur Instagram, Facebook ou WhatsApp. Le client scanne le code avec l'appareil photo de son téléphone, remplit un court formulaire que vous avez défini (prénom, numéro de téléphone, date de naissance par exemple) et ajoute la carte à son Wallet. Ses informations arrivent aussitôt dans le CRM intégré.",
          "À chaque achat, le caissier ouvre l'application scanner de TRYB Loyalty, une PWA gratuite qui fonctionne dans le navigateur d'un téléphone ou d'une tablette, sans matériel supplémentaire. Il scanne le QR code de la carte et ajoute un tampon, des points ou un montant. La carte se met à jour sur le téléphone du client en quelques secondes, et une notification lui confirme son nouveau solde.",
          "Le pass reste modifiable après son installation. Si vous changez la couleur, le texte des conditions, vos horaires ou le lien vers votre page de réservation, la modification s'affiche sur toutes les cartes déjà installées, sans rien réémettre. La carte peut aussi contenir votre numéro de téléphone cliquable, vos réseaux sociaux et un lien d'itinéraire qui ouvre l'application de cartes du client.",
          "Les notifications PUSH passent par le Wallet et s'affichent sur l'écran de verrouillage. Elles sont gratuites et illimitées : confirmation après chaque transaction, demande d'avis une heure après le passage, rappel automatique 28 jours après le dernier achat, messages marketing envoyés à toute la clientèle ou à un segment, et notification géolocalisée quand un client passe à moins de 100 mètres de votre point de vente.",
        ],
      },
      {
        h2: 'Pourquoi elle remplace avantageusement le papier et le plastique',
        paragraphs: [
          "La carte en carton a trois défauts que tous les commerçants connaissent : elle se perd, elle s'oublie à la maison et elle se complète avec un tampon acheté en papeterie. Le client qui la perd à huit tampons sur dix repart frustré, et vous n'avez aucun moyen de savoir combien de cartes circulent ni qui sont leurs porteurs.",
          "La carte plastique règle une partie du problème, mais elle coûte cher à imprimer, demande un stock et finit au fond d'un tiroir, car personne ne garde dix cartes de magasin dans son portefeuille. Avec un pass numérique, le nombre de cartes émises est illimité et chaque carte est liée à un client identifié, que vous pouvez recontacter.",
          "Le vrai changement concerne la relation. Une carte papier ne parle jamais à votre client. Une carte digitale vous permet de lui annoncer un nouveau produit, de lui rappeler que sa récompense l'attend ou de le relancer quand il ne revient plus, sans payer de SMS. Les statistiques intégrées montrent combien de cartes sont installées, combien de récompenses ont été remises et quels clients ne sont pas revenus.",
        ],
        bullets: [
          "Pas de carte perdue ni oubliée : elle est dans le téléphone",
          "Pas de tampon falsifié : chaque ajout passe par le scanner et un compte manager",
          "Pas d'impression : cartes illimitées dans tous les forfaits",
          "Un contact direct et gratuit avec chaque porteur de carte",
          "Un contrôle des doublons : un client, une carte par promotion",
        ],
      },
      {
        h2: 'Les cartes qui récompensent la fréquence de visite',
        paragraphs: [
          "La carte à tampons est la plus simple à comprendre : un achat, un tampon, et une récompense au bout de la série, par exemple le 11e café offert après 10 achats. Elle convient aux achats répétés et de faible montant, dans les cafés, snacks, boulangeries, pressings ou stations de lavage. Vous choisissez le nombre de cases et l'image des tampons, y compris votre propre pictogramme.",
          "La carte d'abonnement sert à vendre des prestations par lot : 10 séances de hammam, 5 coupes chez le barbier, 4 lavages de voiture. Le client paie la formule, la carte affiche les séances restantes et votre équipe en déduit une à chaque visite. Elle sécurise un revenu à l'avance et donne au client une raison claire de revenir.",
          "Le multipass fonctionne avec des tampons prépayés. Le client achète un pack, par exemple 10 jus pressés ou 10 petits-déjeuners, et le consomme visite après visite. À la différence de la carte à tampons, la consommation est déjà payée : c'est un outil de trésorerie autant que de fidélité, utile dans les commerces où le client passe presque tous les jours.",
          "La carte à points, appelée carte Récompenses dans TRYB Loyalty, attribue des points en fonction du montant dépensé, par exemple 1 point par dirham. Les points s'échangent contre des récompenses de valeur croissante que vous définissez. Elle convient quand les paniers varient beaucoup d'un client à l'autre, comme en parapharmacie, en épicerie fine ou en boutique.",
        ],
      },
      {
        h2: 'Les cartes qui récompensent la dépense ou attirent de nouveaux clients',
        paragraphs: [
          "La carte cashback crédite un pourcentage de chaque achat sur la carte du client, par exemple 5 %, sous forme de solde en dirhams à utiliser lors d'une prochaine visite. Le client voit un montant concret plutôt qu'un nombre de points abstrait, ce qui la rend lisible pour les supérettes, les boutiques de vêtements ou les opticiens.",
          "La carte de remise applique un pourcentage de réduction qui augmente par niveaux : 5 % au départ, puis 7 % et 10 % à mesure que le client cumule des achats, par exemple. Elle récompense les meilleurs clients de façon visible et convient aux commerces qui pratiquaient déjà la remise aux habitués à la main, comme les quincailleries ou les magasins de pièces auto.",
          "Le coupon numérique sert à faire venir une première fois. Vous diffusez un lien ou un QR code avec une offre de bienvenue, comme une réduction sur le premier soin, et le coupon s'utilise une seule fois en caisse. Les coordonnées du nouveau client rejoignent votre CRM, ce qui permet ensuite de lui proposer une carte de fidélité classique.",
          "La carte cadeau numérique, ou chèque-cadeau, se vend comme un bon d'achat : le client paie un montant, par exemple 500 DH, et la carte affiche le solde disponible. À chaque utilisation, le caissier déduit la somme dépensée. Elle génère des ventes pour l'Aïd, les anniversaires ou les mariages, sans bons papier à imprimer.",
        ],
      },
      {
        h2: 'Combien coûte une carte de fidélité numérique et que dit la CNDP ?',
        paragraphs: [
          "Chez TRYB Loyalty, les forfaits commencent à 390 DH par mois hors taxes avec le forfait Start, facturé annuellement. Il comprend une promotion (un type de carte), un point de vente géolocalisé, un compte manager, des cartes illimitées et des notifications PUSH illimitées. Les forfaits Grow, Business et Franchise ajoutent des promotions, des points de vente et des comptes managers, ainsi que le programme de parrainage, l'automatisation PUSH et l'API.",
          "Il n'y a ni coût par carte ni coût par notification. Les seuls frais variables possibles sont les SMS, proposés en option payante si vous voulez diffuser votre lien de cette façon. Vous pouvez tester n'importe quel forfait pendant 14 jours sans carte bancaire, puis bénéficier d'un remboursement sans justification pendant 60 jours.",
          "Une carte de fidélité numérique collecte des données personnelles : nom, téléphone, parfois date de naissance. Au Maroc, ce traitement relève de la loi 09-08, sous le contrôle de la CNDP. TRYB Loyalty est conforme CNDP sous le numéro D-GC-400/2023, ainsi qu'au RGPD pour vos clients européens. De votre côté, ne demandez dans le formulaire que les informations dont vous avez réellement besoin.",
        ],
      },
    ],
    steps: [
      { t: 'Choisissez le type de carte', d: "Partez de votre objectif : faire revenir plus souvent (tampons, points), augmenter le panier (cashback, remise), vendre à l'avance (abonnement, multipass, chèque-cadeau) ou attirer de nouveaux clients (coupon)." },
      { t: 'Créez le design', d: "Sélectionnez l'un des 111 modèles ou partez d'une carte vierge dans le créateur. Ajoutez votre logo, vos couleurs, les règles de la promotion et vos coordonnées. Le mode Sandbox permet de tout tester avant le lancement." },
      { t: 'Imprimez et partagez le QR code', d: "La plateforme génère un PDF A4 avec le QR code, les règles et les instructions d'installation. Affichez-le en caisse et partagez le lien sur vos réseaux sociaux ou par WhatsApp." },
      { t: 'Scannez à chaque passage', d: "Installez l'application scanner PWA sur le téléphone de chaque vendeur. Un scan suffit pour ajouter des tampons, des points ou un montant, et chaque manager a son propre compte pour une comptabilité séparée." },
    ],
    example: {
      title: "Exemple : un café de quartier à Rabat qui abandonne le carton",
      text: "Un café de l'Agdal distribue depuis des années des cartons à tamponner « 10 cafés achetés, le 11e offert ». Le gérant recrée la même promotion en carte à tampons digitale à partir d'un modèle, pose le PDF A4 sur le comptoir et partage le lien sur la page Instagram du café. Les habitués scannent le QR code en attendant leur commande, et le serveur ajoute le tampon depuis le scanner installé sur son téléphone. Pour ceux qui arrivent avec un carton à moitié rempli, il reporte les tampons déjà acquis lors du premier scan. Le lundi matin, le gérant envoie une notification pour annoncer le nouveau menu petit-déjeuner, et le rappel automatique relance les clients qui ne sont pas passés depuis 28 jours.",
    },
    faq: [
      { q: 'Mes clients doivent-ils télécharger une application ?', a: "Non. La carte s'ajoute à Apple Wallet sur iPhone ou à Google Wallet sur Android, deux applications déjà présentes sur la plupart des téléphones. Le client scanne le QR code, remplit le formulaire et enregistre la carte. Il n'a ni compte à créer ni mot de passe à retenir." },
      { q: 'Faut-il un matériel spécial pour scanner les cartes ?', a: "Non. L'application scanner est une PWA gratuite qui s'ouvre dans le navigateur d'un smartphone ou d'une tablette. Vous pouvez aussi relier TRYB Loyalty à votre caisse ou à votre boutique en ligne via l'API, les webhooks ou Zapier, pour que les tampons et les points s'ajoutent à chaque vente." },
      { q: 'Combien coûte une carte de fidélité digitale au Maroc ?', a: "Avec TRYB Loyalty, à partir de 390 DH par mois hors taxes (forfait Start, facturé annuellement), avec cartes et notifications PUSH illimitées. L'essai est gratuit pendant 14 jours sans carte bancaire, et un remboursement sans justification est possible pendant 60 jours." },
      { q: 'Peut-on proposer plusieurs types de cartes en même temps ?', a: "Oui, selon le forfait : Start comprend une promotion, Grow trois, Business dix et Franchise plus de dix. Un salon peut par exemple combiner une carte à tampons pour les brushings et une carte cadeau pour les fêtes." },
      { q: 'Les données de mes clients sont-elles protégées ?', a: "TRYB Loyalty est conforme à la loi 09-08 et à la CNDP (N° D-GC-400/2023), ainsi qu'au RGPD. Un accord de traitement des données est conclu entre vous et TRYB Loyalty lors de votre abonnement, et le contrôle des doublons garde une base de clients propre." },
    ],
    related: [
      '/carte-fidelite-tampons',
      '/carte-fidelite-cashback',
      '/carte-abonnement-fidelite',
      '/carte-fidelite-points',
      '/carte-remise-fidelite',
      '/carte-multipass',
      '/coupon-numerique',
      '/carte-cadeau-numerique',
      '/news/tpost/9ipm7mo051-carte-de-fidlit-numrique-vs-carte-physiq',
      '/news/tpost/g2z02kask1-carte-de-fidlit-numrique-et-cndp-amp-rgp',
    ],
  },

  // 2. Tampons
  {
    slug: '/carte-fidelite-tampons',
    kind: 'type',
    keyword: 'carte de fidélité à tampons',
    title: 'Carte de fidélité à tampons digitale | TRYB Loyalty',
    description: "Créez une carte de fidélité à tampons digitale dans Apple Wallet et Google Wallet : 10 achats, le 11e offert, tampon ajouté d'un scan, rappels PUSH gratuits.",
    h1: 'Carte de fidélité à tampons digitale pour votre commerce',
    intro: "La carte de fidélité à tampons est le programme que les clients connaissent le mieux : chaque achat ajoute un tampon, et la série complète donne droit à une récompense. En version digitale, elle s'installe dans Apple Wallet ou Google Wallet en scannant un QR code, et le tampon s'ajoute d'un scan en caisse.",
    pass: { shop: 'Café Chellah', label: 'TAMPONS', value: '5 / 10', stamps: 5, color: '#5B2333' },
    sections: [
      {
        h2: 'Le principe de la carte de fidélité à tampons',
        paragraphs: [
          "Le mécanisme tient en une phrase : achetez un certain nombre de fois, recevez une récompense. « 9 cafés achetés, le 10e offert », « 6 sandwichs, une boisson offerte », « 8 brushings, le 9e gratuit ». Le client comprend la règle sans explication, ce qui en fait le point de départ idéal d'un premier programme de fidélité.",
          "La carte à tampons récompense la fréquence, pas le montant. Elle est donc adaptée aux achats réguliers dont le prix varie peu : le café et le msemen du matin, le jus frais, le pain, le pressing, le lavage auto. Quand les paniers sont très différents d'un client à l'autre, une carte à points ou une carte cashback est souvent plus juste.",
          "Sur le pass, le client voit ses tampons comme sur un carton, case par case. Vous choisissez le nombre de tampons nécessaires et l'image affichée : une tasse, un croissant, des ciseaux ou votre logo.",
        ],
      },
      {
        h2: 'Pourquoi passer du carton au tampon digital',
        paragraphs: [
          "Le carton tamponné a un coût caché. Les cartes perdues obligent à recommencer, les clients oublient la leur et repartent sans tampon, et certains complètent la série avec un tampon qui ressemble au vôtre. Le commerçant, lui, ne sait jamais combien de récompenses sont en circulation.",
          "Avec la carte digitale, un tampon n'existe que s'il a été ajouté depuis l'application scanner par un compte manager. Chaque ajout est enregistré avec l'employé qui l'a fait, ce qui permet de suivre l'activité de chaque point de vente et d'éviter les tampons de complaisance.",
          "Le client, de son côté, n'a plus rien à garder sur lui. La carte est dans son téléphone, à côté de sa carte d'embarquement ou de son billet de train, et il voit à tout moment combien de tampons il lui manque.",
        ],
      },
      {
        h2: 'Bien régler votre carte à tampons',
        paragraphs: [
          "Le nombre de tampons détermine l'effort demandé. Une série courte (5 ou 6) motive vite mais coûte plus cher en récompenses ; une série longue (10 ou 12) protège votre marge mais décourage les clients occasionnels. Un repère utile : un client régulier doit pouvoir atteindre la récompense en quelques semaines.",
          "Choisissez une récompense que le client désire et qui vous coûte peu : un produit de votre carte plutôt qu'une remise, comme un café, une pâtisserie ou un soin court. Écrivez la règle noir sur blanc dans les conditions de la carte, y compris ce qui compte comme un achat.",
          "Certains commerçants ajoutent un premier tampon dès l'inscription, au moment du premier scan, pour que la série paraisse déjà entamée. La carte reste modifiable après le lancement : si une règle ne fonctionne pas, vous l'ajustez sans réémettre les cartes.",
        ],
        bullets: [
          "Nombre de tampons : entre 6 et 12 selon la fréquence de visite",
          "Récompense : un produit de votre carte plutôt qu'une remise",
          "Conditions : ce qui compte comme achat, montant minimum éventuel, validité",
          "Image de tampon : votre logo ou un pictogramme lié à votre métier",
        ],
      },
      {
        h2: 'Les notifications qui font revenir',
        paragraphs: [
          "Une fois la carte installée, chaque tampon déclenche une notification PUSH automatique qui indique au client où il en est. Quand il ne lui reste qu'un ou deux tampons, il a une raison concrète de revenir chez vous plutôt que chez le voisin.",
          "Le rappel automatique part 28 jours après le dernier achat, et la notification géolocalisée s'affiche quand le porteur de carte passe à moins de 100 mètres de votre commerce. Pour un snack près d'une gare ou d'une faculté, c'est un rappel au bon moment, sans frais de SMS.",
          "Vous pouvez aussi envoyer un message manuel à tous vos clients ou à un segment, par exemple pour annoncer un tampon double pendant les heures creuses de l'après-midi ou les soirées de Ramadan.",
        ],
      },
      {
        h2: 'Pour quels commerces au Maroc ?',
        paragraphs: [
          "Les cafés, salons de thé et snacks sont les utilisateurs naturels de la carte à tampons, de Tanger à Agadir. Les boulangeries et pâtisseries l'utilisent pour le pain du matin ou les viennoiseries, les barbiers pour les coupes, les pressings pour les chemises, les stations de lavage pour les voitures.",
          "Elle fonctionne aussi dans les services payés à la visite, comme une salle de sport sans abonnement ou un centre de bien-être, tant que chaque visite a une valeur proche. Pour vendre des séances à l'avance, préférez la carte d'abonnement ou le multipass.",
        ],
      },
    ],
    steps: [
      { t: 'Créez une promotion à tampons', d: "Dans votre tableau de bord, choisissez le type Tampons, fixez le nombre de tampons et la récompense, puis rédigez les conditions." },
      { t: 'Personnalisez la carte', d: "Partez d'un des 111 modèles, ajoutez votre logo, vos couleurs et l'image de tampon, puis votre adresse, votre téléphone et vos réseaux sociaux." },
      { t: 'Affichez le QR code en caisse', d: "Téléchargez le PDF A4 généré automatiquement et placez-le près de la caisse. Partagez aussi le lien d'installation sur vos réseaux." },
      { t: 'Tamponnez avec le scanner', d: "Ouvrez l'application scanner PWA, scannez la carte du client et ajoutez un tampon. Quand la série est complète, remettez la récompense depuis le même écran." },
    ],
    example: {
      title: 'Exemple : un snack près de la gare de Tanger',
      text: "Un snack qui sert surtout des sandwichs et des jus aux voyageurs et aux employés du quartier lance une carte « 8 sandwichs achetés, le 9e offert ». Le QR code est collé sur le comptoir et imprimé sur les sacs. Le soir, le gérant voit dans les statistiques combien de cartes ont été installées et combien de tampons ont été ajoutés dans la journée. Pendant les semaines plus calmes, il envoie un message aux porteurs de carte pour annoncer un tampon supplémentaire sur les commandes passées avant midi, et la notification géolocalisée rappelle l'offre aux clients qui passent devant la vitrine.",
    },
    faq: [
      { q: 'Combien de tampons mettre sur une carte de fidélité ?', a: "Il n'y a pas de chiffre idéal, mais la plupart des commerces choisissent entre 6 et 12. Estimez combien de visites un client régulier fait en un mois : la récompense doit rester atteignable sans devenir automatique. Vous pouvez ajuster le nombre après le lancement." },
      { q: 'Un client peut-il tricher avec une carte à tampons digitale ?', a: "C'est beaucoup plus difficile qu'avec un carton. Les tampons ne peuvent être ajoutés que depuis l'application scanner, par un compte manager identifié, et le contrôle des doublons empêche un même client d'installer plusieurs cartes pour la même promotion." },
      { q: 'Que se passe-t-il quand la carte est pleine ?', a: "Le client présente sa carte, le caissier la scanne et remet la récompense. Une nouvelle série commence ensuite, et le client reçoit une notification qui confirme l'opération." },
      { q: 'Peut-on reprendre les tampons des anciennes cartes papier ?', a: "Oui. Lors du premier scan, le caissier peut ajouter le nombre de tampons que le client avait déjà sur son carton. C'est une bonne façon de convaincre les habitués de passer au digital sans perdre ce qu'ils ont accumulé." },
      { q: 'La carte à tampons fonctionne-t-elle sur iPhone et Android ?', a: "Oui. Elle s'ajoute à Apple Wallet sur iPhone et à Google Wallet sur Android, et le client n'a aucune application à télécharger." },
    ],
    related: [
      '/carte-de-fidelite-digitale',
      '/carte-multipass',
      '/carte-fidelite-points',
      '/programme-fidelite/cafe-restaurant',
      '/programme-fidelite/boulangerie-patisserie',
      '/news/tpost/2mfre2m2v1-lvolution-de-la-fidlit-client-au-maroc-d',
    ],
  },

  // 3. Cashback
  {
    slug: '/carte-fidelite-cashback',
    kind: 'type',
    keyword: 'carte fidélité cashback Maroc',
    title: 'Carte fidélité cashback au Maroc | TRYB Loyalty',
    description: "Carte fidélité cashback au Maroc : rendez un pourcentage de chaque achat en dirhams, à dépenser à la visite suivante. Dans Apple et Google Wallet, sans appli.",
    h1: 'Carte fidélité cashback au Maroc : rendez une part de chaque achat',
    intro: "Une carte fidélité cashback crédite au client un pourcentage de ce qu'il dépense, en dirhams, sur une carte enregistrée dans Apple Wallet ou Google Wallet. Ce solde se dépense lors d'une prochaine visite chez vous. Au Maroc, c'est une alternative lisible aux remises accordées au cas par cas, pour les commerces dont les paniers varient.",
    pass: { shop: 'Épicerie du Coin', label: 'CASHBACK', value: '74,50 DH', color: '#0F5132' },
    sections: [
      {
        h2: 'Comment fonctionne une carte cashback',
        paragraphs: [
          "À chaque passage en caisse, le vendeur scanne la carte du client et saisit le montant de l'achat. Le cashback est calculé selon le taux que vous avez fixé, par exemple 5 %, et ajouté au solde affiché sur la carte. Pour un achat de 300 DH, le client voit 15 DH s'ajouter à sa carte quelques secondes plus tard.",
          "Lors d'une visite suivante, le client peut utiliser tout ou partie de ce solde pour payer. Le vendeur déduit la somme utilisée depuis le scanner et la carte affiche le nouveau solde. L'argent ne quitte jamais votre commerce : le cashback ne peut être dépensé que chez vous.",
          "Le client suit tout depuis son téléphone : solde disponible, dernière opération, conditions d'utilisation. Une notification PUSH lui confirme chaque crédit et chaque utilisation.",
        ],
      },
      {
        h2: 'Cashback ou remise immédiate : quelle différence pour votre marge ?',
        paragraphs: [
          "Une remise de 5 % accordée en caisse est perdue dès qu'elle est appliquée, que le client revienne ou non. Un cashback de 5 % n'est consommé que si le client revient acheter chez vous. Pour le même pourcentage affiché, il crée une raison de revenir au lieu de récompenser un achat déjà fait.",
          "Le solde joue aussi sur la visite suivante. Un client qui dispose de 40 DH sur sa carte les utilise en général en complément d'un nouvel achat, et le solde fonctionne comme un bon d'achat personnel qui grossit à chaque passage.",
          "Enfin, le dirham parle à tout le monde. Là où un solde de points oblige à faire un calcul, un solde de 74,50 DH se comprend immédiatement, ce qui rend la carte cashback simple à présenter au comptoir.",
        ],
      },
      {
        h2: 'Quel taux de cashback choisir ?',
        paragraphs: [
          "Le taux dépend de votre marge brute. Une supérette qui travaille avec des marges serrées restera plutôt entre 1 et 3 %, une boutique de vêtements ou un opticien peut monter à 5 ou 10 %. Règle de prudence : le cashback ne doit pas dépasser ce que vous seriez prêt à accorder en remise à un client régulier.",
          "Précisez dans les conditions de la carte comment le solde s'utilise : montant minimum d'achat, produits exclus comme les articles déjà en promotion ou les recharges téléphoniques, durée de validité. Une règle claire évite les discussions en caisse.",
          "Les conditions restent modifiables depuis le tableau de bord, et la carte se met à jour sur tous les téléphones sans réémission. Testez d'abord votre configuration en mode Sandbox, avant de la présenter à vos clients.",
        ],
        bullets: [
          "Supérette, épicerie : 1 à 3 %",
          "Boutique de vêtements, chaussures : 3 à 7 %",
          "Optique, parfumerie, décoration : 5 à 10 %",
          "Restaurant : 5 % pour commencer",
        ],
      },
      {
        h2: 'Carte fidélité cashback au Maroc : les commerces où elle fonctionne',
        paragraphs: [
          "Le cashback convient aux commerces où le montant du panier change d'une visite à l'autre : épiceries et supérettes de quartier, boutiques de prêt-à-porter à Casablanca ou Marrakech, magasins de chaussures, parfumeries, opticiens, restaurants avec une addition variable. Dans ces commerces, une carte à tampons récompenserait de la même façon un achat de 20 DH et un achat de 800 DH.",
          "Il convient moins aux achats à ticket unique et répétitif, comme le café du matin, où la carte à tampons reste plus simple. Il se combine en revanche avec un coupon de bienvenue pour attirer de nouveaux clients, ou avec une carte cadeau pour les périodes de fêtes.",
        ],
      },
      {
        h2: 'Animer la carte avec les notifications PUSH',
        paragraphs: [
          "Un solde de cashback qui dort est une occasion manquée. Le rappel automatique, envoyé 28 jours après le dernier achat, peut rappeler au client qu'un montant l'attend chez vous. Les notifications sont gratuites et illimitées, quelle que soit la taille de votre fichier.",
          "Grâce à la segmentation du CRM, vous pouvez aussi écrire à un groupe précis, par exemple les clients qui ne sont pas venus depuis deux mois, pour leur annoncer un nouvel arrivage ou les soldes de fin de saison.",
        ],
      },
    ],
    steps: [
      { t: 'Fixez le taux et les règles', d: "Créez une promotion de type Cashback, choisissez le pourcentage crédité et rédigez les conditions d'utilisation du solde." },
      { t: 'Habillez la carte à vos couleurs', d: "Choisissez un des 111 modèles, ajoutez votre logo et vos coordonnées, puis testez le parcours complet en mode Sandbox." },
      { t: "Équipez l'équipe du scanner", d: "Créez un compte manager par vendeur dans l'application scanner PWA. Chacun saisit le montant des achats et déduit le solde utilisé, avec son propre historique." },
      { t: 'Lancez en caisse et en ligne', d: "Affichez le PDF A4 avec le QR code près du terminal de paiement et partagez le lien d'installation sur Instagram, Facebook ou WhatsApp." },
    ],
    example: {
      title: 'Exemple : une boutique de prêt-à-porter à Casablanca',
      text: "Une boutique du Maârif qui accordait des remises au cas par cas à ses clientes régulières remplace cette pratique par une carte cashback à 5 %. Chaque achat de 600 DH crédite 30 DH sur la carte. La vendeuse explique la règle au moment du paiement et propose de scanner le QR code posé à côté du terminal. À l'arrivée de la nouvelle collection, la gérante envoie une notification aux porteuses de carte pour présenter les nouveaux modèles et rappeler que leur solde peut servir à les acheter.",
    },
    faq: [
      { q: "Le cashback est-il de l'argent réel pour le client ?", a: "C'est un solde en dirhams utilisable uniquement dans votre commerce, comme un avoir. Il ne se retire pas en espèces et ne peut pas être dépensé ailleurs. Indiquez-le dans les conditions de la carte pour éviter toute confusion." },
      { q: 'Quel pourcentage de cashback proposer au Maroc ?', a: "Entre 1 et 10 % selon vos marges. Avec des marges alimentaires, restez plutôt sous 3 % ; une boutique ou un opticien peut aller plus haut. Commencez prudemment : il est plus facile d'augmenter un taux que de le baisser." },
      { q: 'Comment le caissier enregistre-t-il un achat ?', a: "Il ouvre l'application scanner sur son téléphone, scanne le QR code de la carte et saisit le montant. Le cashback est calculé et crédité automatiquement. Avec l'API, les webhooks ou Zapier, l'opération peut aussi partir de votre logiciel de caisse." },
      { q: 'Peut-on combiner cashback et carte à tampons ?', a: "Oui, si votre forfait comprend plusieurs promotions : trois avec Grow, dix avec Business. Le client installe alors deux cartes distinctes dans son Wallet. Une seule carte bien expliquée reste toutefois plus simple à présenter au comptoir." },
    ],
    related: [
      '/carte-de-fidelite-digitale',
      '/carte-fidelite-points',
      '/carte-remise-fidelite',
      '/carte-cadeau-numerique',
      '/programme-fidelite/boutique-commerce',
      '/news/tpost/lu9zprzmo1-comment-une-carte-de-fidlit-influence-le',
    ],
  },

  // 4. Abonnement
  {
    slug: '/carte-abonnement-fidelite',
    kind: 'type',
    keyword: "carte d'abonnement",
    title: "Carte d'abonnement digitale pour commerces | TRYB Loyalty",
    description: "Vendez des packs de séances avec une carte d'abonnement digitale : 10 séances, 5 coupes, 4 lavages. Le solde restant s'affiche dans Apple et Google Wallet.",
    h1: "Carte d'abonnement digitale : vendez vos séances à l'avance",
    intro: "Une carte d'abonnement permet de vendre vos prestations par lot, 10 séances de hammam, 5 coupes ou 4 lavages, et d'afficher les séances restantes dans le téléphone du client. Le client paie une fois, puis chaque visite est déduite d'un scan, sans carnet ni registre à tenir.",
    pass: { shop: 'Hammam Nour', label: 'ABONNEMENT', value: '3 / 5', color: '#3D2C8D' },
    sections: [
      {
        h2: "Ce qu'est une carte d'abonnement",
        paragraphs: [
          "Beaucoup de commerces de services vendent déjà des forfaits : la salle de sport qui propose 12 séances, l'esthéticienne qui vend un pack de 6 épilations, la station qui propose 4 lavages à prix réduit. La difficulté est rarement la vente, c'est le suivi : un carnet au comptoir, une fiche cartonnée, des noms sur un registre qui se perdent ou se contredisent.",
          "La carte d'abonnement numérique règle ce suivi. Elle s'installe dans Apple Wallet ou Google Wallet, porte le nom de la formule achetée et affiche le nombre de séances restantes. À chaque visite, votre équipe scanne la carte et retire une séance. Le client et vous voyez la même information, au même moment.",
          "Contrairement à une carte à tampons, qui récompense après coup, la carte d'abonnement est payée d'avance. Elle sert d'abord à encaisser et à engager le client sur plusieurs visites ; la fidélité découle de cet engagement.",
        ],
      },
      {
        h2: "Pourquoi vendre des séances à l'avance",
        paragraphs: [
          "Pour le commerce, un pack vendu est un revenu encaissé avant que la prestation soit rendue. Pour un hammam ou un salon de coiffure à Rabat ou à Fès, cela signifie une trésorerie plus régulière et des journées plus prévisibles, y compris en dehors des périodes de fête.",
          "Pour le client, la formule est un engagement doux : comme il a déjà payé, il revient. Le pack se vend aussi naturellement au comptoir, puisqu'il se présente comme un prix par séance plus avantageux que la séance à l'unité.",
          "Le format numérique ajoute une transparence qui rassure. Le client n'a plus à se demander s'il lui reste deux ou trois séances, ni à vérifier avec la réception : le chiffre est sur son téléphone, mis à jour à chaque passage.",
        ],
      },
      {
        h2: 'Construire une formule qui se vend',
        paragraphs: [
          "Une bonne formule suit le rythme naturel du client. Une coupe toutes les deux ou trois semaines donne un pack de 5 coupes sur quelques mois ; un hammam hebdomadaire donne une carte de 10 séances ; un lavage auto mensuel donne une formule de 4 ou 6.",
          "Indiquez sur la carte ce que couvre chaque séance, la durée de validité de la formule et les conditions de report. Ces informations sont modifiables à tout moment et s'affichent aussitôt sur les cartes déjà installées.",
          "Le prix d'une formule comporte en général un avantage par rapport à l'unité, par exemple 10 séances au prix de 8 ou 9. L'avantage doit être visible sans brader la prestation : c'est le confort et la régularité qui font vendre le pack, plus que la remise.",
        ],
        bullets: [
          "Hammam et spa : 5 ou 10 entrées, avec ou sans gommage",
          "Barbier et coiffure : 5 coupes ou 5 brushings",
          "Salle de sport, yoga, danse : 8 à 12 séances",
          "Lavage auto, pressing : 4 à 6 passages",
          "Cours et ateliers : 10 cours de langue, de musique ou de soutien scolaire",
        ],
      },
      {
        h2: "Le suivi quotidien d'une carte d'abonnement",
        paragraphs: [
          "À l'accueil, le réceptionniste ouvre l'application scanner PWA sur un téléphone ou une tablette, scanne la carte du client et retire une séance. Il n'y a ni matériel à acheter ni logiciel à installer. Chaque employé dispose de son propre compte manager, ce qui permet de savoir qui a enregistré quoi.",
          "Le client reçoit une notification PUSH après chaque passage avec le nombre de séances restantes. Quand le pack touche à sa fin, c'est le moment de lui proposer de renouveler sa formule, au comptoir ou par un message envoyé à ce segment de clients depuis le CRM.",
        ],
      },
      {
        h2: 'Abonnement, multipass ou tampons : laquelle choisir ?',
        paragraphs: [
          "Les trois cartes se ressemblent à l'écran mais répondent à des besoins différents. La carte à tampons récompense des visites payées une à une. Le multipass est un carnet de tampons prépayés, pensé pour des achats courants comme des cafés ou des jus. La carte d'abonnement est conçue pour des prestations de service, souvent sur rendez-vous ou à la séance.",
          "Si votre client paie à chaque visite, choisissez les tampons. S'il achète d'avance une série de prestations, choisissez l'abonnement. Si vous hésitez, un forfait à plusieurs promotions vous permet de proposer les deux et de voir laquelle vos clients adoptent.",
        ],
      },
    ],
    steps: [
      { t: 'Définissez la formule', d: "Créez une promotion de type Abonnement, indiquez le nombre de séances incluses et rédigez les conditions : prestation couverte, validité, report." },
      { t: 'Créez la carte', d: "Choisissez un modèle ou concevez la carte dans le créateur : logo, couleurs, lien de réservation en ligne et numéro de téléphone cliquable." },
      { t: "Remettez la carte à l'achat du pack", d: "Quand le client paie sa formule, il scanne le QR code affiché à l'accueil et installe la carte. Vous pouvez aussi importer vos abonnés existants et leur émettre des cartes en quelques minutes." },
      { t: 'Déduisez une séance à chaque visite', d: "Scannez la carte avec l'application scanner PWA. Le solde se met à jour sur le téléphone du client et dans vos statistiques." },
    ],
    example: {
      title: 'Exemple : un hammam de quartier à Fès',
      text: "Un hammam qui vendait des carnets de 10 entrées tamponnés à la main passe à la carte d'abonnement. À l'achat du carnet, la caissière invite la cliente à scanner le QR code affiché à l'entrée, et la carte « Formule 10 hammams » apparaît dans son Wallet. À chaque visite, une entrée est retirée d'un scan. Le gérant ajoute dans la description de la carte les horaires réservés aux femmes et aux hommes, qu'il modifie pendant le Ramadan sans rien réimprimer.",
    },
    faq: [
      { q: "Quelle est la différence entre une carte d'abonnement et une carte de fidélité ?", a: "Une carte de fidélité récompense des achats déjà faits ; une carte d'abonnement suit des prestations déjà payées. Les deux s'installent de la même façon dans Apple Wallet ou Google Wallet et permettent d'envoyer des notifications PUSH gratuites aux porteurs." },
      { q: 'Le paiement de la formule passe-t-il par TRYB Loyalty ?', a: "Non, TRYB Loyalty n'encaisse pas d'argent. Votre client paie la formule à votre caisse, en espèces ou par carte bancaire, ou sur votre site internet avec votre propre passerelle de paiement. La carte d'abonnement sert ensuite à suivre les séances restantes et à les afficher sur son téléphone." },
      { q: 'Peut-on proposer plusieurs formules différentes ?', a: "Oui. Chaque formule peut faire l'objet d'une promotion distincte, dans la limite de votre forfait : une avec Start, trois avec Grow, dix avec Business. Un salon peut ainsi proposer un pack coupes et un pack soins." },
      { q: 'Comment corriger une séance déduite par erreur ?', a: "La séance peut être recréditée immédiatement depuis l'application scanner. Chaque opération est associée au compte manager qui l'a faite, ce qui permet de retrouver l'origine d'une erreur." },
      { q: "La carte d'abonnement convient-elle à une salle de sport ?", a: "Oui, pour les formules à la séance ou les cartes de 10 ou 20 entrées. L'accueil scanne la carte à l'arrivée, et le rappel automatique relance les membres qui ne sont pas venus depuis 28 jours." },
    ],
    related: [
      '/carte-de-fidelite-digitale',
      '/carte-multipass',
      '/carte-fidelite-tampons',
      '/programme-fidelite/salon-beaute-barbier',
      '/programme-fidelite/salle-de-sport',
    ],
  },

  // 5. Points (Récompenses)
  {
    slug: '/carte-fidelite-points',
    kind: 'type',
    keyword: 'carte de fidélité à points',
    title: 'Carte de fidélité à points digitale | TRYB Loyalty',
    description: "Créez une carte de fidélité à points : des points par dirham dépensé, échangeables contre des récompenses, dans Apple Wallet et Google Wallet, sans application.",
    h1: 'Carte de fidélité à points : des récompenses à chaque dirham dépensé',
    intro: "La carte de fidélité à points attribue au client des points proportionnels à ses achats, qu'il échange contre des récompenses de votre choix. Dans TRYB Loyalty, c'est la carte Récompenses : elle s'enregistre dans Apple Wallet ou Google Wallet et affiche le solde de points en temps réel.",
    pass: { shop: 'Parapharmacie Anfa', label: 'POINTS', value: '1 240 pts', color: '#7A3E00' },
    sections: [
      {
        h2: "Le fonctionnement d'une carte à points",
        paragraphs: [
          "Vous fixez un barème, par exemple 1 point pour 1 dirham dépensé, ou 1 point pour 10 DH si vos paniers sont importants. À chaque passage, le caissier scanne la carte, saisit le montant de l'achat, et les points correspondants s'ajoutent au solde visible sur le téléphone du client.",
          "Vous définissez ensuite une liste de récompenses à différents paliers : un petit cadeau à 200 points, un produit de soin à 500 points, un service complet à 1 000 points. Le client choisit quand échanger ses points, et le caissier les retire d'un scan au moment de remettre la récompense.",
          "Ce système laisse un choix au client : dépenser vite pour une petite récompense ou accumuler pour une plus belle. C'est ce qui le distingue de la carte à tampons, où la récompense est unique et fixée à l'avance.",
        ],
      },
      {
        h2: 'Points, tampons ou cashback : quand choisir les points ?',
        paragraphs: [
          "La carte à points est faite pour les commerces dont les paniers varient fortement. Dans une parapharmacie de Rabat, un client peut acheter une crème à 90 DH un jour et une routine complète à 900 DH le mois suivant. Les points récompensent les deux achats à leur juste mesure, ce que ne permet pas un tampon.",
          "Face au cashback, les points ont un avantage : la récompense n'est pas un montant en dirhams mais un produit ou un service. Vous pouvez choisir des récompenses à forte valeur perçue pour le client et à coût réel plus faible pour vous, comme un échantillon de marque, un soin court ou un accessoire.",
          "En contrepartie, les points demandent un peu plus de pédagogie. Affichez clairement sur la carte la valeur d'un point et la liste des récompenses, pour que le client sache toujours ce que représente son solde.",
        ],
      },
      {
        h2: 'Construire un catalogue de récompenses',
        paragraphs: [
          "Commencez avec trois ou quatre paliers. Le premier doit être atteignable en deux ou trois visites, pour qu'un nouveau client profite vite du programme. Le dernier doit représenter un vrai objectif pour vos meilleurs clients.",
          "Calculez le coût de chaque récompense en pourcentage des achats nécessaires pour l'obtenir. Si 1 000 points correspondent à 1 000 DH d'achats et que la récompense vous coûte 50 DH, ce palier vous revient à 5 % du chiffre d'affaires réalisé avec ce client. Ce calcul permet de comparer vos paliers entre eux.",
          "Variez la nature des récompenses : produits, services, cadeau d'anniversaire, accès en avant-première à une nouvelle gamme. Le catalogue peut évoluer à tout moment, et la description de la carte se met à jour sur tous les téléphones.",
        ],
        bullets: [
          "200 points : un échantillon ou une boisson offerte",
          "500 points : un produit de la gamme ou un soin express",
          "1 000 points : un coffret, une prestation complète ou un bon de 100 DH",
          "Points bonus : des points supplémentaires sur un produit à mettre en avant",
        ],
      },
      {
        h2: 'Les commerces où la carte de fidélité à points est naturelle',
        paragraphs: [
          "Parapharmacies, parfumeries, épiceries fines, boutiques de cosmétiques, magasins d'électroménager ou de jouets : partout où le ticket moyen varie et où le client revient plusieurs fois par an, la carte à points trouve sa place. Elle convient aussi aux restaurants qui veulent récompenser l'addition plutôt que le nombre de visites.",
          "Dans une enseigne à plusieurs points de vente, chaque emplacement peut avoir sa propre notification géolocalisée à moins de 100 mètres. Le forfait Business couvre jusqu'à 10 géolocalisations et 50 comptes managers, le forfait Franchise davantage.",
        ],
      },
      {
        h2: 'Faire vivre le programme',
        paragraphs: [
          "Chaque ajout de points déclenche une notification PUSH qui affiche le nouveau solde. Vous pouvez y ajouter des messages manuels pour annoncer une période de points doublés, ou écrire à un segment du CRM, par exemple les clients qui ne sont pas revenus depuis deux mois.",
          "Le programme de parrainage, disponible à partir du forfait Grow, permet à vos clients de partager la carte avec leurs proches et de gagner des points en retour. Votre clientèle s'élargit par le bouche-à-oreille, sans dépense publicitaire.",
        ],
      },
    ],
    steps: [
      { t: 'Choisissez le barème', d: "Créez une promotion de type Récompenses et indiquez combien de points rapporte chaque dirham dépensé." },
      { t: 'Ajoutez vos paliers de récompenses', d: "Listez les récompenses et le nombre de points nécessaires pour chacune, puis rédigez les conditions d'échange dans la description de la carte." },
      { t: 'Personnalisez et diffusez', d: "Appliquez votre logo et vos couleurs à l'un des 111 modèles, téléchargez le PDF A4 avec le QR code et partagez le lien d'installation." },
      { t: 'Créditez et échangez en caisse', d: "Avec l'application scanner PWA, saisissez le montant de chaque achat pour créditer les points, et retirez-les quand le client choisit sa récompense." },
    ],
    example: {
      title: 'Exemple : une parapharmacie à Rabat',
      text: "Une parapharmacie de quartier lance une carte à points à raison de 1 point par dirham. Les récompenses vont d'un échantillon de soin à 200 points jusqu'à un coffret à 1 500 points. Au comptoir, la conseillère propose la carte à chaque client qui règle un achat, et le QR code figure aussi sur les sachets. Au début de l'été, la responsable envoie une notification aux porteurs de carte pour annoncer des points doublés sur les protections solaires pendant deux semaines.",
    },
    faq: [
      { q: 'Combien de points donner par dirham dépensé ?', a: "Le plus simple est 1 point par dirham, facile à comprendre. Si vos paniers dépassent souvent 1 000 DH, 1 point pour 10 DH évite des soldes à cinq chiffres. Ce qui compte vraiment, c'est le rapport entre les points et la valeur des récompenses." },
      { q: 'Quelle différence entre carte à points et carte cashback ?', a: "Le cashback rend un montant en dirhams, à dépenser librement dans votre commerce. Les points s'échangent contre des récompenses précises que vous choisissez. Le cashback est plus simple à expliquer, les points vous laissent plus de liberté sur le coût réel des récompenses." },
      { q: 'Le client peut-il voir son solde de points à tout moment ?', a: "Oui. Le solde s'affiche sur la carte dans Apple Wallet ou Google Wallet et se met à jour après chaque opération. Le client reçoit aussi une notification à chaque crédit ou échange." },
      { q: 'Une carte à points convient-elle à une parapharmacie ?', a: "Oui. Les paniers d'une parapharmacie varient beaucoup, d'un gel lavant à une routine de soin complète. Les points récompensent chaque dirham dépensé et donnent une raison de revenir pour atteindre la récompense suivante, comme un échantillon ou un coffret." },
      { q: 'Peut-on relier la carte à points à la caisse ?', a: "Oui, via l'API (forfaits Business et Franchise), les webhooks ou Zapier, qui ouvre la connexion à plus de 5 000 applications. Les points s'ajoutent alors automatiquement à chaque vente enregistrée." },
    ],
    related: [
      '/carte-de-fidelite-digitale',
      '/carte-fidelite-cashback',
      '/carte-remise-fidelite',
      '/programme-fidelite/parapharmacie',
      '/programme-fidelite/boutique-commerce',
    ],
  },

  // 6. Remise
  {
    slug: '/carte-remise-fidelite',
    kind: 'type',
    keyword: 'carte de remise',
    title: 'Carte de remise fidélité à paliers | TRYB Loyalty',
    description: "La carte de remise digitale accorde un pourcentage de réduction qui augmente avec les achats du client. Paliers, scan en caisse, Apple Wallet et Google Wallet.",
    h1: 'Carte de remise à paliers : récompensez vos meilleurs clients',
    intro: "La carte de remise applique une réduction en pourcentage qui progresse par niveaux à mesure que le client achète chez vous. En version digitale, le niveau atteint et le taux de remise s'affichent dans Apple Wallet ou Google Wallet, et votre équipe n'a plus à se souvenir de qui a droit à quoi.",
    pass: { shop: 'Boutique Médina', label: 'REMISE', value: '-10 %', color: '#2E4A3F' },
    sections: [
      {
        h2: 'Le principe de la carte de remise',
        paragraphs: [
          "La remise aux habitués est une pratique ancienne du commerce marocain : le client fidèle obtient « son prix », souvent sur la seule mémoire du vendeur. La carte de remise formalise cette pratique. Elle attribue un pourcentage de réduction défini, appliqué à chaque achat, et ce pourcentage augmente quand le client franchit des paliers de dépenses.",
          "Par exemple : 5 % de remise dès l'inscription, 7 % au-delà de 3 000 DH d'achats cumulés, 10 % au-delà de 8 000 DH. Le client voit sur sa carte son niveau actuel. À chaque passage, le vendeur scanne la carte, enregistre le montant et applique la remise correspondante.",
          "La différence avec le cashback tient au moment de l'avantage. La remise s'applique tout de suite, sur l'achat en cours ; le cashback est mis de côté pour une prochaine visite. La remise est plus directe, le cashback incite davantage à revenir.",
        ],
      },
      {
        h2: "Pourquoi des paliers plutôt qu'une remise fixe",
        paragraphs: [
          "Une remise fixe accordée à tous les porteurs de carte finit par être perçue comme le prix normal. Elle ne fait plus la différence entre le client qui passe une fois par an et celui qui fait tous ses achats chez vous.",
          "Les paliers récompensent la régularité de façon visible. Le client sait ce qu'il doit dépenser pour passer au niveau suivant, et vous réservez les meilleurs taux à ceux qui font réellement votre chiffre d'affaires. La remise devient un statut, pas un rabais.",
          "Pour le vendeur, c'est aussi la fin des négociations au comptoir. Le niveau du client est affiché sur sa carte : il n'a plus à décider au cas par cas ni à justifier un refus.",
        ],
      },
      {
        h2: 'Fixer les niveaux de remise',
        paragraphs: [
          "Partez de votre marge et de la répartition de votre clientèle. Le premier niveau doit être accessible à tous pour donner envie d'installer la carte. Le dernier doit être réservé à un petit groupe de très bons clients. Deux ou trois niveaux suffisent dans la plupart des commerces.",
          "Pensez à ce que la remise exclut : articles déjà soldés, produits à prix réglementé, cartes de recharge. Écrivez ces exclusions dans les conditions de la carte pour que le client les connaisse avant de passer en caisse.",
        ],
        bullets: [
          "Niveau 1 : 3 à 5 % dès l'inscription",
          "Niveau 2 : 5 à 8 % après un premier seuil de dépenses",
          "Niveau 3 : 8 à 12 % pour vos meilleurs clients",
          "Exclusions : soldes, produits à prix réglementé, services sous-traités",
        ],
      },
      {
        h2: 'Les commerces qui ont intérêt à une carte de remise',
        paragraphs: [
          "La carte de remise convient aux commerces où les clients achètent souvent, pour des montants significatifs, et où l'habitude de la remise existe déjà : quincailleries, magasins de matériaux, pièces auto, papeteries, boutiques de tissus, vêtements pour enfants, opticiens. Elle sert aussi aux commerces qui vendent à des professionnels, comme les plombiers, électriciens ou couturières qui achètent chaque semaine.",
          "Dans un souk ou une rue commerçante où la concurrence se joue à quelques mètres, la carte de remise donne au client une raison de revenir chez vous plutôt que de comparer à chaque achat. La notification géolocalisée lui rappelle votre boutique quand il passe à moins de 100 mètres.",
        ],
      },
      {
        h2: 'Garder le contact avec vos clients remisés',
        paragraphs: [
          "Chaque porteur de carte de remise est enregistré dans le CRM intégré, avec ses coordonnées et son historique. Vous pouvez lui envoyer gratuitement des notifications PUSH : arrivage d'une nouvelle gamme, horaires d'été, fermeture exceptionnelle pendant l'Aïd.",
          "Le message de contrôle qualité, envoyé automatiquement une heure après chaque achat, invite le client à donner son avis sur le service. Pour un commerce qui vit de ses habitués, c'est un moyen simple de repérer un problème avant de perdre un client.",
        ],
      },
    ],
    steps: [
      { t: 'Créez une promotion de type Remise', d: "Définissez les niveaux, les seuils de dépenses et le pourcentage de remise de chacun, puis rédigez les exclusions." },
      { t: 'Préparez la carte et le formulaire', d: "Choisissez un modèle, ajoutez votre logo, vos couleurs et vos coordonnées, et configurez le formulaire d'émission : nom, téléphone, et un champ personnalisé comme le métier pour vos clients professionnels." },
      { t: 'Diffusez-la à vos habitués', d: "Affichez le QR code en caisse, importez votre fichier de clients existants pour leur émettre une carte, et partagez le lien sur WhatsApp." },
      { t: 'Enregistrez chaque achat', d: "À chaque passage, le vendeur scanne la carte avec l'application scanner PWA et saisit le montant, ce qui fait progresser le client vers le niveau suivant." },
    ],
    example: {
      title: 'Exemple : une quincaillerie à Marrakech',
      text: "Une quincaillerie de quartier accorde depuis longtemps des remises à ses clients artisans, sans règle écrite. Le gérant crée une carte de remise à trois niveaux : 3 % pour tous, 6 % au-delà de 5 000 DH d'achats cumulés, 10 % au-delà de 15 000 DH. Il importe la liste de ses clients réguliers pour leur émettre une carte et ajoute un champ « métier » au formulaire. Les vendeurs n'ont plus à négocier : le niveau du client s'affiche sur son téléphone au moment de payer, et le gérant prévient tous les porteurs de carte par notification quand un nouvel arrivage d'outillage est en rayon.",
    },
    faq: [
      { q: "Qu'est-ce qu'une carte de remise ?", a: "C'est une carte de fidélité qui donne droit à un pourcentage de réduction sur chaque achat. Dans sa version à paliers, le pourcentage augmente avec le montant cumulé des achats du client." },
      { q: 'Quelle différence entre carte de remise et carte cashback ?', a: "La remise réduit immédiatement le prix de l'achat en cours. Le cashback crédite un montant sur la carte, à utiliser lors d'une visite suivante. La remise est plus simple à percevoir, le cashback crée une raison concrète de revenir." },
      { q: 'Combien de niveaux de remise prévoir ?', a: "Deux ou trois niveaux suffisent dans la plupart des commerces. Au-delà, les seuils deviennent difficiles à retenir et la carte perd en lisibilité. Vous pourrez toujours ajouter un niveau plus tard." },
      { q: 'Peut-on réserver la carte de remise aux clients professionnels ?', a: "Oui. Plutôt que d'afficher le QR code en public, émettez les cartes vous-même à partir d'une liste importée, et adaptez le formulaire pour demander le nom de l'entreprise ou le métier. La vérification du téléphone, à partir du forfait Grow, ajoute un contrôle supplémentaire." },
    ],
    related: [
      '/carte-de-fidelite-digitale',
      '/carte-fidelite-cashback',
      '/carte-fidelite-points',
      '/programme-fidelite/boutique-commerce',
      '/news/tpost/tmmk1vkvp1-carte-de-fidlit-quelle-stratgie-adopter',
    ],
  },

  // 7. Multipass
  {
    slug: '/carte-multipass',
    kind: 'type',
    keyword: 'carte multipass',
    title: 'Carte multipass prépayée digitale | TRYB Loyalty',
    description: "La carte multipass vend des tampons prépayés : le client achète un pack de 10 cafés ou lavages et le consomme visite après visite, dans Apple ou Google Wallet.",
    h1: 'Carte multipass : des tampons prépayés dans le téléphone du client',
    intro: "La carte multipass vend un pack de consommations à l'avance, 10 cafés, 10 jus ou 10 lavages, et retire un tampon à chaque visite. Le client paie une fois et n'a plus à sortir sa monnaie ; vous encaissez d'avance et le voyez revenir jusqu'à la fin du pack.",
    pass: { shop: 'Lavage Agdal', label: 'MULTIPASS', value: '6 / 10', stamps: 6, color: '#0B4F6C' },
    sections: [
      {
        h2: 'Comment fonctionne une carte multipass',
        paragraphs: [
          "Le client achète un pack au comptoir et le paie comme d'habitude. La carte multipass est alors installée dans son Apple Wallet ou son Google Wallet avec le nombre de tampons correspondant, par exemple 10 sur 10. À chaque passage, le caissier scanne la carte et retire un tampon. Quand la carte est vide, le client peut racheter un pack.",
          "C'est l'inverse de la carte à tampons classique. Avec une carte à tampons, le client accumule des tampons et reçoit un produit gratuit à la fin. Avec un multipass, les tampons sont déjà payés et se consomment un par un. Le bonus éventuel se trouve dans le prix du pack, par exemple 10 cafés au prix de 9.",
          "Le mot vient des transports, où un pass donne droit à un certain nombre de trajets. Le principe est le même : un titre prépayé, décompté à l'usage, que le client garde sur son téléphone.",
        ],
      },
      {
        h2: 'Les avantages pour votre trésorerie et votre clientèle',
        paragraphs: [
          "Un pack vendu, c'est de la trésorerie disponible tout de suite. Pour un petit commerce, encaisser 10 consommations d'avance aide à traverser les mois creux et à financer un achat de stock ou une machine.",
          "Le multipass crée aussi une habitude. Le client qui a 7 cafés prépayés dans son téléphone ne se demande pas où prendre le prochain : il revient chez vous, parfois accompagné d'un collègue qui paie, lui, à l'unité.",
          "Enfin, le passage en caisse devient plus rapide : pas de monnaie à rendre, pas de terminal de paiement, un simple scan. Aux heures de pointe, devant un comptoir de café ou de jus, ce gain de temps compte.",
        ],
      },
      {
        h2: 'Quels packs proposer ?',
        paragraphs: [
          "Un multipass fonctionne pour un produit ou un service acheté souvent, à prix fixe, dont le client sait qu'il aura besoin : le café du matin, le jus pressé, le petit-déjeuner, le lavage auto, le repassage de chemises, le déjeuner d'une cantine de bureau.",
          "Choisissez une taille de pack cohérente avec la fréquence de visite. Un client qui vient chaque jour ouvrable épuisera un pack de 10 en deux semaines, un client hebdomadaire en plus de deux mois. Indiquez la durée de validité du pack dans les conditions de la carte, pour ne pas porter indéfiniment des consommations dues.",
        ],
        bullets: [
          "Café, salon de thé : 10 cafés ou 10 thés à la menthe",
          "Bar à jus, snack : 10 jus ou 10 formules petit-déjeuner",
          "Station de lavage : 5 ou 10 lavages extérieurs",
          "Pressing : 10 chemises repassées",
          "Cantine de bureau : 20 déjeuners",
        ],
      },
      {
        h2: "Carte multipass ou carte d'abonnement ?",
        paragraphs: [
          "Les deux cartes sont prépayées. La carte d'abonnement est pensée pour des prestations de service à la séance, comme une coupe, un massage ou un cours, souvent planifiées à l'avance. Le multipass est pensé pour des achats courants et rapides, sans rendez-vous, au comptoir.",
          "En pratique, choisissez le multipass quand votre produit se consomme en quelques minutes et que la vitesse de passage compte, et l'abonnement quand la prestation dure et que le suivi des séances est au centre de la relation.",
        ],
      },
      {
        h2: 'Le suivi en caisse et les notifications',
        paragraphs: [
          "Le caissier utilise l'application scanner PWA, installée gratuitement sur un téléphone ou une tablette. Chaque tampon retiré est enregistré avec le compte manager concerné, ce qui permet de rapprocher les packs vendus des consommations servies.",
          "Après chaque passage, le client reçoit une notification avec le nombre de tampons restants. Quand il n'en reste plus beaucoup, un message manuel ou une automatisation PUSH peut lui proposer de recharger son pack. L'automatisation PUSH est incluse à partir du forfait Business.",
        ],
      },
    ],
    steps: [
      { t: 'Créez une promotion Multipass', d: "Indiquez le nombre de tampons du pack et le produit ou service concerné, puis précisez dans les conditions le prix du pack et sa validité." },
      { t: 'Concevez la carte', d: "Choisissez un modèle parmi les 111, ajoutez votre logo, vos couleurs et une image de tampon qui représente le produit." },
      { t: 'Vendez le pack au comptoir', d: "Encaissez le pack, invitez le client à scanner le QR code du PDF A4 affiché près de la caisse, puis chargez ses tampons depuis le scanner." },
      { t: 'Retirez un tampon à chaque visite', d: "Scannez la carte à chaque consommation. Le solde se met à jour instantanément sur le téléphone du client." },
    ],
    example: {
      title: 'Exemple : un bar à jus à Casablanca',
      text: "Un bar à jus installé près d'un quartier de bureaux propose un pack de 10 jus pressés au prix de 9. Les employés du quartier l'achètent le lundi, installent la carte en scannant le QR code et passent ensuite chaque matin. Le serveur retire un tampon d'un scan, sans ouvrir la caisse. Quand la file s'allonge vers 8 heures, les porteurs de carte sont servis sans attendre la monnaie. En fin de semaine, la gérante compare dans le tableau de bord les packs vendus et les jus servis.",
    },
    faq: [
      { q: "Qu'est-ce qu'une carte multipass ?", a: "C'est une carte prépayée qui contient un nombre de tampons correspondant à un pack acheté, par exemple 10 cafés. Un tampon est retiré à chaque consommation, jusqu'à ce que la carte soit vide." },
      { q: 'Le client paie-t-il le pack via la carte ?', a: "Non. Le client paie le pack à votre caisse, en espèces ou par carte bancaire, ou sur votre site internet avec votre propre passerelle de paiement. La carte multipass sert ensuite à décompter les consommations et à afficher le solde restant." },
      { q: 'Peut-on recharger un multipass ?', a: "Oui. Quand le client rachète un pack, le caissier ajoute de nouveaux tampons sur la même carte depuis l'application scanner. Le client n'a rien à réinstaller." },
      { q: 'Que faire si un tampon est retiré par erreur ?', a: "Le tampon peut être recrédité immédiatement depuis le scanner. Chaque opération étant associée à un compte manager, vous retrouvez facilement l'origine d'une erreur." },
    ],
    related: [
      '/carte-de-fidelite-digitale',
      '/carte-abonnement-fidelite',
      '/carte-fidelite-tampons',
      '/programme-fidelite/cafe-restaurant',
    ],
  },

  // 8. Coupon
  {
    slug: '/coupon-numerique',
    kind: 'type',
    keyword: 'coupon numérique',
    title: 'Coupon numérique pour attirer des clients | TRYB Loyalty',
    description: "Créez un coupon numérique dans Apple Wallet et Google Wallet pour attirer de nouveaux clients : offre de bienvenue, usage unique en caisse, contact dans le CRM.",
    h1: 'Coupon numérique : attirez de nouveaux clients dans votre commerce',
    intro: "Un coupon numérique est une offre de bienvenue que le client enregistre dans Apple Wallet ou Google Wallet et présente en caisse. Il sert à déclencher une première visite, puis à garder le contact avec ce nouveau client, ce qu'un flyer imprimé ne permet pas.",
    pass: { shop: 'Institut Yasmine', label: 'COUPON', value: '-30 %', color: '#8B1E3F' },
    sections: [
      {
        h2: 'À quoi sert un coupon numérique',
        paragraphs: [
          "Les autres cartes de TRYB Loyalty récompensent des clients qui vous connaissent déjà. Le coupon s'adresse à ceux qui ne sont jamais venus. Il leur donne une raison concrète de pousser la porte : une réduction sur le premier soin, un dessert offert avec le premier repas, une séance d'essai à prix réduit.",
          "Le coupon s'installe comme une carte de fidélité, en scannant un QR code ou en ouvrant un lien. Il affiche l'offre, ses conditions et un QR code. En caisse, votre équipe le scanne et le valide : le coupon ne sert qu'une fois.",
          "La relation ne s'arrête pas là. Le client a laissé ses coordonnées dans le formulaire d'émission, et elles rejoignent votre CRM. Vous savez qui est venu grâce à votre offre, et vous pouvez lui proposer ensuite votre carte de fidélité.",
        ],
      },
      {
        h2: 'Coupon numérique ou flyer papier ?',
        paragraphs: [
          "Un flyer distribué dans la rue ou glissé sous les portes coûte de l'impression et ne dit rien de son efficacité. Vous ne savez ni combien de personnes l'ont gardé, ni qui est venu, ni comment les recontacter.",
          "Le coupon numérique se diffuse gratuitement sur Instagram, Facebook, WhatsApp ou par un widget sur votre site, et hors ligne grâce à un QR code imprimé. Chaque coupon installé apparaît dans vos statistiques, chaque coupon utilisé aussi : vous voyez ce que votre offre a produit.",
          "Il se transmet aussi facilement qu'un message. Un client satisfait peut envoyer le lien à un proche, et le contrôle des doublons garantit qu'une même personne ne cumule pas plusieurs coupons pour la même offre.",
        ],
      },
      {
        h2: 'Concevoir une offre de bienvenue qui fonctionne',
        paragraphs: [
          "L'offre doit être assez forte pour déclencher un déplacement, mais limitée à une première visite pour rester rentable. Une réduction importante sur un premier service se pratique beaucoup dans les instituts et les salons, car une cliente satisfaite reviendra payer le prix normal. En restauration, un produit offert coûte souvent moins cher qu'un pourcentage sur l'addition.",
          "Rédigez des conditions précises : réservé aux nouveaux clients, valable sur tel service, durée de validité, non cumulable avec d'autres offres. Elles s'affichent sur le coupon et restent modifiables si vous ajustez l'offre.",
        ],
        bullets: [
          "Institut, spa, salon : une réduction sur le premier soin",
          "Restaurant, snack : une boisson ou un dessert offert",
          "Salle de sport : une séance d'essai ou une semaine à prix réduit",
          "Boutique : un pourcentage sur le premier achat au-delà d'un montant minimum",
        ],
      },
      {
        h2: 'Éviter les abus',
        paragraphs: [
          "Un coupon que l'on peut obtenir plusieurs fois perd tout son intérêt. Au moment de l'émission, TRYB Loyalty vérifie automatiquement que le client n'a pas déjà une carte pour la même promotion. La vérification du numéro de téléphone, disponible à partir du forfait Grow, ajoute une protection supplémentaire.",
          "En caisse, le coupon est validé depuis l'application scanner par un compte manager. Il ne peut pas être présenté une seconde fois, et chaque utilisation apparaît dans vos statistiques.",
        ],
      },
      {
        h2: 'Du coupon à la carte de fidélité',
        paragraphs: [
          "Le coupon n'est que la première étape. Le jour de la première visite, proposez au client d'installer aussi votre carte à tampons ou à points : il vient de découvrir votre commerce, c'est le meilleur moment pour l'inviter à revenir.",
          "Le message de contrôle qualité, envoyé automatiquement une heure après la transaction, recueille l'avis de ce nouveau client sur sa première expérience. Ceux qui ont ensuite installé votre carte de fidélité reçoivent vos notifications marketing, envoyées à toute la base ou à un segment.",
        ],
      },
    ],
    steps: [
      { t: 'Créez une promotion Coupon', d: "Définissez l'offre de bienvenue, sa valeur et ses conditions d'utilisation : nouveaux clients, services concernés, validité." },
      { t: 'Configurez le formulaire', d: "Choisissez les champs demandés à l'installation, par exemple prénom et téléphone, pour retrouver chaque nouveau client dans votre CRM." },
      { t: 'Diffusez le lien', d: "Partagez le lien d'installation dans vos stories, sur WhatsApp ou via le widget de votre site, et imprimez le QR code pour votre vitrine." },
      { t: 'Validez en caisse', d: "Scannez le coupon avec l'application scanner PWA au moment du paiement. Une fois validé, il ne peut plus servir." },
    ],
    example: {
      title: 'Exemple : un institut de beauté qui ouvre à Agadir',
      text: "Un institut qui vient d'ouvrir dans un nouveau quartier crée un coupon de bienvenue donnant droit à une réduction sur le premier soin du visage. Le lien est partagé dans les stories Instagram de l'institut et dans les groupes WhatsApp du quartier, et le QR code est affiché sur la vitrine. Lors de la première visite, l'esthéticienne valide le coupon depuis le scanner et propose à la cliente d'installer la carte à tampons de l'institut pour ses prochains soins. La gérante suit chaque semaine, dans les statistiques, le nombre de coupons installés et utilisés.",
    },
    faq: [
      { q: "Qu'est-ce qu'un coupon numérique ?", a: "C'est un bon de réduction dématérialisé que le client enregistre sur son téléphone, dans Apple Wallet ou Google Wallet. Il le présente en caisse, le commerçant le scanne, et l'offre est appliquée une seule fois." },
      { q: 'Comment diffuser un coupon numérique ?', a: "Par un lien partagé sur les réseaux sociaux ou par messagerie, par SMS en option payante, par un widget sur votre site, et hors ligne par un QR code imprimé sur une affiche, une vitrine ou un flyer." },
      { q: "Peut-on empêcher un client d'utiliser plusieurs fois le coupon ?", a: "Oui. Le coupon n'est utilisable qu'une fois, et le contrôle des doublons empêche une même personne d'installer plusieurs coupons pour la même promotion. La vérification du téléphone, à partir du forfait Grow, renforce ce contrôle." },
      { q: 'Quelle réduction proposer sur un coupon de bienvenue ?', a: "Elle dépend de ce que vous rapporte un client fidèle. Un salon dont les clientes reviennent plusieurs fois par an peut se permettre une offre forte sur la première visite ; un commerce à petit panier préférera un produit offert. Dans tous les cas, limitez l'offre à une première visite." },
    ],
    related: [
      '/carte-de-fidelite-digitale',
      '/carte-fidelite-tampons',
      '/carte-fidelite-points',
      '/programme-fidelite/salon-beaute-barbier',
      '/programme-fidelite/salle-de-sport',
    ],
  },

  // 9. Carte cadeau
  {
    slug: '/carte-cadeau-numerique',
    kind: 'type',
    keyword: 'carte cadeau numérique Maroc',
    title: 'Carte cadeau numérique au Maroc | TRYB Loyalty',
    description: "Vendez des cartes cadeaux numériques au Maroc : un montant en dirhams dans Apple Wallet ou Google Wallet, déduit à chaque achat. Pour l'Aïd et toutes les fêtes.",
    h1: 'Carte cadeau numérique au Maroc : vendez des chèques-cadeaux sans papier',
    intro: "Une carte cadeau numérique est un chèque-cadeau en dirhams que le bénéficiaire garde dans Apple Wallet ou Google Wallet et dépense dans votre commerce. Au Maroc, où l'on offre beaucoup pour l'Aïd, les mariages ou les anniversaires, c'est une source de ventes simple à mettre en place, sans bons à imprimer.",
    pass: { shop: 'Spa Menara', label: 'CHÈQUE-CADEAU', value: '500 DH', color: '#4A1D6B' },
    sections: [
      {
        h2: 'Comment fonctionne la carte cadeau numérique',
        paragraphs: [
          "Le client choisit un montant, par exemple 300, 500 ou 1 000 DH, et le paie à votre caisse ou sur votre site internet. Le bénéficiaire reçoit la carte cadeau par e-mail, avec un lien pour l'installer sur son téléphone. Le montant est chargé manuellement en caisse depuis l'application scanner, ou automatiquement après un paiement en ligne si votre passerelle de paiement est reliée à TRYB Loyalty par l'API (forfait Business). La carte s'affiche ensuite dans Apple Wallet ou Google Wallet avec le solde disponible.",
          "À chaque achat, le caissier scanne la carte avec l'application scanner et déduit la somme dépensée. Le solde restant s'affiche aussitôt sur le téléphone du bénéficiaire, qui peut utiliser son cadeau en plusieurs fois.",
          "La carte porte votre logo, vos couleurs, un texte de votre choix, vos coordonnées, votre adresse avec un lien d'itinéraire et vos réseaux sociaux. Pour un bénéficiaire qui ne vous connaît pas encore, c'est une première présentation de votre commerce.",
        ],
      },
      {
        h2: 'Pourquoi vendre des cartes cadeaux dans votre commerce',
        paragraphs: [
          "La carte cadeau est un chiffre d'affaires encaissé avant la prestation. Elle répond aussi à un besoin courant : beaucoup de gens veulent offrir un soin, un repas ou un vêtement sans connaître les goûts exacts de la personne. Un montant à dépenser chez vous règle la question.",
          "Elle fait venir de nouveaux clients. Le bénéficiaire d'une carte cadeau n'aurait peut-être jamais poussé votre porte, et il arrive avec un budget déjà payé. S'il apprécie l'expérience, il reviendra à ses frais, surtout si vous l'invitez à installer votre carte de fidélité lors de sa visite.",
          "Enfin, la version numérique évite les coûts et les risques du papier : pas de carnet de bons numérotés à imprimer, pas de bon photocopié, pas de bon égaré dans une enveloppe.",
        ],
      },
      {
        h2: 'Les bons moments pour vendre une carte cadeau numérique au Maroc',
        paragraphs: [
          "Les fêtes concentrent la demande : Aïd el-Fitr et Aïd al-Adha, fin d'année, fête des mères, Saint-Valentin, rentrée scolaire. Les mariages, fiançailles, naissances et anniversaires créent une demande tout au long de l'année, tout comme les cadeaux d'entreprise destinés aux salariés ou aux clients.",
          "Annoncez l'offre quelques semaines avant chaque période sur vos réseaux sociaux et par une notification PUSH aux porteurs de votre carte de fidélité, gratuite et illimitée. Vos clients fidèles sont les mieux placés pour offrir à leurs proches le commerce qu'ils apprécient.",
        ],
        bullets: [
          "Spa, hammam, institut : un soin ou un rituel à offrir",
          "Restaurant, pâtisserie : un dîner ou un gâteau d'anniversaire",
          "Boutique de mode, parfumerie : un montant libre à dépenser",
          "Librairie, magasin de jouets : un cadeau pour la rentrée ou l'Aïd",
        ],
      },
      {
        h2: 'Fixer les règles de vos cartes cadeaux',
        paragraphs: [
          "Proposez quelques montants ronds plutôt qu'un montant libre au comptoir, comme 200, 500 et 1 000 DH. Les clients choisissent plus vite, et votre équipe risque moins de se tromper.",
          "Précisez dans les conditions de la carte la durée de validité, les produits ou services concernés, la possibilité d'utiliser le solde en plusieurs fois et le fait que la carte n'est pas remboursable en espèces. Ces informations sont visibles par le bénéficiaire sur la carte elle-même.",
          "Pour les entreprises qui achètent plusieurs cartes à offrir à leurs salariés, vous pouvez importer la liste des bénéficiaires et émettre les cartes en quelques minutes.",
        ],
      },
      {
        h2: 'Suivre et protéger les cartes émises',
        paragraphs: [
          "Chaque carte cadeau est liée à une fiche client dans le CRM. Vous contrôlez l'état de chaque carte installée et le solde restant, ce qui facilite le suivi des montants vendus et consommés.",
          "Les données des bénéficiaires sont traitées dans le respect de la loi 09-08 : TRYB Loyalty est conforme CNDP sous le numéro D-GC-400/2023. Seuls les champs que vous avez choisis dans le formulaire d'émission sont collectés.",
        ],
      },
    ],
    steps: [
      { t: 'Créez une promotion Chèque-cadeau', d: "Choisissez ce type de carte, définissez les montants proposés et rédigez les conditions d'utilisation." },
      { t: 'Habillez la carte pour offrir', d: "Partez d'un modèle, ajoutez votre logo, vos couleurs et un texte d'accompagnement. Vérifiez le rendu en mode Sandbox avant de vendre la première carte." },
      { t: 'Vendez et chargez le montant', d: "Encaissez en caisse ou sur votre site. Le bénéficiaire reçoit la carte par e-mail avec un lien d'installation ; chargez le solde depuis l'application scanner, ou automatiquement via l'API avec votre passerelle de paiement (forfait Business)." },
      { t: 'Déduisez à chaque achat', d: "Au passage du bénéficiaire, scannez la carte et déduisez la somme dépensée. Le solde restant se met à jour sur son téléphone." },
    ],
    example: {
      title: "Exemple : un spa à Marrakech avant l'Aïd",
      text: "Un spa de quartier propose des cartes cadeaux numériques de 400 et 800 DH pour la période de l'Aïd. Trois semaines avant la fête, la gérante envoie une notification aux porteurs de sa carte de fidélité et publie l'offre sur Instagram. Les acheteurs paient à l'accueil ; la bénéficiaire reçoit la carte par e-mail et l'installe grâce au lien, et le montant y est chargé. Lors du soin, l'hôtesse déduit le prix de la prestation et le reste du solde s'affiche sur le téléphone de la bénéficiaire, qui l'utilisera lors d'une prochaine visite.",
    },
    faq: [
      { q: "Qu'est-ce qu'une carte cadeau numérique ?", a: "C'est un chèque-cadeau dématérialisé : un montant en dirhams enregistré sur une carte dans Apple Wallet ou Google Wallet, que le bénéficiaire dépense dans votre commerce. Le solde est déduit à chaque achat et reste visible sur son téléphone." },
      { q: 'Le bénéficiaire peut-il utiliser sa carte cadeau en plusieurs fois ?', a: "Oui. Le caissier déduit uniquement la somme dépensée, et le solde restant reste disponible pour une prochaine visite, dans la limite de la durée de validité que vous avez fixée." },
      { q: 'Le paiement de la carte cadeau se fait-il en ligne ?', a: "C'est possible. Le client paie à votre caisse, avec vos moyens de paiement habituels, ou sur votre site internet avec votre propre passerelle de paiement. Pour que le montant soit chargé automatiquement après un paiement en ligne, la passerelle se connecte à TRYB Loyalty via l'API, disponible avec le forfait Business. TRYB Loyalty envoie la carte par e-mail au bénéficiaire, affiche le solde et le déduit à chaque achat." },
      { q: 'Quelle différence entre carte cadeau et carte cashback ?', a: "La carte cadeau est achetée par un client, souvent pour quelqu'un d'autre, avec un montant fixé au départ. La carte cashback est gratuite et se remplit au fil des achats du client. Les deux affichent un solde en dirhams utilisable uniquement chez vous." },
      { q: "Les cartes cadeaux conviennent-elles aux cadeaux d'entreprise ?", a: "Oui. Une entreprise peut vous commander plusieurs cartes pour ses salariés ou ses clients. Vous importez la liste des bénéficiaires et émettez les cartes en quelques minutes, chacune avec son propre solde." },
    ],
    related: [
      '/carte-de-fidelite-digitale',
      '/carte-fidelite-cashback',
      '/coupon-numerique',
      '/programme-fidelite/salon-beaute-barbier',
      '/programme-fidelite/boutique-commerce',
    ],
  },
];
