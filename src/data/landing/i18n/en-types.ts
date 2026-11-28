import type { LandingPage } from '../types';

// English versions of the pillar page and the 8 card types (same order and keys as types-pages.ts).
export const pages: LandingPage[] = [
  // 1. Pillar
  {
    key: '/carte-de-fidelite-digitale',
    slug: '/en/digital-loyalty-card',
    kind: 'pillar',
    keyword: 'digital loyalty card',
    title: 'Digital loyalty card for shops in Morocco | TRYB Loyalty',
    description: "A digital loyalty card in Apple Wallet and Google Wallet: how it works, the 8 card types, pricing from 390 DH/month and CNDP compliance in Morocco.",
    h1: 'Digital loyalty card: the guide for businesses in Morocco',
    intro: "A digital loyalty card, also called a mobile or electronic loyalty card, replaces the paper card with a pass saved in Apple Wallet or Google Wallet. Customers add it by scanning a QR code, without downloading an app, and you manage everything from a dashboard. This guide explains how it works, the 8 types of card you can offer and what it costs in Morocco.",
    pass: { shop: 'Café Atlas', label: 'STAMPS', value: '7 / 10', stamps: 7, color: '#1F3A5F' },
    sections: [
      {
        h2: 'What is a digital loyalty card?',
        paragraphs: [
          "It's the paperless version of the card you stamp at the counter. Instead of a piece of cardboard tucked into a wallet, the customer keeps a pass in the Wallet app on their iPhone or in Google Wallet on Android. The pass shows your logo, your colors, the customer's balance (stamps, points or an amount) and a QR code your team scans at every visit.",
          "People say digital loyalty card, mobile loyalty card or electronic loyalty card: all three mean exactly the same tool. \"Digital\" is the most common word in marketing, while \"electronic\" tends to appear in more formal texts. For a shop owner in Casablanca or Fez, the word matters less than the use: a card the customer always has on them, because it lives on their phone.",
          "The difference from a loyalty app is important. An app asks the customer to find it in a store, install it, create an account and give up space on their phone. A Wallet pass is added in two taps from the browser and relies on an app that is already there. For a neighborhood café or a parapharmacy, that is often what separates a program customers join from one they ignore.",
        ],
      },
      {
        h2: 'How a card works in Apple Wallet and Google Wallet',
        paragraphs: [
          "It all starts with a QR code. You display it near the till, in the window or on a table stand, and you share the same install link on Instagram, Facebook or WhatsApp. The customer scans the code with their phone camera, fills in a short form you have set up (first name, phone number, date of birth, for example) and adds the card to their Wallet. Their details go straight into the built-in CRM.",
          "With every purchase, the cashier opens the TRYB Loyalty scanner app, a free PWA that runs in the browser of a phone or tablet, with no extra hardware. They scan the card's QR code and add a stamp, points or an amount. The card updates on the customer's phone within seconds, and a notification confirms their new balance.",
          "The pass can still be edited after it has been installed. If you change the color, the terms, your opening hours or the link to your booking page, the change shows up on every card already installed, without reissuing anything. The card can also hold your tappable phone number, your social media links and a directions link that opens the customer's maps app.",
          "PUSH notifications go through the Wallet and appear on the lock screen. They are free and unlimited: a confirmation after each transaction, a review request one hour after the visit, an automatic reminder 28 days after the last purchase, marketing messages sent to all your customers or to a segment, and a location-based notification when a customer comes within 100 meters of your store.",
        ],
      },
      {
        h2: 'Why it beats paper and plastic cards',
        paragraphs: [
          "Paper cards have three flaws every shop owner knows: they get lost, they get left at home and they get filled in with a stamp bought at a stationery shop. A customer who loses their card at eight stamps out of ten walks away frustrated, and you have no way of knowing how many cards are out there or who holds them.",
          "Plastic cards solve part of the problem, but they are expensive to print, need to be kept in stock and end up at the back of a drawer, because nobody carries ten store cards in their wallet. With a digital pass, you can issue as many cards as you like and each card is linked to a known customer you can contact again.",
          "The real change is in the relationship. A paper card never talks to your customer. A digital card lets you tell them about a new product, remind them their reward is waiting or win them back when they stop coming, without paying for SMS. Built-in statistics show how many cards are installed, how many rewards have been given out and which customers haven't come back.",
        ],
        bullets: [
          "No lost or forgotten cards: they're on the customer's phone",
          "No fake stamps: every stamp goes through the scanner and a manager account",
          "No printing: unlimited cards on every plan",
          "A direct, free line to every cardholder",
          "Duplicate control: one customer, one card per promotion",
        ],
      },
      {
        h2: 'Cards that reward how often customers visit',
        paragraphs: [
          "The stamp card is the easiest to understand: one purchase, one stamp, and a reward at the end of the series, for example the 11th coffee free after 10 purchases. It suits frequent, low-value purchases in cafés, snack bars, bakeries, dry cleaners or car washes. You choose the number of boxes and the stamp image, including your own icon.",
          "The membership card is for selling services in bundles: 10 hammam sessions, 5 haircuts at the barber, 4 car washes. The customer pays for the package, the card shows the sessions left and your team deducts one at each visit. It secures income in advance and gives the customer a clear reason to come back.",
          "The multipass works with prepaid stamps. The customer buys a pack, for example 10 fresh juices or 10 breakfasts, and uses it up visit by visit. Unlike the stamp card, the purchases are already paid for: it's a cash-flow tool as much as a loyalty tool, useful in businesses where customers come in almost every day.",
          "The points card, called the Rewards card in TRYB Loyalty, gives points based on the amount spent, for example 1 point per dirham. Points are exchanged for rewards of increasing value that you define. It works well when baskets vary a lot from one customer to the next, as in parapharmacies, delicatessens or retail stores.",
        ],
      },
      {
        h2: 'Cards that reward spending or bring in new customers',
        paragraphs: [
          "The cashback card credits a percentage of each purchase to the customer's card, for example 5%, as a balance in dirhams to spend on a later visit. The customer sees a real amount rather than an abstract number of points, which makes it easy to follow for minimarkets, clothing stores or opticians.",
          "The discount card applies a percentage discount that goes up in tiers: 5% to start, then 7% and 10% as the customer's purchases add up, for example. It rewards your best customers in a visible way and suits businesses that were already giving regulars a discount by hand, such as hardware stores or auto parts shops.",
          "The digital coupon is there to bring people in for the first time. You share a link or a QR code with a welcome offer, such as a discount on the first treatment, and the coupon can be used once at the till. The new customer's details go into your CRM, so you can then offer them a regular loyalty card.",
          "The digital gift card, or gift voucher, is sold like a voucher: the customer pays an amount, for example 500 DH, and the card shows the available balance. Each time it's used, the cashier deducts the amount spent. It drives sales for Eid, birthdays or weddings, with no paper vouchers to print.",
        ],
      },
      {
        h2: 'How much does a digital loyalty card cost, and what does the CNDP say?',
        paragraphs: [
          "At TRYB Loyalty, plans start at 390 DH per month excluding tax with the Start plan, billed annually. It includes one promotion (one card type), one geolocated location, one manager account, unlimited cards and unlimited PUSH notifications. The Grow, Business and Franchise plans add more promotions, locations and manager accounts, as well as the referral program, PUSH automation and the API.",
          "There is no cost per card and no cost per notification. The only possible variable cost is SMS, available as a paid option if you want to send your link that way. You can try any plan for 14 days without a bank card, then get a no-questions-asked refund within 60 days.",
          "A digital loyalty card collects personal data: name, phone number, sometimes date of birth. In Morocco, this processing falls under Law 09-08, overseen by the CNDP. TRYB Loyalty is CNDP compliant under number D-GC-400/2023, and GDPR compliant for your European customers. On your side, only ask in the form for the information you actually need.",
        ],
      },
    ],
    steps: [
      { t: 'Choose the card type', d: "Start from your goal: bring customers back more often (stamps, points), increase the basket (cashback, discount), sell in advance (membership, multipass, gift card) or attract new customers (coupon)." },
      { t: 'Create the design', d: "Pick one of the 111 templates or start from a blank card in the card builder. Add your logo, colors, promotion rules and contact details. Sandbox mode lets you test everything before launch." },
      { t: 'Print and share the QR code', d: "The platform generates an A4 PDF with the QR code, the rules and installation instructions. Display it at the till and share the link on your social media or by WhatsApp." },
      { t: 'Scan at every visit', d: "Install the PWA scanner app on each salesperson's phone. One scan adds stamps, points or an amount, and each manager has their own account for separate tracking." },
    ],
    example: {
      title: 'Example: a neighborhood café in Rabat moves away from paper cards',
      text: "A café in Agdal has handed out paper stamp cards for years: \"buy 10 coffees, get the 11th free\". The manager recreates the same promotion as a digital stamp card from a template, puts the A4 PDF on the counter and shares the link on the café's Instagram page. Regulars scan the QR code while they wait for their order, and the waiter adds the stamp from the scanner on his phone. For customers who arrive with a half-filled paper card, he carries over the stamps they already have at the first scan. On Monday morning, the manager sends a notification announcing the new breakfast menu, and the automatic reminder reaches customers who haven't been in for 28 days.",
    },
    faq: [
      { q: 'Do my customers need to download an app?', a: "No. The card is added to Apple Wallet on iPhone or Google Wallet on Android, two apps already on most phones. The customer scans the QR code, fills in the form and saves the card. There's no account to create and no password to remember." },
      { q: 'Do I need special hardware to scan cards?', a: "No. The scanner app is a free PWA that opens in the browser of a smartphone or tablet. You can also connect TRYB Loyalty to your POS or online store through the API, webhooks or Zapier, so stamps and points are added with every sale." },
      { q: 'How much does a digital loyalty card cost in Morocco?', a: "With TRYB Loyalty, from 390 DH per month excluding tax (Start plan, billed annually), with unlimited cards and PUSH notifications. The trial is free for 14 days without a bank card, and you can get a no-questions-asked refund within 60 days." },
      { q: 'Can I offer several card types at the same time?', a: "Yes, depending on your plan: Start includes one promotion, Grow three, Business ten and Franchise more than ten. A salon could, for example, combine a stamp card for blow-dries with a gift card for the holidays." },
      { q: "Is my customers' data protected?", a: "TRYB Loyalty complies with Law 09-08 and the CNDP (No. D-GC-400/2023), as well as the GDPR. A data processing agreement is signed between you and TRYB Loyalty when you subscribe, and duplicate control keeps your customer database clean." },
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

  // 2. Stamps
  {
    key: '/carte-fidelite-tampons',
    slug: '/en/stamp-card',
    kind: 'type',
    keyword: 'digital stamp card',
    title: 'Digital stamp card for shops in Morocco | TRYB Loyalty',
    description: "Create a digital stamp card in Apple Wallet and Google Wallet: buy 10, get the 11th free, stamps added with one scan and free PUSH reminders.",
    h1: 'Digital stamp card for your business in Morocco',
    intro: "The stamp card is the loyalty program customers know best: every purchase adds a stamp, and a full card earns a reward. As a digital stamp card, it installs in Apple Wallet or Google Wallet by scanning a QR code, and the stamp is added with a single scan at the till.",
    pass: { shop: 'Café Chellah', label: 'STAMPS', value: '5 / 10', stamps: 5, color: '#5B2333' },
    sections: [
      {
        h2: 'How a stamp card works',
        paragraphs: [
          "The idea fits in one sentence: buy a certain number of times, get a reward. \"Buy 9 coffees, get the 10th free\", \"6 sandwiches, a free drink\", \"8 blow-dries, the 9th free\". Customers understand the rule without any explanation, which makes it the ideal starting point for a first loyalty program.",
          "A stamp card rewards frequency, not spend. It's therefore suited to regular purchases whose price doesn't change much: the morning coffee and msemen, fresh juice, bread, dry cleaning, car washes. When baskets vary a lot from one customer to another, a points card or a cashback card is often fairer.",
          "On the pass, the customer sees their stamps just like on a paper card, box by box. You choose how many stamps are needed and the image shown: a cup, a croissant, scissors or your logo.",
        ],
      },
      {
        h2: 'Why switch from paper to digital stamps',
        paragraphs: [
          "Paper stamp cards have a hidden cost. Lost cards mean starting over, customers forget theirs and leave without a stamp, and some fill in the card with a stamp that looks like yours. As for the shop owner, they never know how many rewards are in circulation.",
          "With a digital card, a stamp only exists if it was added from the scanner app by a manager account. Every stamp is recorded with the employee who added it, so you can follow activity at each location and prevent stamps being handed out as favors.",
          "The customer, for their part, has nothing left to carry. The card is on their phone, next to their boarding pass or train ticket, and they can see at any time how many stamps they still need.",
        ],
      },
      {
        h2: 'Setting up your stamp card',
        paragraphs: [
          "The number of stamps sets the effort required. A short series (5 or 6) motivates quickly but costs more in rewards; a long series (10 or 12) protects your margin but puts off occasional customers. A useful benchmark: a regular customer should be able to reach the reward within a few weeks.",
          "Choose a reward customers want and that costs you little: a product from your menu rather than a discount, such as a coffee, a pastry or a short treatment. Write the rule down clearly in the card's terms, including what counts as a purchase.",
          "Some shop owners add a first stamp at sign-up, at the first scan, so the card already feels started. The card can still be edited after launch: if a rule isn't working, you adjust it without reissuing the cards.",
        ],
        bullets: [
          "Number of stamps: between 6 and 12 depending on how often customers visit",
          "Reward: a product from your range rather than a discount",
          "Terms: what counts as a purchase, any minimum spend, validity",
          "Stamp image: your logo or an icon linked to your trade",
        ],
      },
      {
        h2: 'Notifications that bring customers back',
        paragraphs: [
          "Once the card is installed, every stamp triggers an automatic PUSH notification telling the customer where they stand. When they only have one or two stamps left, they have a concrete reason to come back to you rather than the shop next door.",
          "The automatic reminder goes out 28 days after the last purchase, and the location-based notification appears when the cardholder comes within 100 meters of your business. For a snack bar near a train station or a university, that's a reminder at the right moment, with no SMS costs.",
          "You can also send a manual message to all your customers or to a segment, for example to announce double stamps during quiet afternoon hours or on Ramadan evenings.",
        ],
      },
      {
        h2: 'Which businesses in Morocco is it for?',
        paragraphs: [
          "Cafés, tea rooms and snack bars are natural users of the stamp card, from Tangier to Agadir. Bakeries and pastry shops use it for morning bread or pastries, barbers for haircuts, dry cleaners for shirts and car washes for cars.",
          "It also works for services paid per visit, such as a gym without a subscription or a wellness center, as long as each visit is worth roughly the same. To sell sessions in advance, choose the membership card or the multipass instead.",
        ],
      },
    ],
    steps: [
      { t: 'Create a stamp promotion', d: "In your dashboard, choose the Stamps type, set the number of stamps and the reward, then write the terms." },
      { t: 'Customize the card', d: "Start from one of the 111 templates, add your logo, colors and stamp image, then your address, phone number and social media links." },
      { t: 'Display the QR code at the till', d: "Download the automatically generated A4 PDF and place it near the till. Share the install link on your social media too." },
      { t: 'Stamp with the scanner', d: "Open the PWA scanner app, scan the customer's card and add a stamp. When the card is full, give out the reward from the same screen." },
    ],
    example: {
      title: 'Example: a snack bar near Tangier train station',
      text: "A snack bar that mostly serves sandwiches and juices to travelers and local workers launches a \"buy 8 sandwiches, get the 9th free\" card. The QR code is stuck on the counter and printed on the bags. In the evening, the manager checks the statistics to see how many cards were installed and how many stamps were added that day. During quieter weeks, he sends a message to cardholders announcing an extra stamp on orders placed before noon, and the location-based notification reminds customers walking past the window about the offer.",
    },
    faq: [
      { q: 'How many stamps should a loyalty card have?', a: "There's no perfect number, but most businesses choose between 6 and 12. Estimate how many visits a regular customer makes in a month: the reward should stay within reach without becoming automatic. You can adjust the number after launch." },
      { q: 'Can a customer cheat with a digital stamp card?', a: "It's much harder than with a paper card. Stamps can only be added from the scanner app, by an identified manager account, and duplicate control stops the same customer from installing several cards for the same promotion." },
      { q: 'What happens when the card is full?', a: "The customer shows their card, the cashier scans it and gives out the reward. A new series then begins, and the customer receives a notification confirming the transaction." },
      { q: 'Can I carry over stamps from old paper cards?', a: "Yes. At the first scan, the cashier can add the number of stamps the customer already had on their paper card. It's a good way to convince regulars to go digital without losing what they've collected." },
      { q: 'Does the stamp card work on iPhone and Android?', a: "Yes. It's added to Apple Wallet on iPhone and Google Wallet on Android, and the customer has no app to download." },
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
    key: '/carte-fidelite-cashback',
    slug: '/en/cashback-card',
    kind: 'type',
    keyword: 'cashback loyalty card Morocco',
    title: 'Cashback loyalty card in Morocco | TRYB Loyalty',
    description: "A cashback loyalty card in Morocco: give back a share of every purchase in dirhams, to spend on the next visit. In Apple and Google Wallet, with no app.",
    h1: 'Cashback loyalty card in Morocco: give back a share of every purchase',
    intro: "A cashback loyalty card credits the customer with a percentage of what they spend, in dirhams, on a card saved in Apple Wallet or Google Wallet. They spend this balance on a later visit to your shop. In Morocco, it's an easy-to-understand alternative to case-by-case discounts for businesses whose basket sizes vary.",
    pass: { shop: 'Épicerie du Coin', label: 'CASHBACK', value: '74.50 DH', color: '#0F5132' },
    sections: [
      {
        h2: 'How a cashback card works',
        paragraphs: [
          "At each checkout, the salesperson scans the customer's card and enters the purchase amount. The cashback is calculated at the rate you've set, for example 5%, and added to the balance shown on the card. For a 300 DH purchase, the customer sees 15 DH added to their card a few seconds later.",
          "On a later visit, the customer can use all or part of this balance to pay. The salesperson deducts the amount used from the scanner and the card shows the new balance. The money never leaves your business: the cashback can only be spent with you.",
          "The customer follows everything from their phone: available balance, latest transaction, terms of use. A PUSH notification confirms every credit and every redemption.",
        ],
      },
      {
        h2: 'Cashback or an instant discount: what difference does it make to your margin?',
        paragraphs: [
          "A 5% discount given at the till is gone as soon as it's applied, whether the customer comes back or not. A 5% cashback is only used if the customer comes back to buy from you. For the same advertised percentage, it creates a reason to return instead of rewarding a purchase that has already been made.",
          "The balance also matters on the next visit. A customer with 40 DH on their card usually spends it on top of a new purchase, and the balance works like a personal voucher that grows with every visit.",
          "Finally, everyone understands dirhams. Where a points balance makes people do the math, a balance of 74.50 DH is clear at a glance, which makes the cashback card easy to pitch at the counter.",
        ],
      },
      {
        h2: 'What cashback rate should you choose?',
        paragraphs: [
          "The rate depends on your gross margin. A minimarket working on tight margins will stay between 1% and 3%, while a clothing store or an optician can go up to 5% or 10%. A sensible rule: the cashback shouldn't be more than you'd be willing to give a regular customer as a discount.",
          "Spell out in the card's terms how the balance can be used: minimum purchase, excluded products such as items already on sale or phone top-ups, validity period. A clear rule avoids arguments at the till.",
          "The terms can be edited from the dashboard at any time, and the card updates on every phone without being reissued. Test your setup in Sandbox mode first, before presenting it to your customers.",
        ],
        bullets: [
          "Minimarket, grocery store: 1% to 3%",
          "Clothing and shoe store: 3% to 7%",
          "Optician, perfume shop, home decor: 5% to 10%",
          "Restaurant: 5% to start with",
        ],
      },
      {
        h2: 'Cashback loyalty card in Morocco: the businesses where it works',
        paragraphs: [
          "Cashback suits businesses where the basket changes from one visit to the next: neighborhood grocery stores and minimarkets, clothing boutiques in Casablanca or Marrakech, shoe stores, perfume shops, opticians and restaurants with a variable bill. In these businesses, a stamp card would reward a 20 DH purchase and an 800 DH purchase in exactly the same way.",
          "It's less suited to single, repeated purchases like the morning coffee, where the stamp card remains simpler. On the other hand, it pairs well with a welcome coupon to attract new customers, or with a gift card for the holiday season.",
        ],
      },
      {
        h2: 'Keep the card active with PUSH notifications',
        paragraphs: [
          "A cashback balance sitting unused is a missed opportunity. The automatic reminder, sent 28 days after the last purchase, can remind the customer that money is waiting for them at your shop. Notifications are free and unlimited, however large your customer list.",
          "With CRM segmentation, you can also write to a specific group, for example customers who haven't been in for two months, to tell them about new stock or end-of-season sales.",
        ],
      },
    ],
    steps: [
      { t: 'Set the rate and the rules', d: "Create a Cashback promotion, choose the percentage credited and write the terms for using the balance." },
      { t: 'Brand the card with your colors', d: "Choose one of the 111 templates, add your logo and contact details, then test the full journey in Sandbox mode." },
      { t: 'Give your team the scanner', d: "Create a manager account for each salesperson in the PWA scanner app. Each one enters purchase amounts and deducts the balance used, with their own history." },
      { t: 'Launch in store and online', d: "Display the A4 PDF with the QR code next to the card terminal and share the install link on Instagram, Facebook or WhatsApp." },
    ],
    example: {
      title: 'Example: a clothing boutique in Casablanca',
      text: "A boutique in Maârif that used to give its regular customers discounts case by case replaces this habit with a 5% cashback card. Every 600 DH purchase credits 30 DH to the card. The salesperson explains the rule at checkout and suggests scanning the QR code placed next to the card terminal. When the new collection arrives, the manager sends a notification to cardholders to show off the new styles and remind them that their balance can go towards buying them.",
    },
    faq: [
      { q: 'Is cashback real money for the customer?', a: "It's a balance in dirhams that can only be used in your business, like store credit. It can't be withdrawn as cash or spent anywhere else. State this in the card's terms to avoid any confusion." },
      { q: 'What cashback percentage should I offer in Morocco?', a: "Between 1% and 10%, depending on your margins. With food margins, stay below 3%; a boutique or an optician can go higher. Start cautiously: it's easier to raise a rate than to lower it." },
      { q: 'How does the cashier record a purchase?', a: "They open the scanner app on their phone, scan the card's QR code and enter the amount. The cashback is calculated and credited automatically. With the API, webhooks or Zapier, the transaction can also come from your POS software." },
      { q: 'Can I combine cashback with a stamp card?', a: "Yes, if your plan includes several promotions: three with Grow, ten with Business. The customer then installs two separate cards in their Wallet. That said, a single, well-explained card is easier to pitch at the counter." },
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

  // 4. Membership
  {
    key: '/carte-abonnement-fidelite',
    slug: '/en/membership-card',
    kind: 'type',
    keyword: 'digital membership card',
    title: 'Digital membership card for businesses | TRYB Loyalty',
    description: "Sell session packs with a digital membership card: 10 sessions, 5 haircuts, 4 car washes. The sessions left show in Apple Wallet and Google Wallet.",
    h1: 'Digital membership card: sell your sessions in advance',
    intro: "A digital membership card lets you sell your services in bundles, such as 10 hammam sessions, 5 haircuts or 4 car washes, and shows the sessions left on the customer's phone. The customer pays once, then each visit is deducted with a scan, with no booklet or register to keep.",
    pass: { shop: 'Hammam Nour', label: 'MEMBERSHIP', value: '3 / 5', color: '#3D2C8D' },
    sections: [
      {
        h2: 'What a membership card is',
        paragraphs: [
          "Many service businesses already sell packages: the gym that offers 12 sessions, the beautician who sells a pack of 6 waxing appointments, the car wash that offers 4 washes at a reduced price. The hard part is rarely the sale, it's the tracking: a notebook at the counter, a cardboard index card, names in a register that get lost or contradict each other.",
          "A digital membership card solves this tracking. It installs in Apple Wallet or Google Wallet, carries the name of the package bought and shows the number of sessions left. At each visit, your team scans the card and removes one session. You and the customer see the same information at the same time.",
          "Unlike a stamp card, which rewards after the fact, a membership card is paid for in advance. Its first job is to bring in revenue and commit the customer to several visits; loyalty follows from that commitment.",
        ],
      },
      {
        h2: 'Why sell sessions in advance',
        paragraphs: [
          "For the business, a pack sold is revenue collected before the service is delivered. For a hammam or a hair salon in Rabat or Fez, that means steadier cash flow and more predictable days, including outside the holiday periods.",
          "For the customer, the package is a gentle commitment: since they've already paid, they come back. A pack is also easy to sell at the counter, because it comes with a better price per session than paying one session at a time.",
          "The digital format adds a transparency that reassures. Customers no longer need to wonder whether they have two or three sessions left, or check with reception: the number is on their phone, updated at every visit.",
        ],
      },
      {
        h2: 'Building a package that sells',
        paragraphs: [
          "A good package follows the customer's natural rhythm. A haircut every two or three weeks makes a pack of 5 haircuts over a few months; a weekly hammam makes a 10-session card; a monthly car wash makes a package of 4 or 6.",
          "State on the card what each session covers, how long the package is valid and the rules for carrying sessions over. This information can be changed at any time and shows up immediately on cards already installed.",
          "A package is usually priced with an advantage over single sessions, for example 10 sessions for the price of 8 or 9. The advantage should be visible without underselling your service: it's convenience and routine that sell the pack, more than the discount.",
        ],
        bullets: [
          "Hammam and spa: 5 or 10 entries, with or without a scrub",
          "Barber and hairdresser: 5 haircuts or 5 blow-dries",
          "Gym, yoga, dance: 8 to 12 sessions",
          "Car wash, dry cleaning: 4 to 6 visits",
          "Classes and workshops: 10 language, music or tutoring lessons",
        ],
      },
      {
        h2: 'Day-to-day tracking of a membership card',
        paragraphs: [
          "At reception, the receptionist opens the PWA scanner app on a phone or tablet, scans the customer's card and removes one session. There's no hardware to buy and no software to install. Each employee has their own manager account, so you know who recorded what.",
          "The customer receives a PUSH notification after each visit with the number of sessions left. When the pack is nearly used up, it's time to offer a renewal, at the counter or with a message sent to that customer segment from the CRM.",
        ],
      },
      {
        h2: 'Membership, multipass or stamps: which should you choose?',
        paragraphs: [
          "The three cards look alike on screen but meet different needs. The stamp card rewards visits paid one at a time. The multipass is a book of prepaid stamps, designed for everyday purchases such as coffees or juices. The membership card is designed for services, often by appointment or by the session.",
          "If your customer pays at each visit, choose stamps. If they buy a series of services in advance, choose the membership card. If you're unsure, a plan with several promotions lets you offer both and see which one your customers take up.",
        ],
      },
    ],
    steps: [
      { t: 'Define the package', d: "Create a Membership promotion, enter the number of sessions included and write the terms: service covered, validity, carry-over." },
      { t: 'Create the card', d: "Choose a template or design the card in the card builder: logo, colors, online booking link and tappable phone number." },
      { t: 'Hand over the card when the pack is bought', d: "When the customer pays for their package, they scan the QR code displayed at reception and install the card. You can also import your existing members and issue them cards in a few minutes." },
      { t: 'Deduct a session at each visit', d: "Scan the card with the PWA scanner app. The balance updates on the customer's phone and in your statistics." },
    ],
    example: {
      title: 'Example: a neighborhood hammam in Fez',
      text: "A hammam that used to sell 10-entry booklets stamped by hand switches to the membership card. When a customer buys the booklet, the cashier invites her to scan the QR code displayed at the entrance, and the \"10 hammam package\" card appears in her Wallet. At each visit, one entry is removed with a scan. The manager adds the women's and men's hours to the card description, and changes them during Ramadan without reprinting anything.",
    },
    faq: [
      { q: 'What is the difference between a membership card and a loyalty card?', a: "A loyalty card rewards purchases already made; a membership card tracks services already paid for. Both install the same way in Apple Wallet or Google Wallet and let you send free PUSH notifications to cardholders." },
      { q: 'Does payment for the package go through TRYB Loyalty?', a: "No, TRYB Loyalty doesn't collect any money. Your customer pays for the package at your till, in cash or by bank card, or on your website with your own payment gateway. The membership card is then used to track the sessions left and show them on their phone." },
      { q: 'Can I offer several different packages?', a: "Yes. Each package can be a separate promotion, within the limits of your plan: one with Start, three with Grow, ten with Business. A salon can, for example, offer a haircut pack and a treatment pack." },
      { q: 'How do I fix a session deducted by mistake?', a: "The session can be credited back immediately from the scanner app. Every transaction is linked to the manager account that made it, so you can trace where a mistake came from." },
      { q: 'Is the membership card suitable for a gym?', a: "Yes, for pay-per-session plans or 10- or 20-entry cards. Reception scans the card on arrival, and the automatic reminder reaches members who haven't come in for 28 days." },
    ],
    related: [
      '/carte-de-fidelite-digitale',
      '/carte-multipass',
      '/carte-fidelite-tampons',
      '/programme-fidelite/salon-beaute-barbier',
      '/programme-fidelite/salle-de-sport',
    ],
  },

  // 5. Points (Rewards)
  {
    key: '/carte-fidelite-points',
    slug: '/en/points-card',
    kind: 'type',
    keyword: 'points loyalty card',
    title: 'Digital points loyalty card in Morocco | TRYB Loyalty',
    description: "Create a points loyalty card: points for every dirham spent, redeemable for rewards, in Apple Wallet and Google Wallet, with no app to download.",
    h1: 'Points loyalty card: rewards for every dirham spent',
    intro: "A points loyalty card gives customers points in proportion to their purchases, which they exchange for rewards you choose. In TRYB Loyalty, it's the Rewards card: it saves to Apple Wallet or Google Wallet and shows the points balance in real time.",
    pass: { shop: 'Parapharmacie Anfa', label: 'POINTS', value: '1,240 pts', color: '#7A3E00' },
    sections: [
      {
        h2: 'How a points card works',
        paragraphs: [
          "You set a scale, for example 1 point per dirham spent, or 1 point per 10 DH if your baskets are large. At each visit, the cashier scans the card and enters the purchase amount, and the matching points are added to the balance shown on the customer's phone.",
          "You then define a list of rewards at different tiers: a small gift at 200 points, a skincare product at 500 points, a full service at 1,000 points. The customer decides when to redeem their points, and the cashier removes them with a scan when handing over the reward.",
          "This system gives the customer a choice: spend quickly on a small reward or save up for a bigger one. That's what sets it apart from the stamp card, where there is a single reward set in advance.",
        ],
      },
      {
        h2: 'Points, stamps or cashback: when to choose points?',
        paragraphs: [
          "The points card is made for businesses where basket sizes vary widely. In a parapharmacy in Rabat, a customer might buy a 90 DH cream one day and a full 900 DH routine the next month. Points reward both purchases fairly, which a stamp can't do.",
          "Compared with cashback, points have one advantage: the reward isn't an amount in dirhams but a product or service. You can choose rewards with a high perceived value for the customer and a lower real cost for you, such as a brand sample, a short treatment or an accessory.",
          "On the other hand, points take a little more explaining. Show clearly on the card what a point is worth and the list of rewards, so the customer always knows what their balance means.",
        ],
      },
      {
        h2: 'Building a rewards catalog',
        paragraphs: [
          "Start with three or four tiers. The first should be reachable in two or three visits, so a new customer quickly benefits from the program. The last should be a real goal for your best customers.",
          "Work out the cost of each reward as a percentage of the purchases needed to earn it. If 1,000 points equal 1,000 DH of purchases and the reward costs you 50 DH, that tier costs you 5% of the revenue you made from that customer. This calculation lets you compare your tiers.",
          "Vary the type of rewards: products, services, a birthday gift, early access to a new range. The catalog can change at any time, and the card description updates on every phone.",
        ],
        bullets: [
          "200 points: a sample or a free drink",
          "500 points: a product from the range or an express treatment",
          "1,000 points: a gift box, a full service or a 100 DH voucher",
          "Bonus points: extra points on a product you want to promote",
        ],
      },
      {
        h2: 'Businesses where a points loyalty card comes naturally',
        paragraphs: [
          "Parapharmacies, perfume shops, delicatessens, cosmetics stores, home appliance or toy stores: wherever the average ticket varies and customers come back several times a year, the points card fits in. It also suits restaurants that want to reward the bill rather than the number of visits.",
          "In a chain with several locations, each location can have its own location-based notification within 100 meters. The Business plan covers up to 10 geolocations and 50 manager accounts, and the Franchise plan more.",
        ],
      },
      {
        h2: 'Keeping the program alive',
        paragraphs: [
          "Every time points are added, a PUSH notification shows the new balance. You can add manual messages to announce a double points period, or write to a CRM segment, for example customers who haven't been back for two months.",
          "The referral program, available from the Grow plan, lets your customers share the card with friends and family and earn points in return. Your customer base grows through word of mouth, with no advertising spend.",
        ],
      },
    ],
    steps: [
      { t: 'Choose the points scale', d: "Create a Rewards promotion and set how many points each dirham spent earns." },
      { t: 'Add your reward tiers', d: "List the rewards and the number of points needed for each, then write the redemption terms in the card description." },
      { t: 'Customize and share', d: "Apply your logo and colors to one of the 111 templates, download the A4 PDF with the QR code and share the install link." },
      { t: 'Credit and redeem at the till', d: "With the PWA scanner app, enter the amount of each purchase to credit points, and remove them when the customer chooses a reward." },
    ],
    example: {
      title: 'Example: a parapharmacy in Rabat',
      text: "A neighborhood parapharmacy launches a points card at 1 point per dirham. Rewards range from a skincare sample at 200 points up to a gift box at 1,500 points. At the counter, the advisor offers the card to every customer who pays for a purchase, and the QR code is also printed on the bags. At the start of summer, the manager sends a notification to cardholders announcing double points on sun protection for two weeks.",
    },
    faq: [
      { q: 'How many points should I give per dirham spent?', a: "The simplest is 1 point per dirham, which is easy to understand. If your baskets often go over 1,000 DH, 1 point per 10 DH avoids five-figure balances. What really matters is the ratio between points and the value of the rewards." },
      { q: 'What is the difference between a points card and a cashback card?', a: "Cashback gives back an amount in dirhams, to spend freely in your business. Points are exchanged for specific rewards you choose. Cashback is easier to explain, while points give you more control over the real cost of rewards." },
      { q: 'Can the customer see their points balance at any time?', a: "Yes. The balance shows on the card in Apple Wallet or Google Wallet and updates after every transaction. The customer also gets a notification each time points are credited or redeemed." },
      { q: 'Is a points card suitable for a parapharmacy?', a: "Yes. Parapharmacy baskets vary a lot, from a face wash to a full skincare routine. Points reward every dirham spent and give customers a reason to come back to reach the next reward, such as a sample or a gift box." },
      { q: 'Can I connect the points card to my POS?', a: "Yes, through the API (Business and Franchise plans), webhooks or Zapier, which connects to more than 5,000 apps. Points are then added automatically with every sale recorded." },
    ],
    related: [
      '/carte-de-fidelite-digitale',
      '/carte-fidelite-cashback',
      '/carte-remise-fidelite',
      '/programme-fidelite/parapharmacie',
      '/programme-fidelite/boutique-commerce',
    ],
  },

  // 6. Discount
  {
    key: '/carte-remise-fidelite',
    slug: '/en/discount-card',
    kind: 'type',
    keyword: 'discount card',
    title: 'Tiered loyalty discount card | TRYB Loyalty',
    description: "A digital discount card gives a percentage off that rises as the customer buys more. Tiers, scanning at the till, Apple Wallet and Google Wallet.",
    h1: 'Tiered discount card: reward your best customers',
    intro: "A discount card applies a percentage discount that goes up in tiers as the customer buys from you. As a digital discount card, the tier reached and the discount rate show in Apple Wallet or Google Wallet, so your team no longer has to remember who is entitled to what.",
    pass: { shop: 'Boutique Médina', label: 'DISCOUNT', value: '-10%', color: '#2E4A3F' },
    sections: [
      {
        h2: 'How a discount card works',
        paragraphs: [
          "Giving regulars a discount is an old habit in Moroccan retail: the loyal customer gets \"their price\", often based only on the salesperson's memory. The discount card puts this practice on a clear footing. It gives a set percentage off every purchase, and that percentage goes up when the customer passes spending thresholds.",
          "For example: 5% off from sign-up, 7% above 3,000 DH in total purchases, 10% above 8,000 DH. The customer sees their current tier on their card. At each visit, the salesperson scans the card, records the amount and applies the matching discount.",
          "The difference from cashback is when the benefit comes. The discount applies straight away, on the current purchase; cashback is set aside for a later visit. A discount is more direct, while cashback does more to encourage customers to come back.",
        ],
      },
      {
        h2: 'Why tiers rather than a fixed discount',
        paragraphs: [
          "A fixed discount given to every cardholder ends up being seen as the normal price. It no longer distinguishes between the customer who comes once a year and the one who does all their shopping with you.",
          "Tiers reward regular customers in a visible way. The customer knows what they need to spend to reach the next tier, and you keep the best rates for the people who really drive your revenue. The discount becomes a status, not a markdown.",
          "For the salesperson, it also means no more haggling at the counter. The customer's tier is shown on their card: there's no need to decide case by case or justify saying no.",
        ],
      },
      {
        h2: 'Setting your discount tiers',
        paragraphs: [
          "Start from your margin and the make-up of your customer base. The first tier should be open to everyone so people want to install the card. The last should be kept for a small group of very good customers. Two or three tiers are enough for most businesses.",
          "Think about what the discount excludes: items already on sale, products with regulated prices, top-up cards. Write these exclusions into the card's terms so customers know about them before they reach the till.",
        ],
        bullets: [
          "Tier 1: 3% to 5% from sign-up",
          "Tier 2: 5% to 8% after a first spending threshold",
          "Tier 3: 8% to 12% for your best customers",
          "Exclusions: sale items, regulated-price products, subcontracted services",
        ],
      },
      {
        h2: 'Businesses that benefit from a discount card',
        paragraphs: [
          "The discount card suits businesses where customers buy often, for significant amounts, and where discounts are already a habit: hardware stores, building supply shops, auto parts, stationers, fabric shops, children's clothing and opticians. It also works for businesses that sell to tradespeople, such as plumbers, electricians or seamstresses who buy every week.",
          "In a souk or a shopping street where the competition is a few meters away, the discount card gives customers a reason to come back to you rather than compare prices every time. The location-based notification reminds them of your store when they pass within 100 meters.",
        ],
      },
      {
        h2: 'Staying in touch with your discount cardholders',
        paragraphs: [
          "Every discount cardholder is saved in the built-in CRM, with their contact details and history. You can send them free PUSH notifications: a new range in stock, summer opening hours, an exceptional closure for Eid.",
          "The quality check message, sent automatically one hour after each purchase, asks the customer for feedback on the service. For a business that lives on its regulars, it's a simple way to spot a problem before losing a customer.",
        ],
      },
    ],
    steps: [
      { t: 'Create a Discount promotion', d: "Define the tiers, the spending thresholds and the discount percentage for each, then write the exclusions." },
      { t: 'Prepare the card and the form', d: "Choose a template, add your logo, colors and contact details, and set up the sign-up form: name, phone number and a custom field such as trade for your professional customers." },
      { t: 'Roll it out to your regulars', d: "Display the QR code at the till, import your existing customer list to issue them cards, and share the link on WhatsApp." },
      { t: 'Record every purchase', d: "At each visit, the salesperson scans the card with the PWA scanner app and enters the amount, moving the customer towards the next tier." },
    ],
    example: {
      title: 'Example: a hardware store in Marrakech',
      text: "A neighborhood hardware store has long given discounts to its tradesperson customers, with no written rule. The manager creates a three-tier discount card: 3% for everyone, 6% above 5,000 DH in total purchases, 10% above 15,000 DH. He imports his list of regular customers to issue them cards and adds a \"trade\" field to the form. Salespeople no longer have to negotiate: the customer's tier shows on their phone at checkout, and the manager notifies all cardholders when a new delivery of tools is on the shelves.",
    },
    faq: [
      { q: 'What is a discount card?', a: "It's a loyalty card that gives a percentage off every purchase. In its tiered version, the percentage goes up with the customer's total purchases." },
      { q: 'What is the difference between a discount card and a cashback card?', a: "A discount reduces the price of the current purchase immediately. Cashback credits an amount to the card, to use on a later visit. A discount is easier to notice, while cashback creates a concrete reason to come back." },
      { q: 'How many discount tiers should I have?', a: "Two or three tiers are enough for most businesses. Beyond that, the thresholds become hard to remember and the card is less clear. You can always add a tier later." },
      { q: 'Can I keep the discount card for professional customers only?', a: "Yes. Rather than displaying the QR code in public, issue the cards yourself from an imported list, and adapt the form to ask for the company name or trade. Phone verification, from the Grow plan, adds an extra check." },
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
    key: '/carte-multipass',
    slug: '/en/multipass-card',
    kind: 'type',
    keyword: 'multipass card',
    title: 'Prepaid digital multipass card | TRYB Loyalty',
    description: "A multipass card sells prepaid stamps: customers buy a pack of 10 coffees or car washes and use it up visit by visit, in Apple Wallet or Google Wallet.",
    h1: "Multipass card: prepaid stamps on your customer's phone",
    intro: "A multipass card sells a pack of purchases in advance, such as 10 coffees, 10 juices or 10 car washes, and removes a stamp at each visit. The customer pays once and no longer needs to get out their change; you get paid upfront and see them come back until the pack runs out.",
    pass: { shop: 'Lavage Agdal', label: 'MULTIPASS', value: '6 / 10', stamps: 6, color: '#0B4F6C' },
    sections: [
      {
        h2: 'How a multipass card works',
        paragraphs: [
          "The customer buys a pack at the counter and pays as usual. The multipass card is then installed in their Apple Wallet or Google Wallet with the matching number of stamps, for example 10 out of 10. At each visit, the cashier scans the card and removes a stamp. When the card is empty, the customer can buy another pack.",
          "It's the opposite of the classic stamp card. With a stamp card, the customer collects stamps and gets a free product at the end. With a multipass, the stamps are already paid for and are used up one by one. Any bonus is built into the price of the pack, for example 10 coffees for the price of 9.",
          "The word comes from public transport, where a pass gives you a set number of trips. The idea is the same: a prepaid ticket, counted down as it's used, that the customer keeps on their phone.",
        ],
      },
      {
        h2: 'The benefits for your cash flow and your customers',
        paragraphs: [
          "A pack sold means cash available right away. For a small business, getting paid for 10 purchases in advance helps get through quiet months and pay for new stock or a machine.",
          "The multipass also builds a habit. A customer with 7 prepaid coffees on their phone doesn't wonder where to get the next one: they come back to you, sometimes with a colleague who pays one at a time.",
          "Finally, checkout gets faster: no change to give, no card terminal, just a scan. At rush hour, at a coffee or juice counter, that time saving counts.",
        ],
      },
      {
        h2: 'Which packs should you offer?',
        paragraphs: [
          "A multipass works for a product or service that customers buy often, at a fixed price, and know they'll need: the morning coffee, fresh juice, breakfast, a car wash, shirt ironing, lunch at an office canteen.",
          "Choose a pack size that matches how often customers visit. A customer who comes every working day will use up a pack of 10 in two weeks, a weekly customer in over two months. State the pack's validity period in the card's terms, so you don't carry purchases owed indefinitely.",
        ],
        bullets: [
          "Café, tea room: 10 coffees or 10 mint teas",
          "Juice bar, snack bar: 10 juices or 10 breakfast deals",
          "Car wash: 5 or 10 exterior washes",
          "Dry cleaner: 10 ironed shirts",
          "Office canteen: 20 lunches",
        ],
      },
      {
        h2: 'Multipass card or membership card?',
        paragraphs: [
          "Both cards are prepaid. The membership card is designed for services by the session, such as a haircut, a massage or a class, often booked in advance. The multipass is designed for quick, everyday purchases at the counter, with no appointment.",
          "In practice, choose the multipass when your product is consumed in a few minutes and speed at the counter matters, and the membership card when the service takes time and tracking sessions is at the heart of the relationship.",
        ],
      },
      {
        h2: 'Tracking at the till and notifications',
        paragraphs: [
          "The cashier uses the PWA scanner app, installed for free on a phone or tablet. Each stamp removed is recorded with the manager account involved, so you can match packs sold against purchases served.",
          "After each visit, the customer receives a notification with the number of stamps left. When there are only a few left, a manual message or PUSH automation can invite them to top up their pack. PUSH automation is included from the Business plan.",
        ],
      },
    ],
    steps: [
      { t: 'Create a Multipass promotion', d: "Enter the number of stamps in the pack and the product or service it covers, then state the pack price and validity in the terms." },
      { t: 'Design the card', d: "Choose one of the 111 templates, add your logo, colors and a stamp image that represents the product." },
      { t: 'Sell the pack at the counter', d: "Take payment for the pack, invite the customer to scan the QR code on the A4 PDF displayed near the till, then load their stamps from the scanner." },
      { t: 'Remove a stamp at each visit', d: "Scan the card with each purchase. The balance updates instantly on the customer's phone." },
    ],
    example: {
      title: 'Example: a juice bar in Casablanca',
      text: "A juice bar near an office district offers a pack of 10 fresh juices for the price of 9. Local office workers buy it on Monday, install the card by scanning the QR code and then come in every morning. The server removes a stamp with a scan, without opening the till. When the queue grows around 8 a.m., cardholders are served without waiting for change. At the end of the week, the manager compares packs sold and juices served in the dashboard.",
    },
    faq: [
      { q: 'What is a multipass card?', a: "It's a prepaid card holding a number of stamps that matches a pack bought, for example 10 coffees. A stamp is removed with each purchase until the card is empty." },
      { q: 'Does the customer pay for the pack through the card?', a: "No. The customer pays for the pack at your till, in cash or by bank card, or on your website with your own payment gateway. The multipass card is then used to count down purchases and show the remaining balance." },
      { q: 'Can a multipass be topped up?', a: "Yes. When the customer buys another pack, the cashier adds new stamps to the same card from the scanner app. The customer has nothing to reinstall." },
      { q: 'What if a stamp is removed by mistake?', a: "The stamp can be credited back immediately from the scanner. Since every transaction is linked to a manager account, you can easily trace where a mistake came from." },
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
    key: '/coupon-numerique',
    slug: '/en/digital-coupon',
    kind: 'type',
    keyword: 'digital coupon',
    title: 'Digital coupon to win new customers | TRYB Loyalty',
    description: "Create a digital coupon in Apple Wallet and Google Wallet to attract new customers: a welcome offer, single use at the till and contact details in your CRM.",
    h1: 'Digital coupon: bring new customers into your business',
    intro: "A digital coupon is a welcome offer that the customer saves in Apple Wallet or Google Wallet and shows at the till. It's there to trigger a first visit, then to keep in touch with that new customer, which a printed flyer can't do.",
    pass: { shop: 'Institut Yasmine', label: 'COUPON', value: '-30%', color: '#8B1E3F' },
    sections: [
      {
        h2: 'What a digital coupon is for',
        paragraphs: [
          "The other TRYB Loyalty cards reward customers who already know you. The coupon is aimed at people who have never been in. It gives them a concrete reason to walk through the door: a discount on the first treatment, a free dessert with the first meal, a trial session at a reduced price.",
          "The coupon installs like a loyalty card, by scanning a QR code or opening a link. It shows the offer, its terms and a QR code. At the till, your team scans and validates it: the coupon can only be used once.",
          "The relationship doesn't end there. The customer left their details in the sign-up form, and they go into your CRM. You know who came thanks to your offer, and you can then offer them your loyalty card.",
        ],
      },
      {
        h2: 'Digital coupon or paper flyer?',
        paragraphs: [
          "A flyer handed out in the street or slipped under doors costs money to print and tells you nothing about whether it worked. You don't know how many people kept it, who came in or how to contact them again.",
          "A digital coupon is shared for free on Instagram, Facebook, WhatsApp or through a widget on your website, and offline with a printed QR code. Every coupon installed shows up in your statistics, and so does every coupon used: you can see what your offer has achieved.",
          "It's also as easy to pass on as a message. A happy customer can send the link to a friend, and duplicate control ensures the same person can't collect several coupons for the same offer.",
        ],
      },
      {
        h2: 'Designing a welcome offer that works',
        paragraphs: [
          "The offer needs to be strong enough to get people to make the trip, but limited to a first visit to stay profitable. A big discount on a first service is common in beauty institutes and salons, because a satisfied client will come back and pay full price. In restaurants, a free item often costs less than a percentage off the bill.",
          "Write precise terms: new customers only, valid on a given service, validity period, cannot be combined with other offers. They show on the coupon and can still be edited if you adjust the offer.",
        ],
        bullets: [
          "Beauty institute, spa, salon: a discount on the first treatment",
          "Restaurant, snack bar: a free drink or dessert",
          "Gym: a trial session or a week at a reduced price",
          "Store: a percentage off the first purchase above a minimum amount",
        ],
      },
      {
        h2: 'Preventing abuse',
        paragraphs: [
          "A coupon you can get several times loses all its value. At sign-up, TRYB Loyalty automatically checks that the customer doesn't already have a card for the same promotion. Phone number verification, available from the Grow plan, adds extra protection.",
          "At the till, the coupon is validated from the scanner app by a manager account. It can't be used a second time, and every redemption shows up in your statistics.",
        ],
      },
      {
        h2: 'From coupon to loyalty card',
        paragraphs: [
          "The coupon is only the first step. On the day of the first visit, offer the customer your stamp card or points card as well: they've just discovered your business, so it's the best moment to invite them back.",
          "The quality check message, sent automatically one hour after the transaction, collects the new customer's feedback on their first experience. Those who then install your loyalty card receive your marketing notifications, sent to your whole customer base or to a segment.",
        ],
      },
    ],
    steps: [
      { t: 'Create a Coupon promotion', d: "Define the welcome offer, its value and its terms of use: new customers, services covered, validity." },
      { t: 'Set up the form', d: "Choose the fields requested at install, for example first name and phone number, so you can find each new customer in your CRM." },
      { t: 'Share the link', d: "Share the install link in your stories, on WhatsApp or through your website widget, and print the QR code for your shop window." },
      { t: 'Validate at the till', d: "Scan the coupon with the PWA scanner app at payment. Once validated, it can't be used again." },
    ],
    example: {
      title: 'Example: a beauty institute opening in Agadir',
      text: "A newly opened institute in a new neighborhood creates a welcome coupon giving a discount on the first facial. The link is shared in the institute's Instagram stories and in local WhatsApp groups, and the QR code is displayed in the window. At the first visit, the beautician validates the coupon from the scanner and suggests the client install the institute's stamp card for her next treatments. Every week, the manager checks the statistics for the number of coupons installed and used.",
    },
    faq: [
      { q: 'What is a digital coupon?', a: "It's a paperless discount voucher the customer saves on their phone, in Apple Wallet or Google Wallet. They show it at the till, the shop owner scans it, and the offer is applied only once." },
      { q: 'How do I share a digital coupon?', a: "With a link shared on social media or messaging apps, by SMS as a paid option, through a widget on your website, and offline with a QR code printed on a poster, a shop window or a flyer." },
      { q: 'Can I stop a customer from using the coupon more than once?', a: "Yes. The coupon can only be used once, and duplicate control stops the same person from installing several coupons for the same promotion. Phone verification, from the Grow plan, strengthens this control." },
      { q: 'What discount should a welcome coupon offer?', a: "It depends on what a loyal customer is worth to you. A salon whose clients come back several times a year can afford a strong offer on the first visit; a business with small baskets will prefer a free product. In every case, limit the offer to a first visit." },
    ],
    related: [
      '/carte-de-fidelite-digitale',
      '/carte-fidelite-tampons',
      '/carte-fidelite-points',
      '/programme-fidelite/salon-beaute-barbier',
      '/programme-fidelite/salle-de-sport',
    ],
  },

  // 9. Gift card
  {
    key: '/carte-cadeau-numerique',
    slug: '/en/digital-gift-card',
    kind: 'type',
    keyword: 'digital gift card Morocco',
    title: 'Digital gift card in Morocco | TRYB Loyalty',
    description: "Sell digital gift cards in Morocco: an amount in dirhams in Apple Wallet or Google Wallet, deducted with each purchase. For Eid and every celebration.",
    h1: 'Digital gift card in Morocco: sell gift vouchers without paper',
    intro: "A digital gift card is a gift voucher in dirhams that the recipient keeps in Apple Wallet or Google Wallet and spends in your business. In Morocco, where people give a lot of gifts for Eid, weddings and birthdays, it's an easy source of sales to set up, with no vouchers to print.",
    pass: { shop: 'Spa Menara', label: 'GIFT CARD', value: '500 DH', color: '#4A1D6B' },
    sections: [
      {
        h2: 'How a digital gift card works',
        paragraphs: [
          "The customer chooses an amount, for example 300, 500 or 1,000 DH, and pays for it at your till or on your website. The recipient receives the gift card by email, with a link to install it on their phone. The amount is loaded manually at the till from the scanner app, or automatically after an online payment if your payment gateway is connected to TRYB Loyalty through the API (Business plan). The card then shows in Apple Wallet or Google Wallet with the available balance.",
          "With each purchase, the cashier scans the card with the scanner app and deducts the amount spent. The remaining balance appears immediately on the recipient's phone, and they can use their gift over several visits.",
          "The card carries your logo, your colors, a text of your choice, your contact details, your address with a directions link and your social media. For a recipient who doesn't know you yet, it's a first introduction to your business.",
        ],
      },
      {
        h2: 'Why sell gift cards in your business',
        paragraphs: [
          "A gift card is revenue collected before the service is delivered. It also meets a common need: many people want to give a treatment, a meal or an item of clothing without knowing the recipient's exact tastes. An amount to spend with you solves the problem.",
          "It brings in new customers. The recipient of a gift card might never have walked through your door, and they arrive with a budget that's already paid for. If they enjoy the experience, they'll come back at their own expense, especially if you invite them to install your loyalty card during their visit.",
          "Finally, the digital version avoids the costs and risks of paper: no book of numbered vouchers to print, no photocopied vouchers, no voucher lost in an envelope.",
        ],
      },
      {
        h2: 'The best times to sell a digital gift card in Morocco',
        paragraphs: [
          "Holidays concentrate demand: Eid al-Fitr and Eid al-Adha, the end of the year, Mother's Day, Valentine's Day and back to school. Weddings, engagements, births and birthdays create demand all year round, as do corporate gifts for employees or clients.",
          "Announce the offer a few weeks before each season on your social media and with a PUSH notification to your loyalty cardholders, which is free and unlimited. Your loyal customers are best placed to give their loved ones a gift from a business they like.",
        ],
        bullets: [
          "Spa, hammam, beauty institute: a treatment or ritual to give",
          "Restaurant, pastry shop: a dinner or a birthday cake",
          "Fashion boutique, perfume shop: a free amount to spend",
          "Bookshop, toy store: a gift for back to school or Eid",
        ],
      },
      {
        h2: 'Setting the rules for your gift cards',
        paragraphs: [
          "Offer a few round amounts rather than letting customers choose any amount at the counter, such as 200, 500 and 1,000 DH. Customers decide faster, and your team is less likely to make mistakes.",
          "State in the card's terms the validity period, the products or services covered, whether the balance can be used over several visits and the fact that the card can't be exchanged for cash. The recipient can see this information on the card itself.",
          "For companies that buy several cards to give to their employees, you can import the list of recipients and issue the cards in a few minutes.",
        ],
      },
      {
        h2: 'Tracking and protecting the cards you issue',
        paragraphs: [
          "Each gift card is linked to a customer record in the CRM. You can check the status of every installed card and the remaining balance, which makes it easier to track the amounts sold and spent.",
          "Recipients' data is processed in line with Law 09-08: TRYB Loyalty is CNDP compliant under number D-GC-400/2023. Only the fields you chose in the sign-up form are collected.",
        ],
      },
    ],
    steps: [
      { t: 'Create a Gift card promotion', d: "Choose this card type, set the amounts on offer and write the terms of use." },
      { t: 'Design the card as a gift', d: "Start from a template, add your logo, colors and a personal message. Check how it looks in Sandbox mode before selling the first card." },
      { t: 'Sell and load the amount', d: "Take payment at the till or on your website. The recipient receives the card by email with an install link; load the balance from the scanner app, or automatically through the API with your payment gateway (Business plan)." },
      { t: 'Deduct with each purchase', d: "When the recipient visits, scan the card and deduct the amount spent. The remaining balance updates on their phone." },
    ],
    example: {
      title: 'Example: a spa in Marrakech before Eid',
      text: "A neighborhood spa offers 400 DH and 800 DH digital gift cards for the Eid period. Three weeks before the holiday, the manager sends a notification to her loyalty cardholders and posts the offer on Instagram. Buyers pay at reception; the recipient receives the card by email, installs it using the link, and the amount is loaded onto it. During the treatment, the receptionist deducts the price of the service and the remaining balance shows on the recipient's phone, ready for a future visit.",
    },
    faq: [
      { q: 'What is a digital gift card?', a: "It's a paperless gift voucher: an amount in dirhams stored on a card in Apple Wallet or Google Wallet, which the recipient spends in your business. The balance is deducted with each purchase and stays visible on their phone." },
      { q: 'Can the recipient use their gift card over several visits?', a: "Yes. The cashier only deducts the amount spent, and the remaining balance stays available for a later visit, within the validity period you've set." },
      { q: 'Can the gift card be paid for online?', a: "Yes. The customer pays at your till, with your usual payment methods, or on your website with your own payment gateway. For the amount to be loaded automatically after an online payment, the gateway connects to TRYB Loyalty through the API, available on the Business plan. TRYB Loyalty emails the card to the recipient, shows the balance and deducts it with each purchase." },
      { q: 'What is the difference between a gift card and a cashback card?', a: "A gift card is bought by a customer, often for someone else, with an amount set from the start. A cashback card is free and fills up as the customer makes purchases. Both show a balance in dirhams that can only be used with you." },
      { q: 'Are gift cards suitable for corporate gifts?', a: "Yes. A company can order several cards from you for its employees or clients. You import the list of recipients and issue the cards in a few minutes, each with its own balance." },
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
