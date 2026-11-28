import type { LandingPage } from '../types';

// Spanish (neutral, tú form) versions of the pillar page and the 8 card types.
// Same order and same `key` (French slug) as src/data/landing/types-pages.ts.
export const pages: LandingPage[] = [
  // 1. Pillar
  {
    key: '/carte-de-fidelite-digitale',
    slug: '/es/tarjeta-de-fidelidad-digital',
    kind: 'pillar',
    keyword: 'tarjeta de fidelidad digital',
    title: 'Tarjeta de fidelidad digital: guía completa | TRYB Loyalty',
    description: 'Tarjeta de fidelidad digital en Apple Wallet y Google Wallet: cómo funciona, 8 tipos de tarjetas, precios desde 390 DH al mes y cumplimiento de la CNDP.',
    h1: 'Tarjeta de fidelidad digital: la guía para negocios en Marruecos',
    intro: 'Una tarjeta de fidelidad digital, también llamada tarjeta de fidelidad electrónica, sustituye la tarjeta de cartón por un pase guardado en Apple Wallet o Google Wallet. El cliente la añade escaneando un código QR, sin descargar ninguna aplicación, y tú la gestionas desde un panel de control. Esta guía explica cómo funciona, los 8 tipos de tarjetas posibles y cuánto cuesta.',
    pass: { shop: 'Café Atlas', label: 'SELLOS', value: '7 / 10', stamps: 7, color: '#1F3A5F' },
    sections: [
      {
        h2: '¿Qué es una tarjeta de fidelidad digital?',
        paragraphs: [
          'Es la versión digital de la tarjeta que se sella en el mostrador. En lugar de un cartón guardado en la cartera, el cliente lleva un pase en la app Cartera (Wallet) de su iPhone o en Google Wallet en Android. Ese pase muestra tu logotipo, tus colores, el saldo del cliente (sellos, puntos o importe) y un código QR que tu equipo escanea en cada visita.',
          'Se habla indistintamente de tarjeta de fidelidad digital o de tarjeta de fidelidad electrónica: las dos expresiones designan exactamente la misma herramienta. «Digital» es más habitual en el lenguaje del marketing y «electrónica», en textos más formales y en la prensa. Para un comerciante de Casablanca o de Fez, lo importante no es la palabra sino el uso: una tarjeta que el cliente siempre lleva encima, porque vive en su teléfono.',
          'La diferencia con una app de fidelización es importante. Una app obliga al cliente a buscarla en una tienda de aplicaciones, instalarla, crear una cuenta y dejarle espacio en el teléfono. Un pase de Wallet se añade en dos gestos desde el navegador y se apoya en una aplicación que ya está instalada. Para una cafetería de barrio o una parafarmacia, eso suele marcar la diferencia entre un programa al que los clientes se apuntan y uno que ignoran.',
        ],
      },
      {
        h2: 'Cómo funciona una tarjeta en Apple Wallet y Google Wallet',
        paragraphs: [
          'Todo empieza con un código QR. Lo colocas junto a la caja, en el escaparate o en un expositor de mesa, y compartes el mismo enlace de instalación en Instagram, Facebook o WhatsApp. El cliente escanea el código con la cámara del teléfono, rellena un formulario breve que tú has definido (nombre, número de teléfono o fecha de nacimiento, por ejemplo) y añade la tarjeta a su Wallet. Sus datos llegan al instante al CRM integrado.',
          'En cada compra, el cajero abre la app de escáner de TRYB Loyalty, una PWA gratuita que funciona en el navegador de un teléfono o una tableta, sin hardware adicional. Escanea el código QR de la tarjeta y añade un sello, puntos o un importe. La tarjeta se actualiza en el teléfono del cliente en pocos segundos, y una notificación le confirma su nuevo saldo.',
          'El pase se puede modificar después de instalarlo. Si cambias el color, el texto de las condiciones, tu horario o el enlace a tu página de reservas, el cambio aparece en todas las tarjetas ya instaladas, sin volver a emitir nada. La tarjeta también puede incluir tu número de teléfono con enlace para llamar, tus redes sociales y un enlace de ruta que abre la app de mapas del cliente.',
          'Las notificaciones PUSH pasan por el Wallet y aparecen en la pantalla de bloqueo. Son gratuitas e ilimitadas: confirmación después de cada transacción, petición de opinión una hora después de la visita, recordatorio automático 28 días después de la última compra, mensajes de marketing enviados a toda la clientela o a un segmento, y notificación geolocalizada cuando un cliente pasa a menos de 100 metros de tu punto de venta.',
        ],
      },
      {
        h2: 'Por qué sustituye con ventaja al papel y al plástico',
        paragraphs: [
          'La tarjeta de cartón tiene tres defectos que todo comerciante conoce: se pierde, se olvida en casa y se completa con un sello comprado en una papelería. El cliente que la pierde con ocho sellos de diez se va frustrado, y tú no tienes forma de saber cuántas tarjetas circulan ni quiénes son sus titulares.',
          'La tarjeta de plástico resuelve parte del problema, pero imprimirla sale caro, exige tener stock y acaba en el fondo de un cajón, porque nadie lleva diez tarjetas de tiendas en la cartera. Con un pase digital, el número de tarjetas emitidas es ilimitado y cada tarjeta está vinculada a un cliente identificado, al que puedes volver a contactar.',
          'El verdadero cambio está en la relación. Una tarjeta de papel nunca le habla a tu cliente. Una tarjeta digital te permite anunciarle un producto nuevo, recordarle que su recompensa le espera o reactivarlo cuando deja de venir, sin pagar SMS. Las estadísticas integradas muestran cuántas tarjetas están instaladas, cuántas recompensas se han entregado y qué clientes no han vuelto.',
        ],
        bullets: [
          'Ninguna tarjeta perdida ni olvidada: está en el teléfono',
          'Ningún sello falsificado: cada sello pasa por el escáner y una cuenta de gestor',
          'Nada que imprimir: tarjetas ilimitadas en todos los planes',
          'Un contacto directo y gratuito con cada titular de tarjeta',
          'Control de duplicados: un cliente, una tarjeta por promoción',
        ],
      },
      {
        h2: 'Las tarjetas que premian la frecuencia de visita',
        paragraphs: [
          'La tarjeta de sellos es la más fácil de entender: una compra, un sello y una recompensa al completar la serie, por ejemplo el 11.º café gratis después de 10 compras. Encaja con compras repetidas y de poco importe, en cafeterías, snacks, panaderías, tintorerías o lavaderos de coches. Tú eliges el número de casillas y la imagen de los sellos, incluido tu propio pictograma.',
          'La tarjeta de bono sirve para vender servicios por paquetes: 10 sesiones de hammam, 5 cortes en la barbería, 4 lavados de coche. El cliente paga el bono, la tarjeta muestra las sesiones que le quedan y tu equipo descuenta una en cada visita. Asegura ingresos por adelantado y le da al cliente un motivo claro para volver.',
          'El multipass funciona con sellos prepagados. El cliente compra un paquete, por ejemplo 10 zumos naturales o 10 desayunos, y lo va consumiendo visita tras visita. A diferencia de la tarjeta de sellos, el consumo ya está pagado: es una herramienta de tesorería tanto como de fidelización, útil en los negocios donde el cliente pasa casi todos los días.',
          'La tarjeta de puntos, llamada tarjeta Recompensas en TRYB Loyalty, otorga puntos según el importe gastado, por ejemplo 1 punto por dírham. Los puntos se canjean por recompensas de valor creciente que tú defines. Encaja cuando las compras varían mucho de un cliente a otro, como en una parafarmacia, una tienda gourmet o una boutique.',
        ],
      },
      {
        h2: 'Las tarjetas que premian el gasto o atraen nuevos clientes',
        paragraphs: [
          'La tarjeta cashback abona en la tarjeta del cliente un porcentaje de cada compra, por ejemplo un 5 %, en forma de saldo en dírhams para usar en una próxima visita. El cliente ve un importe concreto en lugar de una cifra de puntos abstracta, lo que la hace fácil de entender en supermercados de barrio, tiendas de ropa u ópticas.',
          'La tarjeta de descuento aplica un porcentaje de rebaja que sube por niveles: un 5 % al principio y después un 7 % y un 10 % a medida que el cliente acumula compras, por ejemplo. Premia de forma visible a los mejores clientes y encaja en los negocios que ya hacían descuentos a mano a sus habituales, como ferreterías o tiendas de recambios de coche.',
          'El cupón digital sirve para que alguien venga por primera vez. Difundes un enlace o un código QR con una oferta de bienvenida, como un descuento en el primer tratamiento, y el cupón se usa una sola vez en caja. Los datos del nuevo cliente entran en tu CRM, lo que te permite ofrecerle después una tarjeta de fidelidad clásica.',
          'La tarjeta regalo digital, o cheque regalo, se vende como un vale de compra: el cliente paga un importe, por ejemplo 500 DH, y la tarjeta muestra el saldo disponible. En cada uso, el cajero descuenta lo gastado. Genera ventas para el Aid, los cumpleaños o las bodas, sin vales de papel que imprimir.',
        ],
      },
      {
        h2: '¿Cuánto cuesta una tarjeta de fidelidad digital y qué dice la CNDP?',
        paragraphs: [
          'En TRYB Loyalty, los planes empiezan en 390 DH al mes sin impuestos con el plan Start, con facturación anual. Incluye una promoción (un tipo de tarjeta), un punto de venta geolocalizado, una cuenta de gestor, tarjetas ilimitadas y notificaciones PUSH ilimitadas. Los planes Grow, Business y Franchise añaden promociones, puntos de venta y cuentas de gestor, además del programa de recomendación, la automatización PUSH y la API.',
          'No hay coste por tarjeta ni coste por notificación. El único gasto variable posible son los SMS, que se ofrecen como opción de pago si quieres difundir tu enlace por esa vía. Puedes probar cualquier plan durante 14 días sin tarjeta bancaria y, después, disfrutar de un reembolso sin justificación durante 60 días.',
          'Una tarjeta de fidelidad digital recoge datos personales: nombre, teléfono y, a veces, fecha de nacimiento. En Marruecos, este tratamiento se rige por la ley 09-08, bajo el control de la CNDP. TRYB Loyalty cumple con la CNDP con el número D-GC-400/2023, y también con el RGPD para tus clientes europeos. Por tu parte, pide en el formulario solo los datos que realmente necesites.',
        ],
      },
    ],
    steps: [
      { t: 'Elige el tipo de tarjeta', d: 'Parte de tu objetivo: que vuelvan más a menudo (sellos, puntos), aumentar el ticket (cashback, descuento), vender por adelantado (bono, multipass, cheque regalo) o atraer nuevos clientes (cupón).' },
      { t: 'Crea el diseño', d: 'Elige una de las 111 plantillas o empieza con una tarjeta en blanco en el creador. Añade tu logotipo, tus colores, las reglas de la promoción y tus datos de contacto. El modo Sandbox te permite probarlo todo antes del lanzamiento.' },
      { t: 'Imprime y comparte el código QR', d: 'La plataforma genera un PDF A4 con el código QR, las reglas y las instrucciones de instalación. Colócalo en la caja y comparte el enlace en tus redes sociales o por WhatsApp.' },
      { t: 'Escanea en cada visita', d: 'Instala la app de escáner PWA en el teléfono de cada vendedor. Basta un escaneo para añadir sellos, puntos o un importe, y cada gestor tiene su propia cuenta para llevar una contabilidad separada.' },
    ],
    example: {
      title: 'Ejemplo: una cafetería de barrio en Rabat que deja el cartón',
      text: 'Una cafetería de Agdal reparte desde hace años tarjetas de cartón para sellar: «10 cafés comprados, el 11.º gratis». El encargado crea la misma promoción como tarjeta de sellos digital a partir de una plantilla, coloca el PDF A4 en la barra y comparte el enlace en la página de Instagram del local. Los clientes habituales escanean el código QR mientras esperan su pedido, y el camarero añade el sello desde el escáner instalado en su teléfono. A quienes llegan con un cartón a medio completar, les traslada los sellos ya conseguidos en el primer escaneo. El lunes por la mañana, el encargado envía una notificación para anunciar el nuevo menú de desayunos, y el recordatorio automático reactiva a los clientes que no han pasado en 28 días.',
    },
    faq: [
      { q: '¿Mis clientes tienen que descargar una aplicación?', a: 'No. La tarjeta se añade a Apple Wallet en iPhone o a Google Wallet en Android, dos aplicaciones que ya vienen en la mayoría de los teléfonos. El cliente escanea el código QR, rellena el formulario y guarda la tarjeta. No tiene que crear ninguna cuenta ni recordar ninguna contraseña.' },
      { q: '¿Hace falta un equipo especial para escanear las tarjetas?', a: 'No. La app de escáner es una PWA gratuita que se abre en el navegador de un smartphone o una tableta. También puedes conectar TRYB Loyalty a tu caja o a tu tienda online mediante la API, los webhooks o Zapier, para que los sellos y los puntos se sumen con cada venta.' },
      { q: '¿Cuánto cuesta una tarjeta de fidelidad digital en Marruecos?', a: 'Con TRYB Loyalty, desde 390 DH al mes sin impuestos (plan Start, con facturación anual), con tarjetas y notificaciones PUSH ilimitadas. La prueba es gratuita durante 14 días sin tarjeta bancaria, y puedes pedir un reembolso sin justificación durante 60 días.' },
      { q: '¿Se pueden ofrecer varios tipos de tarjetas a la vez?', a: 'Sí, según el plan: Start incluye una promoción, Grow tres, Business diez y Franchise más de diez. Un salón puede, por ejemplo, combinar una tarjeta de sellos para los peinados y una tarjeta regalo para las fiestas.' },
      { q: '¿Están protegidos los datos de mis clientes?', a: 'TRYB Loyalty cumple con la ley 09-08 y con la CNDP (n.º D-GC-400/2023), así como con el RGPD. Al suscribirte, firmas con TRYB Loyalty un acuerdo de tratamiento de datos, y el control de duplicados mantiene limpia tu base de clientes.' },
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

  // 2. Sellos
  {
    key: '/carte-fidelite-tampons',
    slug: '/es/tarjeta-de-sellos',
    kind: 'type',
    keyword: 'tarjeta de sellos',
    title: 'Tarjeta de sellos digital en Marruecos | TRYB Loyalty',
    description: 'Crea una tarjeta de sellos digital en Apple Wallet y Google Wallet: 10 compras y la 11.ª gratis, sello añadido con un escaneo y recordatorios PUSH gratuitos.',
    h1: 'Tarjeta de sellos digital para tu negocio',
    intro: 'La tarjeta de sellos es el programa de fidelidad que mejor conocen los clientes: cada compra suma un sello y, al completar la serie, se consigue una recompensa. En versión digital, se instala en Apple Wallet o Google Wallet escaneando un código QR, y el sello se añade con un escaneo en caja.',
    pass: { shop: 'Café Chellah', label: 'SELLOS', value: '5 / 10', stamps: 5, color: '#5B2333' },
    sections: [
      {
        h2: 'Cómo funciona la tarjeta de sellos',
        paragraphs: [
          'El mecanismo cabe en una frase: compra un número determinado de veces y recibe una recompensa. «9 cafés comprados, el 10.º gratis», «6 bocadillos, una bebida gratis», «8 peinados, el 9.º gratis». El cliente entiende la regla sin explicaciones, por eso es el punto de partida ideal para un primer programa de fidelización.',
          'La tarjeta de sellos premia la frecuencia, no el importe. Por eso encaja con compras habituales cuyo precio varía poco: el café y el msemen de la mañana, el zumo natural, el pan, la tintorería, el lavado del coche. Cuando las compras son muy distintas de un cliente a otro, una tarjeta de puntos o una tarjeta cashback suele ser más justa.',
          'En el pase, el cliente ve sus sellos igual que en un cartón, casilla por casilla. Tú eliges cuántos sellos hacen falta y la imagen que se muestra: una taza, un cruasán, unas tijeras o tu logotipo.',
        ],
      },
      {
        h2: 'Por qué pasar del cartón al sello digital',
        paragraphs: [
          'El cartón sellado tiene un coste oculto. Las tarjetas perdidas obligan a empezar de cero, los clientes olvidan la suya y se van sin sello, y algunos completan la serie con un sello que se parece al tuyo. El comerciante, por su parte, nunca sabe cuántas recompensas hay en circulación.',
          'Con la tarjeta digital, un sello solo existe si se ha añadido desde la app de escáner con una cuenta de gestor. Cada sello queda registrado con el empleado que lo puso, lo que permite seguir la actividad de cada punto de venta y evitar los sellos de favor.',
          'El cliente, por su lado, ya no tiene que guardar nada. La tarjeta está en su teléfono, junto a su tarjeta de embarque o su billete de tren, y en todo momento ve cuántos sellos le faltan.',
        ],
      },
      {
        h2: 'Cómo configurar bien tu tarjeta de sellos',
        paragraphs: [
          'El número de sellos determina el esfuerzo que pides. Una serie corta (5 o 6) motiva rápido pero sale más cara en recompensas; una serie larga (10 o 12) protege tu margen pero desanima a los clientes ocasionales. Una referencia útil: un cliente habitual debe poder llegar a la recompensa en unas pocas semanas.',
          'Elige una recompensa que el cliente desee y que a ti te cueste poco: un producto de tu carta mejor que un descuento, como un café, un pastel o un tratamiento corto. Escribe la regla con claridad en las condiciones de la tarjeta, incluido lo que cuenta como compra.',
          'Algunos comerciantes regalan un primer sello al registrarse, en el primer escaneo, para que la serie parezca ya empezada. La tarjeta se puede modificar después del lanzamiento: si una regla no funciona, la ajustas sin volver a emitir las tarjetas.',
        ],
        bullets: [
          'Número de sellos: entre 6 y 12 según la frecuencia de visita',
          'Recompensa: un producto de tu carta mejor que un descuento',
          'Condiciones: qué cuenta como compra, importe mínimo si lo hay, validez',
          'Imagen del sello: tu logotipo o un pictograma relacionado con tu oficio',
        ],
      },
      {
        h2: 'Las notificaciones que hacen volver',
        paragraphs: [
          'Una vez instalada la tarjeta, cada sello lanza una notificación PUSH automática que le dice al cliente cómo va. Cuando solo le faltan uno o dos sellos, tiene un motivo concreto para volver a tu local en lugar de ir al de al lado.',
          'El recordatorio automático se envía 28 días después de la última compra, y la notificación geolocalizada aparece cuando el titular de la tarjeta pasa a menos de 100 metros de tu negocio. Para un snack cerca de una estación o de una facultad, es un recordatorio en el momento justo, sin coste de SMS.',
          'También puedes enviar un mensaje manual a todos tus clientes o a un segmento, por ejemplo para anunciar sello doble en las horas flojas de la tarde o en las noches de Ramadán.',
        ],
      },
      {
        h2: '¿Para qué negocios en Marruecos?',
        paragraphs: [
          'Las cafeterías, salones de té y snacks son los usuarios naturales de la tarjeta de sellos, de Tánger a Agadir. Las panaderías y pastelerías la usan para el pan de la mañana o la bollería, las barberías para los cortes, las tintorerías para las camisas y los lavaderos para los coches.',
          'También funciona en servicios que se pagan por visita, como un gimnasio sin cuota o un centro de bienestar, siempre que cada visita tenga un valor parecido. Para vender sesiones por adelantado, es mejor la tarjeta de bono o el multipass.',
        ],
      },
    ],
    steps: [
      { t: 'Crea una promoción de sellos', d: 'En tu panel de control, elige el tipo Sellos, fija el número de sellos y la recompensa, y redacta las condiciones.' },
      { t: 'Personaliza la tarjeta', d: 'Parte de una de las 111 plantillas, añade tu logotipo, tus colores y la imagen del sello, y después tu dirección, tu teléfono y tus redes sociales.' },
      { t: 'Coloca el código QR en la caja', d: 'Descarga el PDF A4 generado automáticamente y colócalo junto a la caja. Comparte también el enlace de instalación en tus redes.' },
      { t: 'Sella con el escáner', d: 'Abre la app de escáner PWA, escanea la tarjeta del cliente y añade un sello. Cuando la serie esté completa, entrega la recompensa desde la misma pantalla.' },
    ],
    example: {
      title: 'Ejemplo: un snack cerca de la estación de Tánger',
      text: 'Un snack que sirve sobre todo bocadillos y zumos a viajeros y a empleados del barrio lanza una tarjeta «8 bocadillos comprados, el 9.º gratis». El código QR está pegado en el mostrador e impreso en las bolsas. Por la noche, el encargado ve en las estadísticas cuántas tarjetas se han instalado y cuántos sellos se han añadido en el día. En las semanas más tranquilas, envía un mensaje a los titulares de la tarjeta para anunciar un sello extra en los pedidos hechos antes del mediodía, y la notificación geolocalizada recuerda la oferta a los clientes que pasan por delante del escaparate.',
    },
    faq: [
      { q: '¿Cuántos sellos debe tener una tarjeta de fidelidad?', a: 'No hay una cifra ideal, pero la mayoría de los negocios eligen entre 6 y 12. Calcula cuántas visitas hace un cliente habitual en un mes: la recompensa tiene que ser alcanzable sin volverse automática. Puedes ajustar el número después del lanzamiento.' },
      { q: '¿Un cliente puede hacer trampa con una tarjeta de sellos digital?', a: 'Es mucho más difícil que con un cartón. Los sellos solo se pueden añadir desde la app de escáner, con una cuenta de gestor identificada, y el control de duplicados impide que un mismo cliente instale varias tarjetas para la misma promoción.' },
      { q: '¿Qué pasa cuando la tarjeta está completa?', a: 'El cliente enseña su tarjeta, el cajero la escanea y entrega la recompensa. Después empieza una nueva serie, y el cliente recibe una notificación que confirma la operación.' },
      { q: '¿Se pueden recuperar los sellos de las antiguas tarjetas de papel?', a: 'Sí. En el primer escaneo, el cajero puede añadir los sellos que el cliente ya tenía en su cartón. Es una buena manera de convencer a los habituales de pasarse a lo digital sin perder lo que habían acumulado.' },
      { q: '¿La tarjeta de sellos funciona en iPhone y Android?', a: 'Sí. Se añade a Apple Wallet en iPhone y a Google Wallet en Android, y el cliente no tiene que descargar ninguna aplicación.' },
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
    slug: '/es/tarjeta-cashback',
    kind: 'type',
    keyword: 'tarjeta cashback Marruecos',
    title: 'Tarjeta cashback en Marruecos | TRYB Loyalty',
    description: 'Tarjeta cashback en Marruecos: devuelve un porcentaje de cada compra en dírhams para gastar en la próxima visita. En Apple y Google Wallet, sin app.',
    h1: 'Tarjeta cashback en Marruecos: devuelve una parte de cada compra',
    intro: 'Una tarjeta cashback abona al cliente un porcentaje de lo que gasta, en dírhams, en una tarjeta guardada en Apple Wallet o Google Wallet. Ese saldo se gasta en una próxima visita a tu negocio. En Marruecos, es una alternativa clara a los descuentos que se hacen caso por caso, para los negocios cuyas compras varían.',
    pass: { shop: 'Épicerie du Coin', label: 'CASHBACK', value: '74,50 DH', color: '#0F5132' },
    sections: [
      {
        h2: 'Cómo funciona una tarjeta cashback',
        paragraphs: [
          'En cada paso por caja, el vendedor escanea la tarjeta del cliente e introduce el importe de la compra. El cashback se calcula según el porcentaje que hayas fijado, por ejemplo un 5 %, y se suma al saldo que muestra la tarjeta. Por una compra de 300 DH, el cliente ve cómo se añaden 15 DH a su tarjeta pocos segundos después.',
          'En una visita posterior, el cliente puede usar todo o parte de ese saldo para pagar. El vendedor descuenta lo usado desde el escáner y la tarjeta muestra el nuevo saldo. El dinero nunca sale de tu negocio: el cashback solo se puede gastar en tu local.',
          'El cliente lo sigue todo desde su teléfono: saldo disponible, última operación y condiciones de uso. Una notificación PUSH le confirma cada abono y cada uso.',
        ],
      },
      {
        h2: 'Cashback o descuento inmediato: ¿qué diferencia hay para tu margen?',
        paragraphs: [
          'Un descuento del 5 % en caja se pierde en cuanto se aplica, vuelva el cliente o no. Un cashback del 5 % solo se consume si el cliente vuelve a comprarte. Con el mismo porcentaje anunciado, crea un motivo para volver en lugar de premiar una compra ya hecha.',
          'El saldo también influye en la visita siguiente. Un cliente que tiene 40 DH en su tarjeta suele usarlos para completar una nueva compra, y el saldo funciona como un vale de compra personal que crece con cada visita.',
          'Por último, el dírham lo entiende todo el mundo. Mientras que un saldo de puntos obliga a hacer cuentas, un saldo de 74,50 DH se entiende al instante, lo que hace que la tarjeta cashback sea fácil de presentar en el mostrador.',
        ],
      },
      {
        h2: '¿Qué porcentaje de cashback elegir?',
        paragraphs: [
          'El porcentaje depende de tu margen bruto. Un supermercado de barrio que trabaja con márgenes ajustados se quedará entre el 1 y el 3 %; una tienda de ropa o una óptica puede llegar al 5 o al 10 %. Regla de prudencia: el cashback no debe superar lo que estarías dispuesto a descontarle a un cliente habitual.',
          'Indica en las condiciones de la tarjeta cómo se usa el saldo: importe mínimo de compra, productos excluidos como los artículos ya en promoción o las recargas telefónicas, y periodo de validez. Una regla clara evita discusiones en caja.',
          'Las condiciones se pueden cambiar desde el panel de control, y la tarjeta se actualiza en todos los teléfonos sin volver a emitirla. Prueba primero tu configuración en modo Sandbox, antes de presentarla a tus clientes.',
        ],
        bullets: [
          'Supermercado de barrio, ultramarinos: del 1 al 3 %',
          'Tienda de ropa, zapatería: del 3 al 7 %',
          'Óptica, perfumería, decoración: del 5 al 10 %',
          'Restaurante: un 5 % para empezar',
        ],
      },
      {
        h2: 'Tarjeta cashback en Marruecos: los negocios donde funciona',
        paragraphs: [
          'El cashback encaja en los negocios donde el importe de la compra cambia de una visita a otra: tiendas de ultramarinos y supermercados de barrio, tiendas de ropa en Casablanca o Marrakech, zapaterías, perfumerías, ópticas y restaurantes con cuentas variables. En estos negocios, una tarjeta de sellos premiaría igual una compra de 20 DH que una de 800 DH.',
          'Encaja menos en compras de ticket único y repetitivo, como el café de la mañana, donde la tarjeta de sellos sigue siendo más sencilla. En cambio, se combina bien con un cupón de bienvenida para atraer nuevos clientes, o con una tarjeta regalo para las temporadas de fiestas.',
        ],
      },
      {
        h2: 'Dinamiza la tarjeta con las notificaciones PUSH',
        paragraphs: [
          'Un saldo de cashback olvidado es una oportunidad perdida. El recordatorio automático, enviado 28 días después de la última compra, puede recordarle al cliente que tiene un importe esperándole en tu tienda. Las notificaciones son gratuitas e ilimitadas, sea cual sea el tamaño de tu base de clientes.',
          'Gracias a la segmentación del CRM, también puedes escribir a un grupo concreto, por ejemplo a los clientes que no han venido en dos meses, para anunciarles mercancía nueva o las rebajas de fin de temporada.',
        ],
      },
    ],
    steps: [
      { t: 'Fija el porcentaje y las reglas', d: 'Crea una promoción de tipo Cashback, elige el porcentaje que se abona y redacta las condiciones de uso del saldo.' },
      { t: 'Viste la tarjeta con tus colores', d: 'Elige una de las 111 plantillas, añade tu logotipo y tus datos de contacto, y prueba el recorrido completo en modo Sandbox.' },
      { t: 'Equipa a tu equipo con el escáner', d: 'Crea una cuenta de gestor para cada vendedor en la app de escáner PWA. Cada uno introduce el importe de las compras y descuenta el saldo usado, con su propio historial.' },
      { t: 'Lánzala en caja y online', d: 'Coloca el PDF A4 con el código QR junto al terminal de pago y comparte el enlace de instalación en Instagram, Facebook o WhatsApp.' },
    ],
    example: {
      title: 'Ejemplo: una tienda de ropa en Casablanca',
      text: 'Una tienda de Maârif que hacía descuentos caso por caso a sus clientas habituales sustituye esa costumbre por una tarjeta cashback del 5 %. Cada compra de 600 DH abona 30 DH en la tarjeta. La dependienta explica la regla en el momento del pago y propone escanear el código QR colocado junto al terminal. Cuando llega la nueva colección, la encargada envía una notificación a las titulares de la tarjeta para presentar los nuevos modelos y recordarles que pueden usar su saldo para comprarlos.',
    },
    faq: [
      { q: '¿El cashback es dinero real para el cliente?', a: 'Es un saldo en dírhams que solo se puede usar en tu negocio, como un vale. No se puede retirar en efectivo ni gastar en otro sitio. Indícalo en las condiciones de la tarjeta para evitar confusiones.' },
      { q: '¿Qué porcentaje de cashback ofrecer en Marruecos?', a: 'Entre el 1 y el 10 % según tus márgenes. Con márgenes de alimentación, mejor quedarse por debajo del 3 %; una tienda o una óptica puede ir más arriba. Empieza con prudencia: es más fácil subir un porcentaje que bajarlo.' },
      { q: '¿Cómo registra el cajero una compra?', a: 'Abre la app de escáner en su teléfono, escanea el código QR de la tarjeta e introduce el importe. El cashback se calcula y se abona automáticamente. Con la API, los webhooks o Zapier, la operación también puede salir de tu programa de caja.' },
      { q: '¿Se puede combinar el cashback con una tarjeta de sellos?', a: 'Sí, si tu plan incluye varias promociones: tres con Grow y diez con Business. El cliente instala entonces dos tarjetas distintas en su Wallet. Aun así, una sola tarjeta bien explicada es más fácil de presentar en el mostrador.' },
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

  // 4. Bono (abonnement)
  {
    key: '/carte-abonnement-fidelite',
    slug: '/es/tarjeta-de-bono',
    kind: 'type',
    keyword: 'tarjeta de bono',
    title: 'Tarjeta de bono digital para negocios | TRYB Loyalty',
    description: 'Vende bonos de sesiones con una tarjeta de bono digital: 10 sesiones, 5 cortes, 4 lavados. Las sesiones que quedan se ven en Apple Wallet y Google Wallet.',
    h1: 'Tarjeta de bono digital: vende tus sesiones por adelantado',
    intro: 'Una tarjeta de bono te permite vender tus servicios por paquetes, 10 sesiones de hammam, 5 cortes o 4 lavados, y mostrar las sesiones restantes en el teléfono del cliente. El cliente paga una vez y cada visita se descuenta con un escaneo, sin cuadernos ni registros que llevar.',
    pass: { shop: 'Hammam Nour', label: 'BONO', value: '3 / 5', color: '#3D2C8D' },
    sections: [
      {
        h2: 'Qué es una tarjeta de bono',
        paragraphs: [
          'Muchos negocios de servicios ya venden bonos: el gimnasio que ofrece 12 sesiones, la esteticista que vende un pack de 6 depilaciones, el lavadero que propone 4 lavados a precio reducido. La dificultad rara vez es la venta, sino el seguimiento: un cuaderno en el mostrador, una ficha de cartón, nombres en un registro que se pierden o no cuadran.',
          'La tarjeta de bono digital resuelve ese seguimiento. Se instala en Apple Wallet o Google Wallet, lleva el nombre del bono comprado y muestra el número de sesiones restantes. En cada visita, tu equipo escanea la tarjeta y descuenta una sesión. El cliente y tú veis la misma información, en el mismo momento.',
          'A diferencia de una tarjeta de sellos, que premia después, la tarjeta de bono se paga por adelantado. Sirve primero para cobrar y comprometer al cliente durante varias visitas; la fidelidad nace de ese compromiso.',
        ],
      },
      {
        h2: 'Por qué vender sesiones por adelantado',
        paragraphs: [
          'Para el negocio, un bono vendido es un ingreso cobrado antes de prestar el servicio. Para un hammam o una peluquería de Rabat o de Fez, eso significa una tesorería más regular y días más previsibles, también fuera de las temporadas de fiestas.',
          'Para el cliente, el bono es un compromiso suave: como ya ha pagado, vuelve. El bono también se vende de forma natural en el mostrador, porque se presenta como un precio por sesión más ventajoso que la sesión suelta.',
          'El formato digital añade una transparencia que da confianza. El cliente ya no tiene que preguntarse si le quedan dos o tres sesiones, ni consultarlo en recepción: la cifra está en su teléfono y se actualiza en cada visita.',
        ],
      },
      {
        h2: 'Cómo crear un bono que se venda',
        paragraphs: [
          'Un buen bono sigue el ritmo natural del cliente. Un corte cada dos o tres semanas da un bono de 5 cortes para unos meses; un hammam semanal da una tarjeta de 10 sesiones; un lavado de coche mensual da un bono de 4 o 6.',
          'Indica en la tarjeta qué cubre cada sesión, la validez del bono y las condiciones para aplazar sesiones. Esta información se puede cambiar en cualquier momento y aparece al instante en las tarjetas ya instaladas.',
          'El precio de un bono suele incluir una ventaja frente a la sesión suelta, por ejemplo 10 sesiones al precio de 8 o 9. La ventaja tiene que verse sin malvender el servicio: lo que hace vender el bono es la comodidad y la regularidad, más que el descuento.',
        ],
        bullets: [
          'Hammam y spa: 5 o 10 entradas, con o sin exfoliación',
          'Barbería y peluquería: 5 cortes o 5 peinados',
          'Gimnasio, yoga, baile: de 8 a 12 sesiones',
          'Lavado de coches, tintorería: de 4 a 6 servicios',
          'Clases y talleres: 10 clases de idiomas, de música o de refuerzo escolar',
        ],
      },
      {
        h2: 'El seguimiento diario de una tarjeta de bono',
        paragraphs: [
          'En recepción, el recepcionista abre la app de escáner PWA en un teléfono o una tableta, escanea la tarjeta del cliente y descuenta una sesión. No hay que comprar hardware ni instalar software. Cada empleado tiene su propia cuenta de gestor, así sabes quién ha registrado cada operación.',
          'El cliente recibe una notificación PUSH después de cada visita con el número de sesiones restantes. Cuando el bono está a punto de terminarse, es el momento de proponerle que lo renueve, en el mostrador o con un mensaje enviado a ese segmento de clientes desde el CRM.',
        ],
      },
      {
        h2: 'Bono, multipass o sellos: ¿cuál elegir?',
        paragraphs: [
          'Las tres tarjetas se parecen en pantalla, pero responden a necesidades distintas. La tarjeta de sellos premia visitas que se pagan una a una. El multipass es un talonario de sellos prepagados, pensado para compras habituales como cafés o zumos. La tarjeta de bono está pensada para servicios, a menudo con cita previa o por sesión.',
          'Si tu cliente paga en cada visita, elige los sellos. Si compra por adelantado una serie de servicios, elige el bono. Si dudas, un plan con varias promociones te permite ofrecer las dos y ver cuál adoptan tus clientes.',
        ],
      },
    ],
    steps: [
      { t: 'Define el bono', d: 'Crea una promoción de tipo Bono, indica el número de sesiones incluidas y redacta las condiciones: servicio cubierto, validez y aplazamiento.' },
      { t: 'Crea la tarjeta', d: 'Elige una plantilla o diseña la tarjeta en el creador: logotipo, colores, enlace de reserva online y número de teléfono con enlace para llamar.' },
      { t: 'Entrega la tarjeta al vender el bono', d: 'Cuando el cliente paga su bono, escanea el código QR de la recepción e instala la tarjeta. También puedes importar a tus clientes con bono actuales y emitirles tarjetas en pocos minutos.' },
      { t: 'Descuenta una sesión en cada visita', d: 'Escanea la tarjeta con la app de escáner PWA. El saldo se actualiza en el teléfono del cliente y en tus estadísticas.' },
    ],
    example: {
      title: 'Ejemplo: un hammam de barrio en Fez',
      text: 'Un hammam que vendía talonarios de 10 entradas sellados a mano se pasa a la tarjeta de bono. Al comprar el bono, la cajera invita a la clienta a escanear el código QR de la entrada, y la tarjeta «Bono 10 hammams» aparece en su Wallet. En cada visita, se descuenta una entrada con un escaneo. El encargado añade en la descripción de la tarjeta el horario reservado a mujeres y a hombres, que cambia durante el Ramadán sin reimprimir nada.',
    },
    faq: [
      { q: '¿Qué diferencia hay entre una tarjeta de bono y una tarjeta de fidelidad?', a: 'Una tarjeta de fidelidad premia compras ya hechas; una tarjeta de bono controla servicios ya pagados. Las dos se instalan igual en Apple Wallet o Google Wallet y permiten enviar notificaciones PUSH gratuitas a sus titulares.' },
      { q: '¿El pago del bono pasa por TRYB Loyalty?', a: 'No, TRYB Loyalty no cobra ningún dinero. Tu cliente paga el bono en tu caja, en efectivo o con tarjeta bancaria, o en tu web con tu propia pasarela de pago. Después, la tarjeta de bono sirve para seguir las sesiones restantes y mostrarlas en su teléfono.' },
      { q: '¿Se pueden ofrecer varios bonos distintos?', a: 'Sí. Cada bono puede ser una promoción distinta, dentro del límite de tu plan: una con Start, tres con Grow y diez con Business. Un salón puede ofrecer así un bono de cortes y un bono de tratamientos.' },
      { q: '¿Cómo se corrige una sesión descontada por error?', a: 'La sesión se puede devolver al momento desde la app de escáner. Cada operación está asociada a la cuenta de gestor que la hizo, así puedes encontrar el origen de un error.' },
      { q: '¿La tarjeta de bono sirve para un gimnasio?', a: 'Sí, para los bonos por sesión o las tarjetas de 10 o 20 entradas. La recepción escanea la tarjeta a la llegada, y el recordatorio automático reactiva a los socios que no han venido en 28 días.' },
    ],
    related: [
      '/carte-de-fidelite-digitale',
      '/carte-multipass',
      '/carte-fidelite-tampons',
      '/programme-fidelite/salon-beaute-barbier',
      '/programme-fidelite/salle-de-sport',
    ],
  },

  // 5. Puntos (Recompensas)
  {
    key: '/carte-fidelite-points',
    slug: '/es/tarjeta-de-puntos',
    kind: 'type',
    keyword: 'tarjeta de puntos',
    title: 'Tarjeta de puntos digital en Marruecos | TRYB Loyalty',
    description: 'Crea una tarjeta de puntos: puntos por cada dírham gastado, canjeables por recompensas, en Apple Wallet y Google Wallet, sin que el cliente descargue una app.',
    h1: 'Tarjeta de puntos: recompensas por cada dírham gastado',
    intro: 'La tarjeta de puntos da al cliente puntos proporcionales a sus compras, que canjea por las recompensas que tú elijas. En TRYB Loyalty es la tarjeta Recompensas: se guarda en Apple Wallet o Google Wallet y muestra el saldo de puntos en tiempo real.',
    pass: { shop: 'Parapharmacie Anfa', label: 'PUNTOS', value: '1.240 pts', color: '#7A3E00' },
    sections: [
      {
        h2: 'Cómo funciona una tarjeta de puntos',
        paragraphs: [
          'Fijas una escala, por ejemplo 1 punto por cada dírham gastado, o 1 punto por cada 10 DH si tus tickets son altos. En cada visita, el cajero escanea la tarjeta, introduce el importe de la compra y los puntos correspondientes se suman al saldo que el cliente ve en su teléfono.',
          'Después defines una lista de recompensas en distintos niveles: un pequeño regalo a los 200 puntos, un producto de cuidado a los 500 puntos, un servicio completo a los 1.000 puntos. El cliente elige cuándo canjear sus puntos, y el cajero los descuenta con un escaneo al entregar la recompensa.',
          'Este sistema le deja elegir al cliente: gastar pronto en una recompensa pequeña o acumular para una mejor. Eso es lo que la distingue de la tarjeta de sellos, donde la recompensa es única y está fijada de antemano.',
        ],
      },
      {
        h2: 'Puntos, sellos o cashback: ¿cuándo elegir los puntos?',
        paragraphs: [
          'La tarjeta de puntos está pensada para los negocios cuyas compras varían mucho. En una parafarmacia de Rabat, un cliente puede comprar una crema de 90 DH un día y una rutina completa de 900 DH al mes siguiente. Los puntos premian las dos compras en su justa medida, algo que un sello no permite.',
          'Frente al cashback, los puntos tienen una ventaja: la recompensa no es un importe en dírhams, sino un producto o un servicio. Puedes elegir recompensas con un alto valor percibido para el cliente y un coste real menor para ti, como una muestra de marca, un tratamiento corto o un accesorio.',
          'A cambio, los puntos requieren algo más de explicación. Muestra con claridad en la tarjeta cuánto vale un punto y la lista de recompensas, para que el cliente sepa siempre qué representa su saldo.',
        ],
      },
      {
        h2: 'Cómo crear un catálogo de recompensas',
        paragraphs: [
          'Empieza con tres o cuatro niveles. El primero debe poder alcanzarse en dos o tres visitas, para que un cliente nuevo disfrute pronto del programa. El último debe ser un verdadero objetivo para tus mejores clientes.',
          'Calcula el coste de cada recompensa como porcentaje de las compras necesarias para conseguirla. Si 1.000 puntos equivalen a 1.000 DH de compras y la recompensa te cuesta 50 DH, ese nivel te supone un 5 % de lo que factura ese cliente. Este cálculo te permite comparar tus niveles entre sí.',
          'Varía el tipo de recompensas: productos, servicios, regalo de cumpleaños, acceso anticipado a una nueva gama. El catálogo puede cambiar en cualquier momento, y la descripción de la tarjeta se actualiza en todos los teléfonos.',
        ],
        bullets: [
          '200 puntos: una muestra o una bebida gratis',
          '500 puntos: un producto de la gama o un tratamiento exprés',
          '1.000 puntos: un estuche, un servicio completo o un vale de 100 DH',
          'Puntos extra: puntos adicionales en un producto que quieras destacar',
        ],
      },
      {
        h2: 'Los negocios donde la tarjeta de puntos encaja de forma natural',
        paragraphs: [
          'Parafarmacias, perfumerías, tiendas gourmet, tiendas de cosmética, tiendas de electrodomésticos o de juguetes: allí donde el ticket medio varía y el cliente vuelve varias veces al año, la tarjeta de puntos tiene su sitio. También encaja en restaurantes que quieren premiar la cuenta más que el número de visitas.',
          'En una cadena con varios puntos de venta, cada local puede tener su propia notificación geolocalizada a menos de 100 metros. El plan Business cubre hasta 10 geolocalizaciones y 50 cuentas de gestor, y el plan Franchise, más.',
        ],
      },
      {
        h2: 'Cómo mantener vivo el programa',
        paragraphs: [
          'Cada vez que se suman puntos, se envía una notificación PUSH con el nuevo saldo. Puedes añadir mensajes manuales para anunciar una temporada de puntos dobles, o escribir a un segmento del CRM, por ejemplo a los clientes que no han vuelto en dos meses.',
          'El programa de recomendación, disponible desde el plan Grow, permite a tus clientes compartir la tarjeta con sus allegados y ganar puntos a cambio. Tu clientela crece con el boca a boca, sin gastar en publicidad.',
        ],
      },
    ],
    steps: [
      { t: 'Elige la escala', d: 'Crea una promoción de tipo Recompensas e indica cuántos puntos da cada dírham gastado.' },
      { t: 'Añade tus niveles de recompensas', d: 'Haz la lista de recompensas y de los puntos necesarios para cada una, y redacta las condiciones de canje en la descripción de la tarjeta.' },
      { t: 'Personaliza y difunde', d: 'Aplica tu logotipo y tus colores a una de las 111 plantillas, descarga el PDF A4 con el código QR y comparte el enlace de instalación.' },
      { t: 'Abona y canjea en caja', d: 'Con la app de escáner PWA, introduce el importe de cada compra para abonar los puntos, y descuéntalos cuando el cliente elija su recompensa.' },
    ],
    example: {
      title: 'Ejemplo: una parafarmacia en Rabat',
      text: 'Una parafarmacia de barrio lanza una tarjeta de puntos a razón de 1 punto por dírham. Las recompensas van de una muestra de cuidado a los 200 puntos hasta un estuche a los 1.500 puntos. En el mostrador, la asesora ofrece la tarjeta a cada cliente que paga una compra, y el código QR también aparece en las bolsas. A principios del verano, la responsable envía una notificación a los titulares de la tarjeta para anunciar puntos dobles en los protectores solares durante dos semanas.',
    },
    faq: [
      { q: '¿Cuántos puntos dar por cada dírham gastado?', a: 'Lo más sencillo es 1 punto por dírham, fácil de entender. Si tus tickets superan a menudo los 1.000 DH, 1 punto por cada 10 DH evita saldos de cinco cifras. Lo que de verdad importa es la relación entre los puntos y el valor de las recompensas.' },
      { q: '¿Qué diferencia hay entre una tarjeta de puntos y una tarjeta cashback?', a: 'El cashback devuelve un importe en dírhams, que se gasta libremente en tu negocio. Los puntos se canjean por recompensas concretas que tú eliges. El cashback es más fácil de explicar; los puntos te dan más libertad sobre el coste real de las recompensas.' },
      { q: '¿El cliente puede ver su saldo de puntos en cualquier momento?', a: 'Sí. El saldo aparece en la tarjeta en Apple Wallet o Google Wallet y se actualiza después de cada operación. El cliente también recibe una notificación con cada abono o canje.' },
      { q: '¿Una tarjeta de puntos es adecuada para una parafarmacia?', a: 'Sí. Las compras en una parafarmacia varían mucho, desde un gel de baño hasta una rutina de cuidado completa. Los puntos premian cada dírham gastado y dan un motivo para volver y alcanzar la siguiente recompensa, como una muestra o un estuche.' },
      { q: '¿Se puede conectar la tarjeta de puntos a la caja?', a: 'Sí, mediante la API (planes Business y Franchise), los webhooks o Zapier, que abre la conexión con más de 5.000 aplicaciones. Así, los puntos se suman automáticamente con cada venta registrada.' },
    ],
    related: [
      '/carte-de-fidelite-digitale',
      '/carte-fidelite-cashback',
      '/carte-remise-fidelite',
      '/programme-fidelite/parapharmacie',
      '/programme-fidelite/boutique-commerce',
    ],
  },

  // 6. Descuento (remise)
  {
    key: '/carte-remise-fidelite',
    slug: '/es/tarjeta-de-descuento',
    kind: 'type',
    keyword: 'tarjeta de descuento',
    title: 'Tarjeta de descuento por niveles | TRYB Loyalty',
    description: 'La tarjeta de descuento digital da un porcentaje de rebaja que sube con las compras del cliente. Niveles, escaneo en caja, Apple Wallet y Google Wallet.',
    h1: 'Tarjeta de descuento por niveles: premia a tus mejores clientes',
    intro: 'La tarjeta de descuento aplica una rebaja en porcentaje que sube por niveles a medida que el cliente te compra. En versión digital, el nivel alcanzado y el porcentaje de descuento aparecen en Apple Wallet o Google Wallet, y tu equipo ya no tiene que acordarse de a quién le corresponde qué.',
    pass: { shop: 'Boutique Médina', label: 'DESCUENTO', value: '-10 %', color: '#2E4A3F' },
    sections: [
      {
        h2: 'Cómo funciona la tarjeta de descuento',
        paragraphs: [
          'El descuento a los habituales es una costumbre antigua del comercio marroquí: el cliente fiel consigue «su precio», a menudo solo gracias a la memoria del vendedor. La tarjeta de descuento formaliza esa costumbre. Asigna un porcentaje de rebaja definido, que se aplica en cada compra, y ese porcentaje sube cuando el cliente supera ciertos niveles de gasto.',
          'Por ejemplo: un 5 % de descuento desde el registro, un 7 % a partir de 3.000 DH de compras acumuladas y un 10 % a partir de 8.000 DH. El cliente ve en su tarjeta su nivel actual. En cada visita, el vendedor escanea la tarjeta, registra el importe y aplica el descuento correspondiente.',
          'La diferencia con el cashback está en el momento de la ventaja. El descuento se aplica al instante, en la compra en curso; el cashback se guarda para una próxima visita. El descuento es más directo; el cashback anima más a volver.',
        ],
      },
      {
        h2: 'Por qué niveles en lugar de un descuento fijo',
        paragraphs: [
          'Un descuento fijo para todos los titulares de la tarjeta acaba percibiéndose como el precio normal. Ya no distingue entre el cliente que viene una vez al año y el que hace todas sus compras contigo.',
          'Los niveles premian la regularidad de forma visible. El cliente sabe cuánto tiene que gastar para pasar al nivel siguiente, y tú reservas los mejores porcentajes para quienes de verdad generan tu facturación. El descuento se convierte en un estatus, no en una rebaja.',
          'Para el vendedor, también se acaban las negociaciones en el mostrador. El nivel del cliente aparece en su tarjeta: ya no tiene que decidir caso por caso ni justificar una negativa.',
        ],
      },
      {
        h2: 'Cómo fijar los niveles de descuento',
        paragraphs: [
          'Parte de tu margen y de cómo se reparte tu clientela. El primer nivel debe estar al alcance de todos para que den ganas de instalar la tarjeta. El último debe reservarse a un pequeño grupo de muy buenos clientes. Dos o tres niveles bastan en la mayoría de los negocios.',
          'Piensa en lo que el descuento excluye: artículos ya rebajados, productos de precio regulado, tarjetas de recarga. Escribe estas exclusiones en las condiciones de la tarjeta para que el cliente las conozca antes de pasar por caja.',
        ],
        bullets: [
          'Nivel 1: del 3 al 5 % desde el registro',
          'Nivel 2: del 5 al 8 % tras un primer umbral de gasto',
          'Nivel 3: del 8 al 12 % para tus mejores clientes',
          'Exclusiones: rebajas, productos de precio regulado, servicios subcontratados',
        ],
      },
      {
        h2: 'Los negocios a los que les conviene una tarjeta de descuento',
        paragraphs: [
          'La tarjeta de descuento encaja en los negocios donde los clientes compran a menudo, por importes significativos, y donde la costumbre del descuento ya existe: ferreterías, almacenes de materiales, recambios de coche, papelerías, tiendas de telas, ropa infantil u ópticas. También sirve a los negocios que venden a profesionales, como fontaneros, electricistas o costureras que compran cada semana.',
          'En un zoco o una calle comercial donde la competencia está a pocos metros, la tarjeta de descuento le da al cliente un motivo para volver a tu tienda en lugar de comparar en cada compra. La notificación geolocalizada le recuerda tu tienda cuando pasa a menos de 100 metros.',
        ],
      },
      {
        h2: 'Mantén el contacto con tus clientes con descuento',
        paragraphs: [
          'Cada titular de la tarjeta de descuento queda registrado en el CRM integrado, con sus datos de contacto y su historial. Puedes enviarle notificaciones PUSH gratis: llegada de una nueva gama, horario de verano, cierre excepcional durante el Aid.',
          'El mensaje de control de calidad, enviado automáticamente una hora después de cada compra, invita al cliente a dar su opinión sobre el servicio. Para un negocio que vive de sus habituales, es una forma sencilla de detectar un problema antes de perder un cliente.',
        ],
      },
    ],
    steps: [
      { t: 'Crea una promoción de tipo Descuento', d: 'Define los niveles, los umbrales de gasto y el porcentaje de descuento de cada uno, y redacta las exclusiones.' },
      { t: 'Prepara la tarjeta y el formulario', d: 'Elige una plantilla, añade tu logotipo, tus colores y tus datos de contacto, y configura el formulario de emisión: nombre, teléfono y un campo personalizado como el oficio para tus clientes profesionales.' },
      { t: 'Difúndela entre tus habituales', d: 'Coloca el código QR en la caja, importa tu lista de clientes actuales para emitirles una tarjeta y comparte el enlace por WhatsApp.' },
      { t: 'Registra cada compra', d: 'En cada visita, el vendedor escanea la tarjeta con la app de escáner PWA e introduce el importe, lo que acerca al cliente al nivel siguiente.' },
    ],
    example: {
      title: 'Ejemplo: una ferretería en Marrakech',
      text: 'Una ferretería de barrio hace desde hace tiempo descuentos a sus clientes artesanos, sin ninguna regla escrita. El encargado crea una tarjeta de descuento con tres niveles: un 3 % para todos, un 6 % a partir de 5.000 DH de compras acumuladas y un 10 % a partir de 15.000 DH. Importa la lista de sus clientes habituales para emitirles una tarjeta y añade un campo «oficio» al formulario. Los vendedores ya no tienen que negociar: el nivel del cliente aparece en su teléfono en el momento de pagar, y el encargado avisa por notificación a todos los titulares de la tarjeta cuando llega herramienta nueva a las estanterías.',
    },
    faq: [
      { q: '¿Qué es una tarjeta de descuento?', a: 'Es una tarjeta de fidelidad que da derecho a un porcentaje de rebaja en cada compra. En su versión por niveles, el porcentaje sube con el importe acumulado de las compras del cliente.' },
      { q: '¿Qué diferencia hay entre una tarjeta de descuento y una tarjeta cashback?', a: 'El descuento rebaja al instante el precio de la compra en curso. El cashback abona un importe en la tarjeta, para usar en una visita posterior. El descuento se percibe con más facilidad; el cashback crea un motivo concreto para volver.' },
      { q: '¿Cuántos niveles de descuento conviene tener?', a: 'Dos o tres niveles bastan en la mayoría de los negocios. Con más, los umbrales se vuelven difíciles de recordar y la tarjeta pierde claridad. Siempre podrás añadir un nivel más adelante.' },
      { q: '¿Se puede reservar la tarjeta de descuento a clientes profesionales?', a: 'Sí. En lugar de mostrar el código QR en público, emite tú mismo las tarjetas a partir de una lista importada y adapta el formulario para pedir el nombre de la empresa o el oficio. La verificación del teléfono, desde el plan Grow, añade un control adicional.' },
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
    slug: '/es/tarjeta-multipass',
    kind: 'type',
    keyword: 'tarjeta multipass',
    title: 'Tarjeta multipass prepago digital | TRYB Loyalty',
    description: 'La tarjeta multipass vende sellos prepagados: el cliente compra un pack de 10 cafés o lavados y lo va gastando visita tras visita, en Apple o Google Wallet.',
    h1: 'Tarjeta multipass: sellos prepagados en el teléfono del cliente',
    intro: 'La tarjeta multipass vende por adelantado un paquete de consumiciones, 10 cafés, 10 zumos o 10 lavados, y descuenta un sello en cada visita. El cliente paga una vez y ya no tiene que sacar el suelto; tú cobras por adelantado y lo ves volver hasta que se acaba el paquete.',
    pass: { shop: 'Lavage Agdal', label: 'MULTIPASS', value: '6 / 10', stamps: 6, color: '#0B4F6C' },
    sections: [
      {
        h2: 'Cómo funciona una tarjeta multipass',
        paragraphs: [
          'El cliente compra un paquete en el mostrador y lo paga como siempre. La tarjeta multipass se instala entonces en su Apple Wallet o su Google Wallet con el número de sellos correspondiente, por ejemplo 10 de 10. En cada visita, el cajero escanea la tarjeta y descuenta un sello. Cuando la tarjeta se queda vacía, el cliente puede volver a comprar un paquete.',
          'Es lo contrario de la tarjeta de sellos clásica. Con una tarjeta de sellos, el cliente acumula sellos y recibe un producto gratis al final. Con un multipass, los sellos ya están pagados y se consumen uno a uno. La posible ventaja está en el precio del paquete, por ejemplo 10 cafés al precio de 9.',
          'La palabra viene del transporte, donde un pase da derecho a un número determinado de viajes. El principio es el mismo: un título prepagado, que se descuenta con el uso y que el cliente lleva en su teléfono.',
        ],
      },
      {
        h2: 'Las ventajas para tu tesorería y tu clientela',
        paragraphs: [
          'Un paquete vendido es tesorería disponible al momento. Para un pequeño negocio, cobrar 10 consumiciones por adelantado ayuda a pasar los meses flojos y a financiar una compra de stock o una máquina.',
          'El multipass también crea un hábito. El cliente que tiene 7 cafés prepagados en el teléfono no se pregunta dónde tomar el siguiente: vuelve a tu local, a veces con un compañero que, él sí, paga cada consumición.',
          'Por último, el paso por caja es más rápido: sin cambio que devolver, sin terminal de pago, con un simple escaneo. En las horas punta, delante de una barra de café o de zumos, ese tiempo ganado cuenta.',
        ],
      },
      {
        h2: '¿Qué paquetes ofrecer?',
        paragraphs: [
          'Un multipass funciona con un producto o un servicio que se compra a menudo, a precio fijo, y que el cliente sabe que va a necesitar: el café de la mañana, el zumo natural, el desayuno, el lavado del coche, el planchado de camisas o la comida de un comedor de oficina.',
          'Elige un tamaño de paquete acorde con la frecuencia de visita. Un cliente que viene cada día laborable agotará un paquete de 10 en dos semanas; uno semanal, en más de dos meses. Indica la validez del paquete en las condiciones de la tarjeta, para no arrastrar indefinidamente consumiciones pendientes.',
        ],
        bullets: [
          'Cafetería, salón de té: 10 cafés o 10 tés con hierbabuena',
          'Bar de zumos, snack: 10 zumos o 10 desayunos',
          'Lavadero de coches: 5 o 10 lavados exteriores',
          'Tintorería: 10 camisas planchadas',
          'Comedor de oficina: 20 comidas',
        ],
      },
      {
        h2: '¿Tarjeta multipass o tarjeta de bono?',
        paragraphs: [
          'Las dos tarjetas son de prepago. La tarjeta de bono está pensada para servicios por sesión, como un corte, un masaje o una clase, que a menudo se reservan con antelación. El multipass está pensado para compras habituales y rápidas, sin cita, en el mostrador.',
          'En la práctica, elige el multipass cuando tu producto se consume en pocos minutos y la rapidez en caja importa, y el bono cuando el servicio dura y el seguimiento de las sesiones es el centro de la relación.',
        ],
      },
      {
        h2: 'El seguimiento en caja y las notificaciones',
        paragraphs: [
          'El cajero usa la app de escáner PWA, instalada gratis en un teléfono o una tableta. Cada sello descontado queda registrado con la cuenta de gestor correspondiente, lo que permite cuadrar los paquetes vendidos con las consumiciones servidas.',
          'Después de cada visita, el cliente recibe una notificación con el número de sellos restantes. Cuando le quedan pocos, un mensaje manual o una automatización PUSH puede proponerle recargar su paquete. La automatización PUSH está incluida desde el plan Business.',
        ],
      },
    ],
    steps: [
      { t: 'Crea una promoción Multipass', d: 'Indica el número de sellos del paquete y el producto o servicio correspondiente, y precisa en las condiciones el precio del paquete y su validez.' },
      { t: 'Diseña la tarjeta', d: 'Elige una de las 111 plantillas y añade tu logotipo, tus colores y una imagen de sello que represente el producto.' },
      { t: 'Vende el paquete en el mostrador', d: 'Cobra el paquete, invita al cliente a escanear el código QR del PDF A4 colocado junto a la caja y carga sus sellos desde el escáner.' },
      { t: 'Descuenta un sello en cada visita', d: 'Escanea la tarjeta en cada consumición. El saldo se actualiza al instante en el teléfono del cliente.' },
    ],
    example: {
      title: 'Ejemplo: un bar de zumos en Casablanca',
      text: 'Un bar de zumos situado cerca de una zona de oficinas ofrece un paquete de 10 zumos naturales al precio de 9. Los empleados de la zona lo compran el lunes, instalan la tarjeta escaneando el código QR y después pasan cada mañana. El camarero descuenta un sello con un escaneo, sin abrir la caja. Cuando la cola crece hacia las 8, los titulares de la tarjeta se sirven sin esperar el cambio. A final de semana, la encargada compara en el panel de control los paquetes vendidos y los zumos servidos.',
    },
    faq: [
      { q: '¿Qué es una tarjeta multipass?', a: 'Es una tarjeta de prepago que contiene un número de sellos equivalente a un paquete comprado, por ejemplo 10 cafés. Se descuenta un sello en cada consumición, hasta que la tarjeta queda vacía.' },
      { q: '¿El cliente paga el paquete a través de la tarjeta?', a: 'No. El cliente paga el paquete en tu caja, en efectivo o con tarjeta bancaria, o en tu web con tu propia pasarela de pago. Después, la tarjeta multipass sirve para descontar las consumiciones y mostrar el saldo restante.' },
      { q: '¿Se puede recargar un multipass?', a: 'Sí. Cuando el cliente vuelve a comprar un paquete, el cajero añade nuevos sellos en la misma tarjeta desde la app de escáner. El cliente no tiene que reinstalar nada.' },
      { q: '¿Qué hacer si se descuenta un sello por error?', a: 'El sello se puede devolver al momento desde el escáner. Como cada operación está asociada a una cuenta de gestor, encuentras fácilmente el origen de un error.' },
    ],
    related: [
      '/carte-de-fidelite-digitale',
      '/carte-abonnement-fidelite',
      '/carte-fidelite-tampons',
      '/programme-fidelite/cafe-restaurant',
    ],
  },

  // 8. Cupón
  {
    key: '/coupon-numerique',
    slug: '/es/cupon-digital',
    kind: 'type',
    keyword: 'cupón digital',
    title: 'Cupón digital para atraer clientes | TRYB Loyalty',
    description: 'Crea un cupón digital en Apple Wallet y Google Wallet para atraer nuevos clientes: oferta de bienvenida, un solo uso en caja y contacto guardado en tu CRM.',
    h1: 'Cupón digital: atrae nuevos clientes a tu negocio',
    intro: 'Un cupón digital es una oferta de bienvenida que el cliente guarda en Apple Wallet o Google Wallet y presenta en caja. Sirve para provocar una primera visita y, después, mantener el contacto con ese nuevo cliente, algo que un folleto impreso no permite.',
    pass: { shop: 'Institut Yasmine', label: 'CUPÓN', value: '-30 %', color: '#8B1E3F' },
    sections: [
      {
        h2: 'Para qué sirve un cupón digital',
        paragraphs: [
          'Las demás tarjetas de TRYB Loyalty premian a clientes que ya te conocen. El cupón se dirige a quienes nunca han venido. Les da un motivo concreto para entrar: un descuento en el primer tratamiento, un postre gratis con la primera comida, una sesión de prueba a precio reducido.',
          'El cupón se instala como una tarjeta de fidelidad, escaneando un código QR o abriendo un enlace. Muestra la oferta, sus condiciones y un código QR. En caja, tu equipo lo escanea y lo valida: el cupón solo sirve una vez.',
          'La relación no acaba ahí. El cliente ha dejado sus datos en el formulario de emisión, y estos entran en tu CRM. Sabes quién ha venido gracias a tu oferta y puedes proponerle después tu tarjeta de fidelidad.',
        ],
      },
      {
        h2: '¿Cupón digital o folleto de papel?',
        paragraphs: [
          'Un folleto repartido en la calle o deslizado bajo las puertas cuesta dinero en imprenta y no dice nada de su eficacia. No sabes cuántas personas lo han guardado, quién ha venido ni cómo volver a contactarlas.',
          'El cupón digital se difunde gratis en Instagram, Facebook o WhatsApp o con un widget en tu web, y fuera de internet con un código QR impreso. Cada cupón instalado aparece en tus estadísticas, y cada cupón usado también: ves lo que ha dado de sí tu oferta.',
          'Además, se comparte tan fácil como un mensaje. Un cliente satisfecho puede enviar el enlace a un allegado, y el control de duplicados garantiza que una misma persona no acumule varios cupones de la misma oferta.',
        ],
      },
      {
        h2: 'Cómo diseñar una oferta de bienvenida que funcione',
        paragraphs: [
          'La oferta debe ser lo bastante atractiva como para que alguien se desplace, pero limitada a una primera visita para que siga siendo rentable. Un descuento importante en un primer servicio es muy habitual en centros de estética y salones, porque una clienta satisfecha volverá a pagar el precio normal. En restauración, un producto gratis suele costar menos que un porcentaje de la cuenta.',
          'Redacta condiciones precisas: solo para nuevos clientes, válido en tal servicio, periodo de validez, no acumulable con otras ofertas. Aparecen en el cupón y se pueden cambiar si ajustas la oferta.',
        ],
        bullets: [
          'Centro de estética, spa, salón: un descuento en el primer tratamiento',
          'Restaurante, snack: una bebida o un postre gratis',
          'Gimnasio: una sesión de prueba o una semana a precio reducido',
          'Tienda: un porcentaje en la primera compra a partir de un importe mínimo',
        ],
      },
      {
        h2: 'Cómo evitar abusos',
        paragraphs: [
          'Un cupón que se puede conseguir varias veces pierde todo su interés. En el momento de la emisión, TRYB Loyalty comprueba automáticamente que el cliente no tenga ya una tarjeta de la misma promoción. La verificación del número de teléfono, disponible desde el plan Grow, añade una protección extra.',
          'En caja, el cupón se valida desde la app de escáner con una cuenta de gestor. No se puede presentar una segunda vez, y cada uso aparece en tus estadísticas.',
        ],
      },
      {
        h2: 'Del cupón a la tarjeta de fidelidad',
        paragraphs: [
          'El cupón es solo el primer paso. El día de la primera visita, propón al cliente que instale también tu tarjeta de sellos o de puntos: acaba de descubrir tu negocio y es el mejor momento para invitarle a volver.',
          'El mensaje de control de calidad, enviado automáticamente una hora después de la transacción, recoge la opinión de ese nuevo cliente sobre su primera experiencia. Quienes después instalan tu tarjeta de fidelidad reciben tus notificaciones de marketing, enviadas a toda la base o a un segmento.',
        ],
      },
    ],
    steps: [
      { t: 'Crea una promoción Cupón', d: 'Define la oferta de bienvenida, su valor y sus condiciones de uso: nuevos clientes, servicios incluidos y validez.' },
      { t: 'Configura el formulario', d: 'Elige los campos que se piden al instalarlo, por ejemplo nombre y teléfono, para encontrar a cada nuevo cliente en tu CRM.' },
      { t: 'Difunde el enlace', d: 'Comparte el enlace de instalación en tus stories, por WhatsApp o con el widget de tu web, e imprime el código QR para tu escaparate.' },
      { t: 'Valídalo en caja', d: 'Escanea el cupón con la app de escáner PWA en el momento del pago. Una vez validado, ya no se puede volver a usar.' },
    ],
    example: {
      title: 'Ejemplo: un centro de estética que abre en Agadir',
      text: 'Un centro de estética recién abierto en un barrio nuevo crea un cupón de bienvenida que da derecho a un descuento en el primer tratamiento facial. El enlace se comparte en las stories de Instagram del centro y en los grupos de WhatsApp del barrio, y el código QR se coloca en el escaparate. En la primera visita, la esteticista valida el cupón desde el escáner y propone a la clienta instalar la tarjeta de sellos del centro para sus próximos tratamientos. Cada semana, la encargada sigue en las estadísticas el número de cupones instalados y usados.',
    },
    faq: [
      { q: '¿Qué es un cupón digital?', a: 'Es un vale de descuento digital que el cliente guarda en su teléfono, en Apple Wallet o Google Wallet. Lo presenta en caja, el comerciante lo escanea y la oferta se aplica una sola vez.' },
      { q: '¿Cómo se difunde un cupón digital?', a: 'Con un enlace compartido en redes sociales o por mensajería, por SMS como opción de pago, con un widget en tu web y, fuera de internet, con un código QR impreso en un cartel, un escaparate o un folleto.' },
      { q: '¿Se puede impedir que un cliente use el cupón varias veces?', a: 'Sí. El cupón solo se puede usar una vez, y el control de duplicados impide que una misma persona instale varios cupones de la misma promoción. La verificación del teléfono, desde el plan Grow, refuerza este control.' },
      { q: '¿Qué descuento ofrecer en un cupón de bienvenida?', a: 'Depende de lo que te aporta un cliente fiel. Un salón cuyas clientas vuelven varias veces al año puede permitirse una oferta fuerte en la primera visita; un negocio de ticket pequeño preferirá un producto gratis. En cualquier caso, limita la oferta a una primera visita.' },
    ],
    related: [
      '/carte-de-fidelite-digitale',
      '/carte-fidelite-tampons',
      '/carte-fidelite-points',
      '/programme-fidelite/salon-beaute-barbier',
      '/programme-fidelite/salle-de-sport',
    ],
  },

  // 9. Tarjeta regalo
  {
    key: '/carte-cadeau-numerique',
    slug: '/es/tarjeta-regalo-digital',
    kind: 'type',
    keyword: 'tarjeta regalo digital Marruecos',
    title: 'Tarjeta regalo digital en Marruecos | TRYB Loyalty',
    description: 'Vende tarjetas regalo digitales en Marruecos: un importe en dírhams en Apple Wallet o Google Wallet, descontado en cada compra. Para el Aid y todas las fiestas.',
    h1: 'Tarjeta regalo digital en Marruecos: vende cheques regalo sin papel',
    intro: 'Una tarjeta regalo digital es un cheque regalo en dírhams que el beneficiario guarda en Apple Wallet o Google Wallet y gasta en tu negocio. En Marruecos, donde se regala mucho por el Aid, las bodas o los cumpleaños, es una fuente de ventas fácil de poner en marcha, sin vales que imprimir.',
    pass: { shop: 'Spa Menara', label: 'TARJETA REGALO', value: '500 DH', color: '#4A1D6B' },
    sections: [
      {
        h2: 'Cómo funciona la tarjeta regalo digital',
        paragraphs: [
          'El cliente elige un importe, por ejemplo 300, 500 o 1.000 DH, y lo paga en tu caja o en tu web. El beneficiario recibe la tarjeta regalo por e-mail, con un enlace para instalarla en su teléfono. El importe se carga manualmente en caja desde la app de escáner, o automáticamente después de un pago online si tu pasarela de pago está conectada a TRYB Loyalty mediante la API (plan Business). Después, la tarjeta aparece en Apple Wallet o Google Wallet con el saldo disponible.',
          'En cada compra, el cajero escanea la tarjeta con la app de escáner y descuenta lo gastado. El saldo restante aparece al instante en el teléfono del beneficiario, que puede usar su regalo en varias veces.',
          'La tarjeta lleva tu logotipo, tus colores, el texto que elijas, tus datos de contacto, tu dirección con un enlace de ruta y tus redes sociales. Para un beneficiario que todavía no te conoce, es una primera presentación de tu negocio.',
        ],
      },
      {
        h2: 'Por qué vender tarjetas regalo en tu negocio',
        paragraphs: [
          'La tarjeta regalo es facturación cobrada antes de prestar el servicio. También responde a una necesidad habitual: mucha gente quiere regalar un tratamiento, una comida o una prenda sin conocer los gustos exactos de la otra persona. Un importe para gastar en tu negocio resuelve el problema.',
          'Atrae nuevos clientes. El beneficiario de una tarjeta regalo quizá nunca habría entrado en tu local, y llega con un presupuesto ya pagado. Si le gusta la experiencia, volverá pagando de su bolsillo, sobre todo si le invitas a instalar tu tarjeta de fidelidad durante su visita.',
          'Por último, la versión digital evita los costes y los riesgos del papel: ni talonarios de vales numerados que imprimir, ni vales fotocopiados, ni vales perdidos en un sobre.',
        ],
      },
      {
        h2: 'Los mejores momentos para vender una tarjeta regalo digital en Marruecos',
        paragraphs: [
          'Las fiestas concentran la demanda: Aid al Fitr y Aid al Adha, fin de año, Día de la Madre, San Valentín y la vuelta al cole. Las bodas, pedidas de mano, nacimientos y cumpleaños generan demanda durante todo el año, igual que los regalos de empresa para empleados o clientes.',
          'Anuncia la oferta unas semanas antes de cada temporada en tus redes sociales y con una notificación PUSH a los titulares de tu tarjeta de fidelidad, gratuita e ilimitada. Tus clientes fieles son los mejor situados para regalar a sus allegados el negocio que les gusta.',
        ],
        bullets: [
          'Spa, hammam, centro de estética: un tratamiento o un ritual para regalar',
          'Restaurante, pastelería: una cena o una tarta de cumpleaños',
          'Tienda de moda, perfumería: un importe libre para gastar',
          'Librería, juguetería: un regalo para la vuelta al cole o el Aid',
        ],
      },
      {
        h2: 'Cómo fijar las reglas de tus tarjetas regalo',
        paragraphs: [
          'Ofrece algunos importes redondos en lugar de un importe libre en el mostrador, como 200, 500 y 1.000 DH. Los clientes eligen más rápido y tu equipo se equivoca menos.',
          'Indica en las condiciones de la tarjeta la validez, los productos o servicios incluidos, la posibilidad de usar el saldo en varias veces y que la tarjeta no se reembolsa en efectivo. El beneficiario ve esta información en la propia tarjeta.',
          'Para las empresas que compran varias tarjetas para regalar a sus empleados, puedes importar la lista de beneficiarios y emitir las tarjetas en pocos minutos.',
        ],
      },
      {
        h2: 'Cómo seguir y proteger las tarjetas emitidas',
        paragraphs: [
          'Cada tarjeta regalo está vinculada a una ficha de cliente en el CRM. Controlas el estado de cada tarjeta instalada y el saldo restante, lo que facilita el seguimiento de los importes vendidos y consumidos.',
          'Los datos de los beneficiarios se tratan conforme a la ley 09-08: TRYB Loyalty cumple con la CNDP con el número D-GC-400/2023. Solo se recogen los campos que hayas elegido en el formulario de emisión.',
        ],
      },
    ],
    steps: [
      { t: 'Crea una promoción Tarjeta regalo', d: 'Elige este tipo de tarjeta, define los importes que ofreces y redacta las condiciones de uso.' },
      { t: 'Viste la tarjeta para regalar', d: 'Parte de una plantilla y añade tu logotipo, tus colores y un texto de dedicatoria. Comprueba cómo se ve en modo Sandbox antes de vender la primera tarjeta.' },
      { t: 'Vende y carga el importe', d: 'Cobra en caja o en tu web. El beneficiario recibe la tarjeta por e-mail con un enlace de instalación; carga el saldo desde la app de escáner, o automáticamente mediante la API con tu pasarela de pago (plan Business).' },
      { t: 'Descuenta en cada compra', d: 'Cuando venga el beneficiario, escanea la tarjeta y descuenta lo gastado. El saldo restante se actualiza en su teléfono.' },
    ],
    example: {
      title: 'Ejemplo: un spa en Marrakech antes del Aid',
      text: 'Un spa de barrio ofrece tarjetas regalo digitales de 400 y 800 DH para la temporada del Aid. Tres semanas antes de la fiesta, la encargada envía una notificación a los titulares de su tarjeta de fidelidad y publica la oferta en Instagram. Los compradores pagan en recepción; la beneficiaria recibe la tarjeta por e-mail, la instala con el enlace y se le carga el importe. Durante el tratamiento, la recepcionista descuenta el precio del servicio y el resto del saldo aparece en el teléfono de la beneficiaria, que lo usará en una próxima visita.',
    },
    faq: [
      { q: '¿Qué es una tarjeta regalo digital?', a: 'Es un cheque regalo digital: un importe en dírhams guardado en una tarjeta en Apple Wallet o Google Wallet, que el beneficiario gasta en tu negocio. El saldo se descuenta en cada compra y sigue visible en su teléfono.' },
      { q: '¿El beneficiario puede usar su tarjeta regalo en varias veces?', a: 'Sí. El cajero solo descuenta lo gastado, y el saldo restante sigue disponible para una próxima visita, dentro del periodo de validez que hayas fijado.' },
      { q: '¿La tarjeta regalo se puede pagar online?', a: 'Es posible. El cliente paga en tu caja, con tus medios de pago habituales, o en tu web con tu propia pasarela de pago. Para que el importe se cargue automáticamente después de un pago online, la pasarela se conecta a TRYB Loyalty mediante la API, disponible con el plan Business. TRYB Loyalty envía la tarjeta por e-mail al beneficiario, muestra el saldo y lo descuenta en cada compra.' },
      { q: '¿Qué diferencia hay entre una tarjeta regalo y una tarjeta cashback?', a: 'La tarjeta regalo la compra un cliente, a menudo para otra persona, con un importe fijado desde el principio. La tarjeta cashback es gratuita y se va llenando con las compras del cliente. Las dos muestran un saldo en dírhams que solo se puede usar en tu negocio.' },
      { q: '¿Las tarjetas regalo sirven para regalos de empresa?', a: 'Sí. Una empresa puede encargarte varias tarjetas para sus empleados o sus clientes. Importas la lista de beneficiarios y emites las tarjetas en pocos minutos, cada una con su propio saldo.' },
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
