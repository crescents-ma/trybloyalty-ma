import type { LandingPage } from '../types';

// English landing pages by trade (kind "industry"), translated from src/data/landing/industry-pages.ts.
// Same order and same `key` (French URL) as the French source; `related` keeps the French slugs.
export const pages: LandingPage[] = [
  // 1. Cafés, snack bars, restaurants, tea rooms
  {
    key: '/programme-fidelite/cafe-restaurant',
    slug: '/en/loyalty-program/cafe-restaurant',
    kind: 'industry',
    keyword: 'loyalty program for cafés and restaurants',
    title: 'Loyalty program for cafés and restaurants | TRYB Loyalty',
    description:
      'Loyalty program for cafés and restaurants in Morocco: 10th coffee free, cashback, prepaid coffees and free push in Apple and Google Wallet. 14-day trial.',
    h1: 'Loyalty program for cafés and restaurants: bring your regulars back',
    intro:
      'A loyalty program for cafés and restaurants works when it follows your customers’ routine: the morning coffee before work, the quick lunch, the late-afternoon tea. With TRYB Loyalty, customers add the card to Apple Wallet or Google Wallet by scanning a QR code on the counter, with no app to download, and you talk to your regulars through free notifications.',
    pass: { shop: 'Café du Coin', label: 'STAMPS', value: '7 / 10', stamps: 7, color: '#3b2418' },
    sections: [
      {
        h2: 'Why a loyalty program for cafés and restaurants in Morocco',
        paragraphs: [
          'In a neighborhood café in Casablanca or Rabat, a good share of revenue comes from customers who drop by several times a week. Yet nothing stops them from trying the coffee shop that opened two streets away. And the paper stamp card gets lost or crumpled, and you never know who has one.',
          'A digital card solves all three problems. It stays on the phone, updates with every visit, and every install creates a customer record in your CRM. At last you know how many customers come back, and how often.',
          'For a snack bar, a restaurant or a tea room, the logic is the same: reward the return visit rather than discounting the first purchase. A reward that gets closer with every visit gives people a concrete reason to come back to you.',
        ],
      },
      {
        h2: 'Which card to choose for your venue',
        paragraphs: [
          'The right card type depends on your average ticket and how often people visit. TRYB Loyalty offers 8 card types; for food and drink, four work especially well day to day.',
          'A tea room can combine stamps on drinks with a gift card for pastry platters. Still, start with a single promotion: it is clearer for your staff and for your customers.',
        ],
        bullets: [
          'Stamp card for cafés and snack bars: one stamp per drink or set menu, the 10th coffee free.',
          'Cashback for sit-down restaurants: 5% of every bill credited to the card, to spend on the next meal. A 300 DH bill earns 15 DH, which the customer will want to spend with you.',
          'Multipass for office regulars: a pack of 10 prepaid coffees, used up visit by visit. You get paid upfront.',
          'Gift card for special occasions: a dinner to give for a birthday, for parents or for Eid, sold at a fixed amount such as 200 or 500 DH.',
        ],
      },
      {
        h2: 'Push notifications: reach your regulars without paying for SMS',
        paragraphs: [
          'Every installed card becomes a direct channel to your customer’s lock screen, with free and unlimited push notifications, while SMS is charged per message.',
          'Several messages go out on their own. After each visit, the customer gets their new balance, for example “just 3 more coffees until your free one”. An hour later, a quality control message invites them to leave a review. After 28 days without a visit, they get an automatic reminder. And within 100 meters of your terrace, a geolocated notification reminds them of today’s set menu.',
          'Manual messages are for news: a new dish, a match on the big screen. During Ramadan, when many cafés open after ftour, a late-afternoon message announces your evening hours or your ftour menu, to all your customers or to a segment of your CRM.',
        ],
      },
      {
        h2: 'At the counter: one scan with a phone, no hardware',
        paragraphs: [
          'There is no terminal to buy. The waiter or cashier opens the PWA scanner app on a smartphone or tablet, scans the customer’s card and adds the stamp or the cashback amount. The card updates right away.',
          'Payment stays the same: cash, bank card or mobile payment, the scan happens after checkout. Each waiter can have their own manager account, so you know who gives out stamps and keep separate records.',
          'Set a simple rule, such as one stamp per drink or per 20 DH order. The promotion rules also appear on the card, which avoids arguments at the till.',
        ],
      },
      {
        h2: 'What to measure after launch',
        paragraphs: [
          'The dashboard shows installed cards, stamps given and rewards redeemed in real time. If installs stall, the QR code is often in the wrong place or the staff are not offering the card.',
          'After two or three months, you will know whether the reward is set right: if nobody reaches the 10th stamp, the goal is too far away.',
        ],
        bullets: [
          'Cards installed per week, compared with your number of receipts.',
          'The share of customers who come back after their first visit with the card.',
          'The time between two visits, and how it changes after automatic reminders.',
          'Reviews received through the quality control message.',
        ],
      },
    ],
    steps: [
      { t: 'Choose your reward', d: 'Create the promotion: 10th coffee free, 5% cashback or 10 prepaid coffees. Test it in sandbox mode.' },
      { t: 'Design the card in your colors', d: 'Start from one of the 111 templates and add your logo, colors, address, a link to your menu and the promotion rules.' },
      { t: 'Display the QR code', d: 'Print the automatically generated A4 PDF and place it on the counter and the tables. Share the install link on Instagram and WhatsApp.' },
      { t: 'Equip your staff', d: 'Install the PWA scanner on the phones at the till and create a manager account for each waiter.' },
    ],
    example: {
      title: 'Example: a neighborhood café in Casablanca',
      text: 'Picture a café in Maârif with office workers in the morning and students in the afternoon. It launches a stamp card with the 10th coffee free and places the QR code by the till and on every table. The waiter offers the card when handing back the change. Regulars walking past get the geolocated notification; those who have not come in for 28 days get the automatic reminder. During Ramadan, the manager sends a message announcing the opening after ftour, then adjusts the rule based on cards installed and free coffees given.',
    },
    faq: [
      { q: 'Do my customers need to download an app?', a: 'No. The customer scans the QR code, fills in a short form and the card is added to Apple Wallet on iPhone or Google Wallet on Android. There is nothing else to install.' },
      { q: 'How much does a loyalty program for a café cost?', a: 'Plans start at 390 DH a month, with unlimited cards and push notifications. 14-day free trial with no credit card required, and a no-questions-asked refund within 60 days.' },
      { q: 'Does scanning slow down service at peak hours?', a: 'The scan takes a few seconds with the phone at the till, after payment. Put the scanner where customers pay and keep the rule simple.' },
      { q: 'Is my customers’ data protected?', a: 'TRYB Loyalty complies with Law 09-08 and the CNDP (No. D-GC-400/2023). You choose the form fields and only collect what you need, for example first name and phone number.' },
    ],
    related: [
      '/carte-fidelite-tampons',
      '/carte-fidelite-cashback',
      '/carte-multipass',
      '/programme-fidelite/boulangerie-patisserie',
      '/news/tpost/tmmk1vkvp1-carte-de-fidlit-quelle-stratgie-adopter',
    ],
  },

  // 2. Hair salons, barbers, beauty institutes, hammams, spas, nail studios
  {
    key: '/programme-fidelite/salon-beaute-barbier',
    slug: '/en/loyalty-program/beauty-salon-barber',
    kind: 'industry',
    keyword: 'beauty salon loyalty card',
    title: 'Beauty salon loyalty card, barbers and spas | TRYB Loyalty',
    description:
      'Beauty salon loyalty card for barbers, hammams and spas in Morocco: free haircuts, packages, gift cards and a reminder after 28 days. No app to download.',
    h1: 'Beauty salon loyalty card for barbers and spas',
    intro:
      'A beauty salon loyalty card has to follow your clients’ real routine: a haircut every three or four weeks, a blow-dry before every occasion, a facial or a hammam now and then. TRYB Loyalty creates this card in Apple Wallet and Google Wallet, added by scanning a QR code at the salon, with no app to download.',
    pass: { shop: 'Barber Medina', label: 'STAMPS', value: '4 / 6', stamps: 4, color: '#4a1f3d' },
    sections: [
      {
        h2: 'Why a beauty salon loyalty card instead of a paper card',
        paragraphs: [
          'Hair salons, barbers, beauty institutes, hammams, spas and nail studios live on repeat visits. Yet all it takes is a fully booked slot or a new place spotted on Instagram for a client to try somewhere else. And the cardboard card, forgotten at the bottom of a bag, gives you no way to get back in touch.',
          'With a digital card, every visit is recorded, the card stays on the phone and the install creates a client record in your CRM. You can ask for the date of birth in the sign-up form to prepare a small treat in their birthday month, and segment your clients to target your messages.',
          'For a barber, it is also a way to build the habit: when a client sees they are at 4 haircuts out of 6, they come back to you more naturally than to the shop next door.',
        ],
      },
      {
        h2: 'Mechanics that work in hairdressing and beauty',
        paragraphs: [
          'Each beauty trade has its own rhythm and average ticket. Here are the TRYB Loyalty card types that fit best.',
          'To attract new clients, a digital coupon can offer a discount on a first service, for example 20% off the first semi-permanent nail polish at a nail studio. Keep this coupon separate from the loyalty card: one brings people in, the other brings them back.',
        ],
        bullets: [
          'Stamps for barbers and men’s hairdressing: one stamp per haircut, the 6th haircut free or a free beard trim on the 5th visit.',
          'Membership for packages: 5 blow-dries, 4 facials or 10 waxing sessions sold in advance, deducted at each appointment.',
          'Multipass for hammams and spas: a pack of 10 prepaid entries, used visit by visit.',
          'Cashback for beauty institutes with a high average ticket: 5% of every service credited to the card, to use at the next appointment or on products sold at the salon.',
          'Gift card to give a treatment: popular before Eid, for Mother’s Day or during wedding season.',
        ],
      },
      {
        h2: 'Reminders, reviews and busy periods',
        paragraphs: [
          'The automatic reminder sent 28 days after the last visit matches the cycle of a haircut or beard trim almost exactly. The client gets a notification on their lock screen just as they start to need it, without you having to think about it.',
          'An hour after each appointment, the quality control message invites them to leave a review: negative feedback comes to you rather than going on social media.',
          'Manual messages, free and unlimited, help you smooth out your schedule. Before Eid, barbers and salons are swamped in the last two days: a message a week ahead invites clients to come earlier. In summer, wedding season, a notification announces your free slots. The card can also hold a booking link, your phone number in one tap and a link to your WhatsApp.',
        ],
      },
      {
        h2: 'At the salon: who scans and when',
        paragraphs: [
          'It happens at the till, with the PWA scanner app installed on the salon’s phone or on each stylist’s phone, with no other hardware. The staff member scans the card, adds the stamp or deducts a session from the package, and the card updates immediately.',
          'Each team member can have their own manager account: you see who gave what, which prevents stamps handed out as favors. For prepaid packages, write in the promotion rules what is included and how long it is valid.',
          'Cash payments are still common in many neighborhood salons: that changes nothing, the card works whatever the payment method.',
        ],
      },
      {
        h2: 'The numbers to track',
        paragraphs: [
          'The dashboard stats show installed cards, recorded visits and redeemed rewards in real time. Compare them with your appointment book to see whether clients come back more regularly.',
          'Check them every month: a package that does not sell may be too expensive, and a reminder that brings nobody back needs new wording.',
        ],
        bullets: [
          'Cards installed compared with clients served each week.',
          'The time between two visits, service by service.',
          'The number of clients reminded after 28 days who actually come back.',
          'Sales of packages and gift cards, especially before Eid and in summer.',
          'Reviews received after each appointment.',
        ],
      },
    ],
    steps: [
      { t: 'Choose the mechanic', d: 'Create your promotion: 6th haircut free, a package of 5 blow-dries, a hammam pack or cashback. Test it in sandbox mode before launch.' },
      { t: 'Customize the card', d: 'Pick one of the 111 templates and add your logo, colors, booking link and phone number. Any later change shows on the cards without reissuing them.' },
      { t: 'Share the QR code', d: 'Print the automatically generated A4 PDF for the mirror, the till and the waiting area, and share the install link on Instagram and WhatsApp.' },
      { t: 'Train your team', d: 'Install the PWA scanner on the salon’s phones and create a manager account for each team member to track everyone’s visits.' },
    ],
    example: {
      title: 'Example: a barber in Rabat',
      text: 'Take a barber in the Hassan neighborhood of Rabat, with two chairs and regulars who come every three weeks. He launches a stamp card: the 6th haircut is free. The QR code is stuck on the mirror, the link shared on WhatsApp, and every visit is scanned with his phone. Clients who have not been back for 28 days automatically get a reminder. Ten days before Eid, he sends a message inviting clients to come early in the week rather than the day before. He then adds a gift card for those who want to give a haircut and beard trim to someone close.',
    },
    faq: [
      { q: 'Which loyalty card should a barber choose?', a: 'The stamp card is the simplest: one stamp per haircut and a free haircut after 5 or 6 visits. If you sell prepaid packages, the membership card counts down the remaining haircuts.' },
      { q: 'Can I sell treatment packages with the card?', a: 'Yes. The client pays for the package at the salon as usual, then you load the membership or multipass card with the number of sessions. Each appointment deducts one session, and the client sees what is left on their phone.' },
      { q: 'How do I win back a client who has stopped coming?', a: 'The automatic reminder goes out 28 days after the last visit. You can also send a free push notification manually to all your clients or to a segment of your CRM.' },
      { q: 'Does the card work on iPhone and Android?', a: 'Yes, it is added to Apple Wallet on iPhone and Google Wallet on Android, with no app to download. The client simply scans the QR code displayed at the salon.' },
      { q: 'How much does a loyalty card for a salon cost?', a: 'From 390 DH a month, with unlimited cards and push notifications. The free trial lasts 14 days, with no credit card required.' },
    ],
    related: [
      '/carte-fidelite-tampons',
      '/carte-abonnement-fidelite',
      '/carte-cadeau-numerique',
      '/coupon-numerique',
      '/programme-fidelite/salle-de-sport',
    ],
  },

  // 3. Parapharmacies
  {
    key: '/programme-fidelite/parapharmacie',
    slug: '/en/loyalty-program/parapharmacy',
    kind: 'industry',
    keyword: 'parapharmacy loyalty program Morocco',
    title: 'Parapharmacy loyalty program in Morocco | TRYB Loyalty',
    description:
      'Parapharmacy loyalty program in Morocco: cashback, points, discounts and gift cards in Apple and Google Wallet, with free push. 14-day free trial.',
    h1: 'Parapharmacy loyalty program in Morocco: bring your customers back',
    intro:
      'A parapharmacy loyalty program in Morocco has to follow the way your customers shop: sunscreen before summer, a skincare routine, diapers and baby wipes every month. TRYB Loyalty creates this card in Apple Wallet and Google Wallet, added by scanning a QR code at the counter, with no app to download.',
    pass: { shop: 'Parapharmacie du Centre', label: 'CASHBACK', value: '86.40 DH', color: '#0f4c45' },
    sections: [
      {
        h2: 'Why a parapharmacy loyalty program in Morocco',
        paragraphs: [
          'Dermocosmetics, hygiene, baby care, sun care, hair care, beauty brands: a parapharmacy sells products its customers buy again and again, but can find elsewhere. In Casablanca, Rabat or Marrakech, the same products are often available two streets away or online. What brings customers back to you is the advice at the counter and a good reason not to compare prices on every purchase.',
          'A digital card gives them that reason. It stays on the phone, shows the updated balance after every visit, and every install creates a customer record in your CRM. At last you know who comes back and how often, and you can message your customers without paying for SMS.',
        ],
      },
      {
        h2: 'Cashback, points or discount: which card for a parapharmacy',
        paragraphs: [
          'Basket size varies a lot from one customer to the next: a shower gel, a full skincare routine, a bundle of baby products. Mechanics based on the amount spent are therefore often fairer than stamps. TRYB Loyalty offers 8 card types; these are the best fit.',
        ],
        bullets: [
          'Cashback: 5% of every purchase credited to the card, to use on the next visit. A 400 DH basket earns 20 DH.',
          'Rewards (points): 1 point per dirham spent, redeemable for a free product, a travel kit or a set of samples.',
          'Tiered discount: 5% off from sign-up, then 10% off above a cumulative amount you set.',
          'Stamps for repeat purchases: the 10th pack of diapers or wipes free, for example.',
          'Gift card: an amount to give in skincare and cosmetics, popular for Eid, Mother’s Day or a new baby.',
        ],
      },
      {
        h2: 'Advice, samples and referrals: extend the relationship',
        paragraphs: [
          'In a parapharmacy, advice at the counter matters as much as price. The card carries it further: you can add a link to your routine tips on Instagram, your phone number in one tap, a WhatsApp link and directions to the shop.',
          'Samples become a reward rather than a gift handed out with no follow-up: a sample from a new range given at sign-up or on the 5th visit gives customers a reason to install the card, then to come back for the full size.',
          'Referrals, included from the Grow plan, let your customers share the card with a friend, a sister or a new mother, and earn points or a bonus that you define.',
        ],
      },
      {
        h2: 'Push notifications: sun season, Ramadan, Eid and back to school',
        paragraphs: [
          'Every installed card is a direct channel to your customer’s lock screen, with free and unlimited push notifications. After each visit, the transaction message shows the new cashback or points balance; an hour later, the quality control message invites a review. After 28 days without a purchase, the customer gets an automatic reminder. Within 100 meters of the shop, a geolocated notification announces an in-store event.',
          'Manual messages follow the parapharmacy calendar. Before summer, a message to a segment of your CRM, for example customers who came in during last year’s sun season, announces the new ranges. During Ramadan, you share your hours after ftour; before Eid, you showcase your gift sets and gift cards. In September, the focus turns to hygiene and children’s care for the new school year.',
          'Keep to commercial information: products, opening hours, offers and available balance, with no promises about effects on skin or health.',
        ],
      },
      {
        h2: 'At the till: one scan after payment',
        paragraphs: [
          'No terminal to buy: the PWA scanner app installs on the smartphone or tablet at the till. After payment, the sales advisor scans the card and enters the receipt amount or adds a stamp; the card updates right away.',
          'Payment stays the same: the customer pays at the till as usual, or on your own website with your own payment gateway if you sell online. The API, webhooks and Zapier, depending on the plan, can then credit the card automatically.',
          'On data, the platform complies with Law 09-08 and the CNDP (No. D-GC-400/2023). The sign-up form can be limited to first name, phone number and date of birth, for a small treat in the customer’s birthday month.',
        ],
      },
    ],
    steps: [
      { t: 'Choose the mechanic', d: 'Cashback, points, discount or stamps: create the promotion that suits your average basket and test it in sandbox mode.' },
      { t: 'Customize the card', d: 'Start from one of the 111 templates and add your logo, colors, opening hours, phone number, Instagram link and promotion rules.' },
      { t: 'Display the QR code', d: 'Print the automatically generated A4 PDF for the till, the sun care shelf and the shop window, and share the link on WhatsApp.' },
      { t: 'Equip your team', d: 'Install the PWA scanner at the tills and create a manager account for each sales advisor.' },
    ],
    example: {
      title: 'Example: a parapharmacy in Casablanca',
      text: 'Picture a neighborhood parapharmacy in Casablanca, with a dermocosmetics section and a baby corner. It launches a 5% cashback card and displays the QR code at the till and next to the sun care products. The sales advisor offers the card on every visit and gives a sample at sign-up. In early June, a message announces the new sun care ranges; before Eid, another one showcases the gift sets and the gift card. Each month, the manager tracks cards installed and cashback redeemed.',
    },
    faq: [
      { q: 'Which loyalty card should a parapharmacy choose?', a: 'Cashback is often the simplest: 5% of every purchase becomes an amount in dirhams to use on the next visit. Points work well if you want to offer specific rewards.' },
      { q: 'Do my customers need to download an app?', a: 'No. They scan the QR code, fill in a short form and the card is added to Apple Wallet on iPhone or Google Wallet on Android.' },
      { q: 'Can I sell gift cards?', a: 'Yes. The customer pays at the till, or on your own website with your own payment gateway, then you issue a digital gift card for the chosen amount, for example 300 or 500 DH.' },
      { q: 'Is my customers’ data protected?', a: 'TRYB Loyalty complies with Law 09-08 and the CNDP (No. D-GC-400/2023). You choose the form fields and only collect what you need, such as first name and phone number.' },
      { q: 'How much does a loyalty program for a parapharmacy cost?', a: 'From 390 DH a month, with unlimited cards and push notifications. 14-day free trial with no credit card required, and a no-questions-asked refund within 60 days.' },
    ],
    related: [
      '/carte-fidelite-cashback',
      '/carte-fidelite-points',
      '/carte-remise-fidelite',
      '/carte-cadeau-numerique',
      '/programme-fidelite/boutique-commerce',
    ],
  },

  // 4. Gyms, clubs, yoga and CrossFit studios
  {
    key: '/programme-fidelite/salle-de-sport',
    slug: '/en/loyalty-program/gym',
    kind: 'industry',
    keyword: 'gym loyalty card',
    title: 'Gym loyalty card in Morocco | TRYB Loyalty',
    description:
      'Gym loyalty card in Morocco: 10-class cards, visit tracking, referrals and reminders for inactive members, all in Apple Wallet and Google Wallet. No app.',
    h1: 'Gym loyalty card: class packs, memberships and referrals',
    intro:
      'A gym loyalty card is mainly there for one thing: keeping your members coming after the first month. TRYB Loyalty puts the 10-class card, visit tracking and reminders in Apple Wallet and Google Wallet, added by scanning a QR code at reception, with no app to download.',
    pass: { shop: 'Studio Fit', label: 'CLASSES', value: '6 / 10', stamps: 6, color: '#1f2a44' },
    sections: [
      {
        h2: 'Why a gym loyalty card',
        paragraphs: [
          'For a gym, the real challenge is not signing people up in September or January, it is keeping them. A member who spaces out their sessions ends up not coming at all, then does not renew. Clubs, yoga studios, CrossFit boxes and neighborhood gyms see the same pattern, in Casablanca as in Tangier or Agadir.',
          'A digital card makes attendance visible, for the member and for you. Every visit is recorded, the card shows what is left on a pack, and the CRM tells you who has not come in for several weeks. That information is what lets you act before a member fails to renew.',
          'For members, the card is on their phone, with a link to the timetable, the reception phone number in one tap and directions to the gym.',
        ],
      },
      {
        h2: 'Class card, membership or points: the right mechanics',
        paragraphs: [
          'The card type depends on how you sell your classes and entries. TRYB Loyalty offers 8 card types; five are a good fit for fitness.',
          'For a standard monthly membership, the card can serve as a member card and an attendance counter, with the membership terms written in the promotion rules. A change in prices or timetable then shows on every card, without reissuing them.',
        ],
        bullets: [
          'Membership for class packs: a 10-class card for yoga, Pilates or boxing, deducted at each class. Members see in real time how many they have left.',
          'Multipass for prepaid entries: a pack of 10 entries to the weights room or the pool, used visit by visit.',
          'Stamps to reward attendance: one stamp per session, a free session with a coach on the 10th visit.',
          'Rewards (points) for clubs that also sell drinks, supplements or clothing: points per dirham spent, redeemable for perks.',
          'Coupon for a trial session: a free or discounted first session for a new visitor.',
        ],
      },
      {
        h2: 'Referrals and reminders: a gym’s two main levers',
        paragraphs: [
          'Word of mouth matters a lot in fitness: people sign up more easily with a friend. With the referral program, members share the card with someone close and earn points or a bonus that you define. You grow your member base without an advertising budget. Referrals are included from the Grow plan.',
          'The automatic reminder sent 28 days after the last visit is the sign of a member drifting away. The message can offer a taster class, a session with a coach or simply a reminder of the timetable. The quality control message, sent an hour after the session, quickly flags a badly kept changing room or an overcrowded class.',
          'The fitness calendar in Morocco has its peaks. During Ramadan, many people move their workout to after ftour or late in the evening: a free manual notification announces the new hours. After Eid, at the start of the school year in September and before summer, a targeted message to inactive members encourages them to get back to it.',
        ],
      },
      {
        h2: 'At reception: scan every visit',
        paragraphs: [
          'Reception installs the PWA scanner app on a tablet or phone. On arrival, the member shows their card, and the receptionist or coach scans it and deducts a session or adds a stamp. No badges to make, no reader to buy.',
          'Each coach or receptionist can have their own manager account. Clubs that use management software can connect TRYB Loyalty through the API, webhooks or Zapier, depending on the plan.',
          'Membership payment works as it does today, in cash, by card or by bank transfer; the digital card then records sessions and visits.',
        ],
      },
      {
        h2: 'The numbers to watch',
        paragraphs: [
          'The dashboard gives you the number of installed cards, sessions deducted and rewards redeemed. For a gym, three questions matter more than the rest: how many members come each week, how many drop off, and how many come back after a reminder.',
          'Track these numbers before and after each sensitive period, such as Ramadan or summer, to learn which messages bring your members back.',
        ],
        bullets: [
          'Average attendance per member per month.',
          'The number of members with no visit in the last 28 days.',
          'Renewals of class cards and memberships.',
          'Sign-ups that came through referrals.',
        ],
      },
    ],
    steps: [
      { t: 'Choose the format', d: 'Create a 10-class membership card, an attendance stamp card or a points card, and test it in sandbox mode.' },
      { t: 'Customize the card', d: 'Pick one of the 111 templates and add the gym’s logo, your colors, a link to the timetable or booking page and the reception phone number.' },
      { t: 'Sign up your members', d: 'Display the A4 PDF with the QR code at reception and in the changing rooms, import your existing member list and share the install link on your social media.' },
      { t: 'Scan every visit', d: 'Install the PWA scanner at reception and create a manager account for each coach or receptionist.' },
    ],
    example: {
      title: 'Example: a yoga studio in Tangier',
      text: 'Take a yoga studio in Tangier that sells drop-in classes and class packs. It replaces its cardboard cards with a 10-class membership card: the student pays for the pack at reception, the card is loaded, and each class deducts one session. The QR code is displayed at the entrance and the link shared in the students’ WhatsApp group. Students who have not attended a class for 28 days get an automatic reminder, and the studio sends the week’s timetable every Sunday. During Ramadan, it announces its evening classes after ftour by notification. It also turns on referrals so every student can invite a friend.',
    },
    faq: [
      { q: 'Can I run a 10-class card with TRYB Loyalty?', a: 'Yes. The membership card shows the number of classes left and is deducted at each visit with the scanner. Members see their balance in Apple Wallet or Google Wallet.' },
      { q: 'How do I bring back members who have stopped coming?', a: 'An automatic notification goes out 28 days after the last visit. You can also send a free manual message to all your members or to a segment of your CRM.' },
      { q: 'Are referrals included?', a: 'The referral program is available from the Grow plan. Members share the card with someone close and receive points or a bonus that you define.' },
      { q: 'Do I need a badge reader?', a: 'No. The PWA scanner app works on a smartphone or tablet, using the camera. No extra hardware is needed.' },
      { q: 'How much does a gym loyalty card cost?', a: 'From 390 DH a month, with unlimited cards and push notifications. 14-day free trial with no credit card required, and a no-questions-asked refund available within 60 days.' },
    ],
    related: [
      '/carte-abonnement-fidelite',
      '/carte-multipass',
      '/carte-fidelite-points',
      '/coupon-numerique',
      '/programme-fidelite/salon-beaute-barbier',
    ],
  },

  // 5. Shops: fashion, shoes, concept stores, delicatessens, local stores
  {
    key: '/programme-fidelite/boutique-commerce',
    slug: '/en/loyalty-program/retail-store',
    kind: 'industry',
    keyword: 'retail store loyalty program',
    title: 'Retail store loyalty program in Morocco | TRYB Loyalty',
    description:
      'Retail store loyalty program in Morocco: cashback, points, discounts or gift cards for fashion stores, concept stores and neighborhood shops. No app needed.',
    h1: 'Retail store loyalty program: fashion, concept stores and local shops',
    intro:
      'A retail store loyalty program has to reward both the customer who comes three times a year and spends a lot, and the local customer who drops by every week. TRYB Loyalty adapts the card to both, in Apple Wallet and Google Wallet, added by scanning a QR code at the till, with no app to download.',
    pass: { shop: 'Concept Store', label: 'POINTS', value: '1,240 pts', color: '#33285a' },
    sections: [
      {
        h2: 'A retail store loyalty program that fits how you sell',
        paragraphs: [
          'A clothing store in Casablanca, a concept store in Marrakech, a delicatessen in Rabat and a neighborhood mini-market do not have the same customers. Some see them a few times a year, for Eid or back to school; others every week.',
          'Either way, the problem is the same: you do not know who comes back. The digital card creates a customer record with every install, logs every purchase and lets you reach your customers for free through push notifications, without paying for SMS.',
          'It also replaces improvised discounts at the till. Instead of granting a reduction case by case, you apply a written rule, visible on the card and the same for everyone.',
        ],
      },
      {
        h2: 'Cashback, points or discount: how to choose',
        paragraphs: [
          'When the basket is large and visits are spread out, mechanics based on the amount spent are the fairest. When the basket is small and frequent, simplicity matters more.',
          'Cashback has one advantage over an instant discount: the value stays with you and is spent on the next visit, which gives customers a reason to come back. A tiered discount, on the other hand, lets you single out your best customers without touching your displayed prices.',
        ],
        bullets: [
          'Cashback for clothing and shoes: 5% of every purchase credited to the card. A pair at 800 DH earns 40 DH to spend on the next purchase.',
          'Rewards (points) for concept stores and delicatessens: 1 point per dirham spent, redeemable for a product or a store voucher.',
          'Tiered discount for your best customers: 5% off from sign-up, 10% off above a cumulative amount you set.',
          'Stamps for neighborhood shops: one stamp per purchase over 50 DH, a free product on the 10th.',
          'Gift card and coupon: a 300 or 500 DH gift card for Eid and birthdays, a coupon to bring in new customers at an opening or during the sales.',
        ],
      },
      {
        h2: 'Peak seasons for retail in Morocco',
        paragraphs: [
          'The Moroccan retail calendar is well suited to manual notifications. The weeks before Eid al-Fitr are the time for new clothes for the children and festive outfits; the start of the school year in September brings a rush on shoes and school bags; summer brings weddings and the return of Moroccans living abroad. A message sent to the right segment at the right time costs nothing with push notifications.',
          'During Ramadan, opening hours change and many shops stay open late after ftour: a notification announces your evening hours. The geolocated notification, triggered within 100 meters of the store, is especially useful on a shopping street or in a mall, where customers often walk past without coming in.',
          'The automatic reminder 28 days after the last purchase suits neighborhood shops. For fashion, focus on messages tied to your collections, plus the quality control message an hour after purchase to collect reviews.',
        ],
      },
      {
        h2: 'At the till: one simple step, whatever the payment',
        paragraphs: [
          'The sales assistant opens the PWA scanner app on their phone or the till tablet, scans the customer’s card and enters the receipt amount or adds a stamp. Cash, bank card or mobile payment: the payment method changes nothing.',
          'Each sales assistant can have their own manager account, so you can track activity by employee or by store; with several shops, the same card works everywhere, within the geolocations of your plan. If you sell online, the API, webhooks and Zapier connect your website or your till system to award points automatically.',
          'Already have a customer list? Import it to issue cards in minutes.',
        ],
      },
      {
        h2: 'The numbers to track',
        paragraphs: [
          'The built-in stats show the number of installed cards, amounts credited and rewards redeemed. Compare them with your sales to see the program’s real effect on your revenue.',
          'If cashback builds up without being spent, remind customers of their balance by notification before a new collection. If few customers install the card, make sure it is offered at the till every time.',
        ],
        bullets: [
          'The share of receipts linked to a loyalty card.',
          'How often cardholders buy.',
          'The redemption rate of cashback or points.',
          'Gift card sales before Eid and the holidays.',
        ],
      },
    ],
    steps: [
      { t: 'Choose the mechanic', d: 'Cashback, points, discount or stamps: create the promotion that matches your average basket and test it in sandbox mode.' },
      { t: 'Create the card', d: 'Start from one of the 111 templates and add your logo, colors, address, a link to your Instagram or website and the promotion rules.' },
      { t: 'Sign up your customers', d: 'Display the A4 PDF with the QR code at the till and in the fitting rooms, import your customer list and share the link on your social media and on WhatsApp.' },
      { t: 'Equip your sales team', d: 'Install the PWA scanner on the store’s phones and create a manager account for each sales assistant.' },
    ],
    example: {
      title: 'Example: a shoe store in Casablanca',
      text: 'Picture a shoe store in Maârif, Casablanca, with many family customers. It replaces case-by-case discounts with 5% cashback credited to the card. The sales assistant offers the card at every checkout and scans the receipt. Three weeks before Eid al-Fitr, the manager sends a notification to cardholders presenting the children’s collection and reminding them of their available balance. At the end of August, a second message targets back to school. The store adds a 300 DH gift card for customers looking for a present.',
    },
    faq: [
      { q: 'Which loyalty card suits a clothing store?', a: 'Cashback is often the best fit: it rewards the amount spent and brings customers back to use their balance. To single out your best customers, a tiered discount is also an option.' },
      { q: 'Can I use the card in several stores?', a: 'Yes. The card works in all your stores, with a manager account for each sales assistant. The number of geolocations and managers depends on the plan.' },
      { q: 'I also sell online. Does it work with that?', a: 'Yes. Through the API, webhooks or Zapier, you can connect your online store to award points automatically; the API is included from the Business plan. You can also issue cards through a widget on your website.' },
      { q: 'My customers pay in cash. Is that a problem?', a: 'No. The card is scanned after payment, whatever the payment method.' },
      { q: 'How much does a loyalty program for a store cost?', a: 'From 390 DH a month, with unlimited cards and push notifications. 14-day free trial with no credit card required.' },
    ],
    related: [
      '/carte-fidelite-cashback',
      '/carte-fidelite-points',
      '/carte-remise-fidelite',
      '/carte-cadeau-numerique',
      '/programme-fidelite/parapharmacie',
    ],
  },

  // 6. Bakeries, pastry shops, msemen and baghrir, viennoiseries
  {
    key: '/programme-fidelite/boulangerie-patisserie',
    slug: '/en/loyalty-program/bakery',
    kind: 'industry',
    keyword: 'bakery loyalty card',
    title: 'Bakery loyalty card in Morocco | TRYB Loyalty',
    description:
      'Bakery loyalty card for bakeries and pastry shops in Morocco: stamps, prepaid packs and free push for Ramadan and Eid, in Apple and Google Wallet. No app.',
    h1: 'Bakery loyalty card for bakeries and pastry shops, with no paper or app',
    intro:
      'A bakery loyalty card has to move as fast as your counter in the morning: one customer, one loaf, a few seconds. TRYB Loyalty puts this card in Apple Wallet and Google Wallet, added by scanning a QR code near the till, with no app to download, and lets you reach your customers for free before Ramadan and Eid.',
    pass: { shop: 'Boulangerie du Quartier', label: 'STAMPS', value: '8 / 10', stamps: 8, color: '#6a3d14' },
    sections: [
      {
        h2: 'Why a digital bakery loyalty card',
        paragraphs: [
          'A bakery is all about frequency: some customers come every day for bread, others at the weekend for pastries, msemen or baghrir for breakfast. They often come because you are on their way. The day another bakery opens around the corner, that habit can change fast.',
          'A paper card gets lost and tells you nothing about your customers. A digital card stays on the phone, updates with every visit and creates a record in your CRM, so you can message your regulars for free.',
          'For a pastry shop, the logic is a little different: visits are less frequent but baskets are bigger, with birthday cakes, platters of Moroccan pastries or orders for celebrations. The card has to reward both kinds of customers.',
        ],
      },
      {
        h2: 'Stamps, multipass or points: the right mechanics',
        paragraphs: [
          'A bakery’s average ticket is small and visits are frequent: the mechanic has to be readable in a second at the counter, by the customer and by the staff.',
          'Set a minimum amount per stamp, otherwise a loaf costing a few dirhams counts as much as an 80 DH order. And start with a single promotion: your team will remember it more easily during the rush.',
        ],
        bullets: [
          'Stamps for bread and pastries: one stamp per purchase from 15 DH, a free pastry or breakfast on the 10th visit.',
          'Multipass for regulars: a pack of 10 prepaid breakfasts, used day after day. The customer pays once and no longer has to look for change.',
          'Rewards (points) for pastry shops: points per dirham spent, redeemable for a box of pastries or a discount on an order.',
          'Gift card for special occasions: an amount to give for a birthday cake, a new baby or a celebration platter.',
          'Coupon for an opening: a free pastry with the first purchase to help people discover your shop.',
        ],
      },
      {
        h2: 'Ramadan and Eid: when the card matters most',
        paragraphs: [
          'Ramadan is often the busiest month for a Moroccan bakery and pastry shop: msemen, harcha, baghrir, chebakia, sellou and bread for ftour, with crowds concentrated in the late afternoon. A manual push notification sent a few days before the month starts can announce your opening hours, your specialties and the option to order in advance. The card also includes your phone number in one tap.',
          'Before Eid al-Fitr, orders for dry cakes, gazelle horns and ghriba pour in. A message sent one to two weeks ahead spreads orders out instead of receiving them all the day before. After the holidays, the automatic reminder 28 days after the last purchase brings back customers who have not returned.',
          'The rest of the year, the geolocated notification within 100 meters reminds passers-by of your morning bake, and the quality control message an hour after purchase tells you how a product or the service was received.',
        ],
      },
      {
        h2: 'At the counter: fast even at peak times',
        paragraphs: [
          'The sales assistant opens the PWA scanner app on the shop phone, scans the card the customer shows and adds a stamp or deducts one unit from the multipass. It takes a few seconds and happens after payment, in cash or by card.',
          'During the morning rush and before ftour, display the sign-up QR code where everyone can see it, so new customers can install the card while they wait their turn. Each employee can have their own manager account, so you can track the stamps each person gives out.',
          'If you have several shops, the same card works everywhere, with a number of geolocations that depends on the plan.',
        ],
      },
      {
        h2: 'What to measure',
        paragraphs: [
          'The dashboard gives you cards installed, stamps given and rewards redeemed in real time. For a bakery, the main question is simple: do your regulars come more often, and do they come back after an absence?',
          'Compare these numbers from one period to the next, for example from one Ramadan to the next, to learn which messages and rewards really work for you.',
        ],
        bullets: [
          'The number of cards installed each week.',
          'How often cardholders visit.',
          'Multipass packs sold and renewed.',
          'Celebration orders received after your Ramadan and Eid notifications.',
        ],
      },
    ],
    steps: [
      { t: 'Create the promotion', d: 'Stamps, multipass or points: set the rule, for example one stamp per purchase from 15 DH and a free pastry on the 10th. Test it in sandbox mode.' },
      { t: 'Customize the card', d: 'Pick one of the 111 templates and add your logo, colors, opening hours, phone number and a link to your Instagram page.' },
      { t: 'Display the QR code', d: 'Print the automatically generated A4 PDF and place it in the window and near the till. Share the install link with your customers on WhatsApp.' },
      { t: 'Scan every visit', d: 'Install the PWA scanner on the counter phone and create a manager account for each employee.' },
    ],
    example: {
      title: 'Example: a bakery and pastry shop in Agadir',
      text: 'Take a neighborhood bakery and pastry shop in Agadir. It launches a stamp card: one stamp per purchase from 15 DH, a free pastry on the 10th, with the QR code at the till and in the window. A week before Ramadan, the manager sends a notification announcing msemen, chebakia and the hours before ftour, with the phone number for orders. Ten days before Eid, a second message invites customers to reserve their pastry platters. She tracks cards installed and stamps given every week.',
    },
    faq: [
      { q: 'What reward should a bakery offer?', a: 'A simple, immediate reward: a free pastry, a specialty loaf or a breakfast on the 10th visit. Set a minimum amount per stamp so the reward stays in line with your margins.' },
      { q: 'Won’t scanning slow down the morning queue?', a: 'The scan takes a few seconds with the phone at the till. New customers can install the card by scanning the QR code while they wait their turn.' },
      { q: 'Will my older customers know how to use it?', a: 'The card is added by scanning a QR code, with no app; after that, they just show the screen at the till. Your team can help them install it the first time.' },
      { q: 'Can I sell prepaid packs?', a: 'Yes, with the multipass card: the customer pays for a pack, for example 10 breakfasts, and each visit deducts one unit. They see the remaining balance in Apple Wallet or Google Wallet.' },
      { q: 'How much does a bakery loyalty card cost?', a: 'From 390 DH a month, unlimited push notifications included. 14-day free trial with no credit card required, and a no-questions-asked refund within 60 days.' },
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
