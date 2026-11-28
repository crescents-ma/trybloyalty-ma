import type { LandingPage } from '../types';

// Spanish (neutral, tú form) versions of the trade landing pages in ../industry-pages.ts.
// Same order and structure as the French source; `key` is the French slug.
export const pages: LandingPage[] = [
  // 1. Cafeterías, snacks, restaurantes, salones de té
  {
    slug: '/es/programa-de-fidelidad/cafeteria-restaurante',
    key: '/programme-fidelite/cafe-restaurant',
    kind: 'industry',
    keyword: 'programa de fidelidad para cafeterías y restaurantes',
    title: 'Programa de fidelidad para cafeterías y restaurantes',
    description:
      'Programa de fidelidad para cafeterías y restaurantes en Marruecos: 10.º café gratis, cashback, cafés prepagados y PUSH gratis en Apple y Google Wallet.',
    h1: 'Programa de fidelidad para cafeterías y restaurantes: haz que tus clientes habituales vuelvan',
    intro:
      'Un programa de fidelidad para cafeterías y restaurantes funciona cuando sigue el ritmo de tus clientes: el café de la mañana antes de la oficina, el almuerzo rápido, el té de media tarde. Con TRYB Loyalty, la tarjeta se añade a Apple Wallet o Google Wallet escaneando un código QR en la barra, sin descargar ninguna aplicación, y hablas con tus clientes habituales mediante notificaciones gratuitas.',
    pass: { shop: 'Café du Coin', label: 'SELLOS', value: '7 / 10', stamps: 7, color: '#3b2418' },
    sections: [
      {
        h2: 'Por qué un programa de fidelidad para cafeterías y restaurantes en Marruecos',
        paragraphs: [
          'En una cafetería de barrio de Casablanca o Rabat, buena parte de la facturación viene de clientes que pasan varias veces por semana. Sin embargo, nada les impide probar el coffee shop que acaba de abrir dos calles más allá. Y la tarjeta de papel para sellar se pierde, se arruga, y nunca sabes quién la tiene.',
          'La tarjeta digital resuelve estos tres problemas. Se queda en el teléfono, se actualiza en cada visita y cada instalación crea una ficha en tu CRM. Por fin sabes cuántos clientes vuelven y con qué frecuencia.',
          'Para un snack, un restaurante o un salón de té, la lógica es la misma: premiar la vuelta en lugar de malvender la primera compra. Una recompensa que se acerca con cada visita da un motivo concreto para volver a tu local.',
        ],
      },
      {
        h2: 'Qué tarjeta elegir según tu establecimiento',
        paragraphs: [
          'El tipo de tarjeta adecuado depende de tu ticket medio y de la frecuencia de las visitas. TRYB Loyalty ofrece 8 tipos de tarjetas; para la restauración, cuatro se adaptan especialmente bien al uso diario.',
          'Un salón de té puede combinar sellos en las bebidas y tarjeta regalo para las bandejas de pasteles. Aun así, empieza con una sola promoción: es más claro tanto para el equipo como para los clientes.',
        ],
        bullets: [
          'Tarjeta de sellos para la cafetería y el snack: un sello por bebida o por menú, el 10.º café gratis.',
          'Cashback para el restaurante con servicio en mesa: el 5 % de cada cuenta se abona en la tarjeta y se descuenta en la próxima comida. Una cuenta de 300 DH genera 15 DH, que el cliente querrá gastar en tu local.',
          'Multipass para los habituales de la oficina: un paquete de 10 cafés prepagados, que se consume visita tras visita. Cobras por adelantado.',
          'Tarjeta regalo para las ocasiones: una cena para regalar en un cumpleaños, a los padres o por el Aid, vendida por un importe fijo como 200 o 500 DH.',
        ],
      },
      {
        h2: 'Notificaciones PUSH: habla con tus clientes habituales sin pagar SMS',
        paragraphs: [
          'Cada tarjeta instalada se convierte en un canal directo a la pantalla de bloqueo de tu cliente, con notificaciones PUSH gratuitas e ilimitadas, mientras que el SMS se paga por mensaje.',
          'Varios envíos se hacen solos. Después de cada visita, el cliente recibe su nuevo saldo, por ejemplo «solo 3 cafés más para el tuyo gratis». Una hora después, un mensaje de control de calidad lo invita a dar su opinión. Si no ha venido en 28 días, recibe un recordatorio automático. Y a menos de 100 metros de tu terraza, la notificación geolocalizada le recuerda el menú del día.',
          'Los envíos manuales sirven para las novedades: un plato nuevo, un partido retransmitido. Durante el Ramadán, cuando muchas cafeterías abren después del ftour, un mensaje a media tarde anuncia tu horario de noche o tu menú de ftour, a toda tu clientela o a un segmento de tu CRM.',
        ],
      },
      {
        h2: 'En la barra: un escaneo con el teléfono, sin equipos',
        paragraphs: [
          'No hay que comprar ningún terminal. El camarero o el cajero abre la app de escáner PWA en un smartphone o una tableta, escanea la tarjeta del cliente y añade el sello o el importe del cashback. La tarjeta se actualiza al instante.',
          'El pago no cambia: efectivo, tarjeta bancaria o pago móvil, el escaneo se hace después de cobrar. Cada camarero puede tener su cuenta de gestor, para saber quién da los sellos y llevar una contabilidad separada.',
          'Fija una regla sencilla, como un sello por bebida o por pedido de 20 DH. Las reglas de la promoción también aparecen en la tarjeta, lo que evita discusiones en la caja.',
        ],
      },
      {
        h2: 'Qué medir después del lanzamiento',
        paragraphs: [
          'El panel de control muestra en tiempo real las tarjetas instaladas, los sellos entregados y las recompensas utilizadas. Si las instalaciones se estancan, a menudo es porque el código QR está mal colocado o porque el equipo no ofrece la tarjeta.',
          'Al cabo de dos o tres meses sabrás si la recompensa está bien calibrada: si nadie llega al 10.º sello, el objetivo está demasiado lejos.',
        ],
        bullets: [
          'Las tarjetas instaladas por semana, comparadas con tus tickets.',
          'La proporción de clientes que vuelven después de su primera visita con la tarjeta.',
          'El tiempo entre dos visitas y cómo evoluciona tras los recordatorios automáticos.',
          'Las opiniones recibidas a través del mensaje de control de calidad.',
        ],
      },
    ],
    steps: [
      { t: 'Elige tu recompensa', d: 'Crea la promoción: 10.º café gratis, 5 % de cashback o 10 cafés prepagados. Pruébala en modo sandbox.' },
      { t: 'Diseña la tarjeta con tus colores', d: 'Parte de una de las 111 plantillas y añade logotipo, colores, dirección, enlace a tu carta y reglas de la promoción.' },
      { t: 'Coloca el código QR', d: 'Imprime el PDF A4 generado automáticamente y ponlo en la barra y en las mesas. Comparte el enlace de instalación en Instagram y WhatsApp.' },
      { t: 'Prepara al equipo', d: 'Instala el escáner PWA en los teléfonos de la caja y crea una cuenta de gestor para cada camarero.' },
    ],
    example: {
      title: 'Ejemplo: una cafetería de barrio en Casablanca',
      text: 'Imaginemos una cafetería del Maârif frecuentada por empleados de oficina por la mañana y por estudiantes por la tarde. Lanza una tarjeta de sellos con el 10.º café gratis y coloca el código QR junto a la caja y en cada mesa. El camarero ofrece la tarjeta al dar el cambio. Los habituales que pasan por delante reciben la notificación geolocalizada; los que llevan 28 días sin venir, el recordatorio automático. Durante el Ramadán, el encargado anuncia por mensaje la apertura después del ftour y luego ajusta la regla según las tarjetas instaladas y los cafés regalados.',
    },
    faq: [
      { q: '¿Mis clientes tienen que descargar una aplicación?', a: 'No. El cliente escanea el código QR, rellena un formulario corto y la tarjeta se añade a Apple Wallet en iPhone o a Google Wallet en Android. No hay que instalar nada más.' },
      { q: '¿Cuánto cuesta un programa de fidelidad para una cafetería?', a: 'Los planes empiezan en 390 DH al mes, con tarjetas y notificaciones PUSH ilimitadas. Prueba gratis de 14 días sin tarjeta bancaria y reembolso sin justificación durante 60 días.' },
      { q: '¿El escaneo ralentiza el servicio en las horas punta?', a: 'El escaneo se hace en pocos segundos con el teléfono de la caja, después de cobrar. Coloca el escáner donde paga el cliente y mantén una regla sencilla.' },
      { q: '¿Están protegidos los datos de mis clientes?', a: 'TRYB Loyalty cumple la ley 09-08 y la normativa de la CNDP (N.º D-GC-400/2023). Tú eliges los campos del formulario y solo recoges lo que necesitas, por ejemplo el nombre y el teléfono.' },
    ],
    related: [
      '/carte-fidelite-tampons',
      '/carte-fidelite-cashback',
      '/carte-multipass',
      '/programme-fidelite/boulangerie-patisserie',
      '/news/tpost/tmmk1vkvp1-carte-de-fidlit-quelle-stratgie-adopter',
    ],
  },

  // 2. Peluquerías, barberías, institutos de belleza, hammams, spas, salones de uñas
  {
    slug: '/es/programa-de-fidelidad/salon-de-belleza-barberia',
    key: '/programme-fidelite/salon-beaute-barbier',
    kind: 'industry',
    keyword: 'tarjeta de fidelidad para salón de belleza',
    title: 'Tarjeta de fidelidad para salón de belleza | TRYB Loyalty',
    description:
      'Tarjeta de fidelidad para salón de belleza, barbería, hammam o spa: cortes gratis, bonos, tarjetas regalo y recordatorio a los 28 días. Sin aplicación.',
    h1: 'Tarjeta de fidelidad para salón de belleza, barbería y spa',
    intro:
      'Una tarjeta de fidelidad para salón de belleza debe seguir el ritmo real de tus clientas y clientes: un corte cada tres o cuatro semanas, un peinado antes de cada ocasión, un tratamiento o un hammam de vez en cuando. TRYB Loyalty crea esta tarjeta en Apple Wallet y Google Wallet; se añade escaneando un código QR en el salón, sin descargar ninguna aplicación.',
    pass: { shop: 'Barber Medina', label: 'SELLOS', value: '4 / 6', stamps: 4, color: '#4a1f3d' },
    sections: [
      {
        h2: 'Por qué una tarjeta de fidelidad para salón de belleza en lugar de una de papel',
        paragraphs: [
          'Peluquerías, barberías, institutos de belleza, hammams, spas y salones de uñas viven de la recurrencia. Sin embargo, basta con una agenda llena o con un local nuevo visto en Instagram para que una clienta pruebe en otro sitio. Y la tarjeta de cartón, olvidada en un bolso, no te permite volver a contactarla.',
          'Con una tarjeta digital, cada visita queda registrada, la tarjeta se queda en el teléfono y la instalación crea una ficha de cliente en tu CRM. Puedes pedir la fecha de nacimiento en el formulario de registro para preparar un detalle en el mes de su cumpleaños, y segmentar tu clientela para dirigir tus mensajes.',
          'Para una barbería, también es una forma de afianzar el hábito: cuando el cliente ve que lleva 4 cortes de 6, vuelve con más naturalidad a tu local que al de al lado.',
        ],
      },
      {
        h2: 'Las mecánicas que funcionan en peluquería y estética',
        paragraphs: [
          'Cada oficio de la belleza tiene su ritmo y su ticket medio. Estos son los tipos de tarjetas de TRYB Loyalty que mejor se adaptan.',
          'Para atraer a nuevas clientas, un cupón digital puede ofrecer un descuento en un primer servicio, por ejemplo un 20 % menos en la primera manicura semipermanente en un salón de uñas. Mantén ese cupón separado de la tarjeta de fidelidad: uno atrae y la otra hace volver.',
        ],
        bullets: [
          'Sellos para la barbería y la peluquería masculina: un sello por corte, el 6.º corte gratis o un arreglo de barba gratis en la 5.ª visita.',
          'Bono para los paquetes: 5 peinados, 4 tratamientos faciales o 10 sesiones de depilación vendidos por adelantado y descontados en cada cita.',
          'Multipass para el hammam y el spa: un paquete de 10 entradas prepagadas, que se usa visita tras visita.',
          'Cashback para los institutos con ticket alto: el 5 % de cada servicio se abona en la tarjeta, para usarlo en la próxima cita o en los productos que se venden en el salón.',
          'Tarjeta regalo para regalar un tratamiento: muy pedida antes del Aid, para el Día de la Madre o durante la temporada de bodas.',
        ],
      },
      {
        h2: 'Recordatorios, opiniones y temporadas altas',
        paragraphs: [
          'El recordatorio automático enviado 28 días después de la última visita coincide casi exactamente con el ciclo de un corte o de un arreglo de barba. El cliente recibe una notificación en su pantalla de bloqueo justo cuando empieza a necesitarlo, sin que tengas que pensar en ello.',
          'Una hora después de cada cita, el mensaje de control de calidad propone dejar una opinión: así, un comentario negativo llega a ti en lugar de a las redes sociales.',
          'Los envíos manuales, gratuitos e ilimitados, sirven para repartir mejor la agenda. Antes del Aid, barberías y salones se llenan los dos últimos días: un mensaje una semana antes invita a venir antes. En verano, temporada de bodas, una notificación anuncia tus huecos libres. La tarjeta también puede incluir un enlace de reserva, tu teléfono con un clic y un enlace a tu WhatsApp.',
        ],
      },
      {
        h2: 'En el salón: quién escanea y en qué momento',
        paragraphs: [
          'El gesto se hace en la caja, con la app de escáner PWA instalada en el teléfono del salón o de cada peluquero, sin ningún otro equipo. El empleado escanea la tarjeta, añade el sello o descuenta una sesión del bono, y la tarjeta se actualiza al momento.',
          'Cada empleado puede tener su cuenta de gestor: ves quién ha dado qué, lo que evita los sellos de favor. Para los paquetes pagados por adelantado, escribe en las reglas de la promoción qué incluyen y el periodo de validez previsto.',
          'Los pagos en efectivo siguen siendo habituales en muchos salones de barrio: no cambia nada, la tarjeta funciona con independencia del medio de pago.',
        ],
      },
      {
        h2: 'Los indicadores que conviene seguir',
        paragraphs: [
          'Las estadísticas del panel de control muestran en tiempo real las tarjetas instaladas, las visitas registradas y las recompensas utilizadas. Crúzalas con tu agenda para ver si tus clientes vuelven con más regularidad.',
          'Revísalas cada mes: un bono que no se vende quizá sea demasiado caro, y un recordatorio que no trae a nadie merece otro texto.',
        ],
        bullets: [
          'Las tarjetas instaladas en relación con los clientes atendidos cada semana.',
          'El tiempo entre dos visitas, servicio por servicio.',
          'El número de clientes que reciben el recordatorio de los 28 días y vuelven de verdad.',
          'Las ventas de bonos y tarjetas regalo, sobre todo antes del Aid y en verano.',
          'Las opiniones recibidas después de cada cita.',
        ],
      },
    ],
    steps: [
      { t: 'Elige la mecánica', d: 'Crea tu promoción: 6.º corte gratis, bono de 5 peinados, paquete de hammam o cashback. Pruébala en modo sandbox antes del lanzamiento.' },
      { t: 'Personaliza la tarjeta', d: 'Elige una de las 111 plantillas y añade logotipo, colores, enlace de reserva y teléfono. Cualquier cambio se muestra después en las tarjetas sin volver a emitirlas.' },
      { t: 'Difunde el código QR', d: 'Imprime el PDF A4 generado automáticamente para el espejo, la caja y la sala de espera, y comparte el enlace de instalación en Instagram y WhatsApp.' },
      { t: 'Forma al equipo', d: 'Instala el escáner PWA en los teléfonos del salón y crea una cuenta de gestor para cada empleado, para seguir las visitas de cada uno.' },
    ],
    example: {
      title: 'Ejemplo: una barbería en Rabat',
      text: 'Pensemos en una barbería del barrio Hassan, en Rabat, con dos sillones y clientes habituales que vienen cada tres semanas. Lanza una tarjeta de sellos: el 6.º corte es gratis. El código QR está pegado en el espejo, el enlace se comparte por WhatsApp y cada visita se escanea con su teléfono. Los clientes que no han vuelto en 28 días reciben automáticamente un recordatorio. Diez días antes del Aid, envía un mensaje para invitar a venir a principios de semana en lugar de la víspera. Después añade una tarjeta regalo para quienes quieren regalar un corte y un arreglo de barba a un familiar o amigo.',
    },
    faq: [
      { q: '¿Qué tarjeta de fidelidad elegir para una barbería?', a: 'La tarjeta de sellos es la más sencilla: un sello por corte y un corte gratis al cabo de 5 o 6 visitas. Si vendes paquetes pagados por adelantado, la tarjeta de bono descuenta los cortes restantes.' },
      { q: '¿Puedo vender bonos de tratamientos con la tarjeta?', a: 'Sí. El cliente paga el bono en el salón como siempre y luego cargas la tarjeta de bono o multipass con el número de sesiones. Cada cita descuenta una sesión y el cliente ve en su teléfono cuántas le quedan.' },
      { q: '¿Cómo recupero a una clienta que ya no viene?', a: 'El recordatorio automático se envía 28 días después de la última visita. También puedes enviar manualmente una notificación PUSH gratuita a toda tu clientela o a un segmento de tu CRM.' },
      { q: '¿La tarjeta funciona en iPhone y Android?', a: 'Sí, se añade a Apple Wallet en iPhone y a Google Wallet en Android, sin descargar ninguna aplicación. El cliente solo tiene que escanear el código QR que tienes en el salón.' },
      { q: '¿Cuánto cuesta una tarjeta de fidelidad para un salón?', a: 'Desde 390 DH al mes, con tarjetas y notificaciones PUSH ilimitadas. La prueba gratis dura 14 días, sin tarjeta bancaria.' },
    ],
    related: [
      '/carte-fidelite-tampons',
      '/carte-abonnement-fidelite',
      '/carte-cadeau-numerique',
      '/coupon-numerique',
      '/programme-fidelite/salle-de-sport',
    ],
  },

  // 3. Parafarmacias
  {
    slug: '/es/programa-de-fidelidad/parafarmacia',
    key: '/programme-fidelite/parapharmacie',
    kind: 'industry',
    keyword: 'programa de fidelidad para parafarmacias en Marruecos',
    title: 'Programa de fidelidad para parafarmacias en Marruecos',
    description:
      'Programa de fidelidad para parafarmacias en Marruecos: cashback, puntos, descuento y tarjeta regalo en Apple y Google Wallet, PUSH gratis. Prueba de 14 días.',
    h1: 'Programa de fidelidad para parafarmacias en Marruecos: haz que tus clientes vuelvan',
    intro:
      'Un programa de fidelidad para parafarmacias en Marruecos debe adaptarse a la forma en que compran tus clientes: una crema solar antes del verano, una rutina de cuidado facial, pañales y toallitas para el bebé cada mes. TRYB Loyalty crea esta tarjeta en Apple Wallet y Google Wallet; se añade escaneando un código QR en el mostrador, sin descargar ninguna aplicación.',
    pass: { shop: 'Parapharmacie du Centre', label: 'CASHBACK', value: '86,40 DH', color: '#0f4c45' },
    sections: [
      {
        h2: 'Por qué un programa de fidelidad para parafarmacias en Marruecos',
        paragraphs: [
          'Dermocosmética, higiene, cuidado del bebé, productos solares, cuidado capilar, marcas de belleza: una parafarmacia vende productos que sus clientes vuelven a comprar con regularidad, pero que pueden encontrar en otro sitio. En Casablanca, Rabat o Marrakech, las mismas referencias suelen estar a dos calles de tu local o en internet. Lo que hace que el cliente vuelva a tu parafarmacia es el consejo en el mostrador y un buen motivo para no comparar en cada compra.',
          'La tarjeta digital da ese motivo. Se queda en el teléfono, muestra el saldo actualizado después de cada visita y cada instalación crea una ficha en tu CRM. Por fin sabes quién vuelve y con qué frecuencia, y puedes escribir a tus clientes sin pagar SMS.',
        ],
      },
      {
        h2: 'Cashback, puntos o descuento: qué tarjeta para una parafarmacia',
        paragraphs: [
          'La cesta varía mucho de un cliente a otro: un gel de ducha, una rutina de cuidado completa, un lote de productos para el bebé. Por eso, las mecánicas basadas en el importe gastado suelen ser más justas que los sellos. TRYB Loyalty ofrece 8 tipos de tarjetas; estos son los que mejor encajan.',
        ],
        bullets: [
          'Cashback: el 5 % de cada compra se abona en la tarjeta, para usarlo en la próxima visita. Una cesta de 400 DH genera 20 DH.',
          'Recompensas (puntos): 1 punto por cada dírham gastado, canjeable por un producto gratis, un neceser de viaje o un surtido de muestras.',
          'Descuento por niveles: un 5 % desde el registro y luego un 10 % a partir de un importe acumulado que tú fijas.',
          'Sellos para las compras repetidas: el 10.º paquete de pañales o de toallitas gratis, por ejemplo.',
          'Tarjeta regalo: un importe para regalar en cuidados y cosmética, muy pedida para el Aid, el Día de la Madre o un nacimiento.',
        ],
      },
      {
        h2: 'Consejo, muestras y recomendación: prolongar la relación',
        paragraphs: [
          'En una parafarmacia, el consejo en el mostrador cuenta tanto como el precio. La tarjeta lo prolonga: puedes añadir un enlace a tus consejos de rutina en Instagram, tu número de teléfono con un clic, un enlace de WhatsApp y la ruta hasta la tienda.',
          'Las muestras pasan a ser una recompensa en lugar de un regalo repartido sin más: una muestra de una gama nueva ofrecida al registrarse o en la 5.ª visita da al cliente un motivo para instalar la tarjeta y después volver a comprar el formato completo.',
          'El programa de recomendación, incluido a partir del plan Grow, permite a tus clientes compartir la tarjeta con una amiga, una hermana o una madre primeriza, y ganar puntos o una bonificación que tú defines.',
        ],
      },
      {
        h2: 'Notificaciones PUSH: temporada solar, Ramadán, Aid y vuelta al cole',
        paragraphs: [
          'Cada tarjeta instalada es un canal directo a la pantalla de bloqueo de tu cliente, con notificaciones PUSH gratuitas e ilimitadas. Después de cada visita, el mensaje de transacción muestra el nuevo saldo de cashback o de puntos; una hora después, el control de calidad invita a dar su opinión. Si no ha comprado en 28 días, el cliente recibe un recordatorio automático. A menos de 100 metros de la tienda, la notificación geolocalizada anuncia una acción en curso.',
          'Los envíos manuales siguen el calendario de la parafarmacia. Antes del verano, un mensaje a un segmento de tu CRM, por ejemplo los clientes que vinieron durante la temporada solar del año pasado, anuncia la llegada de las nuevas gamas. Durante el Ramadán, indicas tu horario después del ftour; antes del Aid, presentas tus cofres y tus tarjetas regalo. En la vuelta al cole, toca la higiene y el cuidado de los niños.',
          'Limítate a la información comercial: productos, horarios, ofertas y saldo disponible, sin prometer efectos sobre la piel o la salud.',
        ],
      },
      {
        h2: 'En la caja: un escaneo después de cobrar',
        paragraphs: [
          'No hay que comprar ningún terminal: la app de escáner PWA se instala en el smartphone o la tableta de la caja. Después de cobrar, la asesora escanea la tarjeta e introduce el importe del ticket o añade un sello; la tarjeta se actualiza al instante.',
          'El pago no cambia: el cliente paga en la caja como siempre, o en tu propia web con tu propia pasarela de pago si vendes online. La API, los webhooks y Zapier, según el plan, permiten entonces abonar la tarjeta automáticamente.',
          'En cuanto a los datos, la plataforma cumple la ley 09-08 y la normativa de la CNDP (N.º D-GC-400/2023). El formulario de registro puede limitarse al nombre, el teléfono y la fecha de nacimiento, para tener un detalle en el mes del cumpleaños.',
        ],
      },
    ],
    steps: [
      { t: 'Elige la mecánica', d: 'Cashback, puntos, descuento o sellos: crea la promoción adaptada a tu cesta media y pruébala en modo sandbox.' },
      { t: 'Personaliza la tarjeta', d: 'Parte de una de las 111 plantillas y añade logotipo, colores, horario, teléfono, enlace de Instagram y reglas de la promoción.' },
      { t: 'Coloca el código QR', d: 'Imprime el PDF A4 generado automáticamente para la caja, la sección de solares y el escaparate, y comparte el enlace por WhatsApp.' },
      { t: 'Prepara al equipo', d: 'Instala el escáner PWA en los puestos de caja y crea una cuenta de gestor para cada asesora o asesor.' },
    ],
    example: {
      title: 'Ejemplo: una parafarmacia en Casablanca',
      text: 'Imaginemos una parafarmacia de barrio en Casablanca, con una sección de dermocosmética y un espacio para bebés. Lanza una tarjeta de cashback del 5 % y coloca el código QR en la caja y junto a los productos solares. La asesora ofrece la tarjeta en cada visita y regala una muestra al registrarse. A principios de junio, un mensaje anuncia las nuevas gamas solares; antes del Aid, otro presenta los cofres y la tarjeta regalo. La encargada revisa cada mes las tarjetas instaladas y el cashback utilizado.',
    },
    faq: [
      { q: '¿Qué tarjeta de fidelidad elegir para una parafarmacia?', a: 'El cashback suele ser lo más sencillo: el 5 % de cada compra se convierte en un importe en dírhams para usar en la próxima visita. Los puntos encajan si quieres ofrecer recompensas concretas.' },
      { q: '¿Mis clientes tienen que descargar una aplicación?', a: 'No. Escanean el código QR, rellenan un formulario corto y la tarjeta se añade a Apple Wallet en iPhone o a Google Wallet en Android.' },
      { q: '¿Puedo vender tarjetas regalo?', a: 'Sí. El cliente paga en la caja, o en tu propia web con tu propia pasarela de pago, y luego emites la tarjeta regalo digital por el importe elegido, por ejemplo 300 o 500 DH.' },
      { q: '¿Están protegidos los datos de mis clientes?', a: 'TRYB Loyalty cumple la ley 09-08 y la normativa de la CNDP (N.º D-GC-400/2023). Tú eliges los campos del formulario y solo recoges lo necesario, como el nombre y el teléfono.' },
      { q: '¿Cuánto cuesta un programa de fidelidad para una parafarmacia?', a: 'Desde 390 DH al mes, con tarjetas y notificaciones PUSH ilimitadas. Prueba gratis de 14 días sin tarjeta bancaria y reembolso sin justificación durante 60 días.' },
    ],
    related: [
      '/carte-fidelite-cashback',
      '/carte-fidelite-points',
      '/carte-remise-fidelite',
      '/carte-cadeau-numerique',
      '/programme-fidelite/boutique-commerce',
    ],
  },

  // 4. Gimnasios, clubes, estudios de yoga y crossfit
  {
    slug: '/es/programa-de-fidelidad/gimnasio',
    key: '/programme-fidelite/salle-de-sport',
    kind: 'industry',
    keyword: 'tarjeta de fidelidad para gimnasio',
    title: 'Tarjeta de fidelidad para gimnasio | TRYB Loyalty',
    description:
      'Tarjeta de fidelidad para gimnasio: bono de 10 sesiones, control de visitas, recomendación y recordatorios a socios inactivos, en Apple y Google Wallet.',
    h1: 'Tarjeta de fidelidad para gimnasio: sesiones, bonos y recomendación',
    intro:
      'Una tarjeta de fidelidad para gimnasio sirve sobre todo para una cosa: que tus socios sigan viniendo después del primer mes. TRYB Loyalty pone el bono de 10 sesiones, el control de visitas y los recordatorios en Apple Wallet y Google Wallet; se añaden escaneando un código QR en la recepción, sin descargar ninguna aplicación.',
    pass: { shop: 'Studio Fit', label: 'SESIONES', value: '6 / 10', stamps: 6, color: '#1f2a44' },
    sections: [
      {
        h2: 'Por qué una tarjeta de fidelidad para gimnasio',
        paragraphs: [
          'En un gimnasio, el verdadero reto no es atraer inscritos en septiembre o en enero, sino conservarlos. Un socio que espacia sus sesiones acaba por no venir y luego no renueva. Clubes, estudios de yoga, boxes de crossfit y gimnasios de barrio conocen el mismo patrón, tanto en Casablanca como en Tánger o Agadir.',
          'Una tarjeta digital hace visible la asistencia, para el socio y para ti. Cada visita queda registrada, la tarjeta muestra lo que queda de un bono y el CRM te indica quién lleva varias semanas sin venir. Esa información es la que te permite actuar antes de que no renueve.',
          'Para los socios, la tarjeta está en el teléfono, con un enlace al horario de clases, el número de la recepción con un clic y la ruta hasta el gimnasio.',
        ],
      },
      {
        h2: 'Bono de sesiones, suscripción o puntos: las mecánicas adecuadas',
        paragraphs: [
          'El tipo de tarjeta depende de cómo vendas tus clases y tus entradas. TRYB Loyalty ofrece 8 tipos de tarjetas; cinco encajan bien con el deporte.',
          'Para una cuota mensual clásica, la tarjeta puede servir como carné de socio y contador de asistencia, con las condiciones de la cuota escritas en las reglas de la promoción. Un cambio de tarifa o de horario se muestra después en todas las tarjetas, sin volver a emitirlas.',
        ],
        bullets: [
          'Bono para los paquetes de clases: un bono de 10 sesiones de yoga, pilates o boxeo, que se descuenta en cada clase. El socio ve en tiempo real cuántas le quedan.',
          'Multipass para las entradas prepagadas: un paquete de 10 entradas a la sala de musculación o a la piscina, que se consume visita tras visita.',
          'Sellos para premiar la constancia: un sello por sesión y una sesión con entrenador gratis en la 10.ª visita.',
          'Recompensas (puntos) para los clubes que también venden bebidas, suplementos o ropa: puntos por cada dírham gastado, canjeables por ventajas.',
          'Cupón para la sesión de prueba: una primera sesión gratis o a precio reducido para un nuevo visitante.',
        ],
      },
      {
        h2: 'Recomendación y recordatorios: las dos palancas de un gimnasio',
        paragraphs: [
          'El boca a boca cuenta mucho en el deporte: es más fácil apuntarse con un amigo. Con el programa de recomendación, el socio comparte la tarjeta con alguien cercano y gana puntos o una bonificación que tú defines. Amplías tu base de clientes sin presupuesto publicitario. La recomendación está incluida a partir del plan Grow.',
          'El recordatorio automático enviado 28 días después de la última visita es la señal de un socio que se está desenganchando. El mensaje puede proponer una clase de prueba, una sesión con un entrenador o simplemente recordar el horario. El mensaje de control de calidad, enviado una hora después de la sesión, te avisa enseguida de un vestuario descuidado o de una clase demasiado llena.',
          'El calendario deportivo en Marruecos tiene sus momentos clave. Durante el Ramadán, muchos trasladan su entrenamiento a después del ftour o a última hora de la noche: una notificación manual, gratuita, anuncia los nuevos horarios. Después del Aid, en la vuelta de septiembre y antes del verano, un mensaje dirigido a los socios inactivos impulsa la vuelta a los entrenamientos.',
        ],
      },
      {
        h2: 'En la recepción: escanear cada visita',
        paragraphs: [
          'La recepción instala la app de escáner PWA en una tableta o un teléfono. Al llegar, el socio muestra su tarjeta, el recepcionista o el entrenador la escanea y descuenta una sesión o añade un sello. No hay que fabricar tarjetas de acceso ni comprar lectores.',
          'Cada entrenador o recepcionista puede tener su cuenta de gestor. Los clubes que tienen un software de gestión pueden conectar TRYB Loyalty mediante la API, los webhooks o Zapier, según el plan.',
          'La cuota se paga como hoy, en efectivo, con tarjeta o por transferencia; después, la tarjeta digital registra las sesiones y las visitas.',
        ],
      },
      {
        h2: 'Los indicadores que debes vigilar',
        paragraphs: [
          'El panel de control te da el número de tarjetas instaladas, de sesiones descontadas y de recompensas utilizadas. Para un gimnasio, hay tres preguntas que cuentan más que las demás: cuántos socios vienen cada semana, cuántos se desenganchan y cuántos vuelven después de un recordatorio.',
          'Sigue estas cifras antes y después de cada periodo delicado, como el Ramadán o el verano, para saber qué mensajes hacen volver a tus socios.',
        ],
        bullets: [
          'La asistencia media por socio y por mes.',
          'El número de socios sin visitas en los últimos 28 días.',
          'Las renovaciones de bonos de sesiones y de cuotas.',
          'Las altas que llegan por recomendación.',
        ],
      },
    ],
    steps: [
      { t: 'Elige la fórmula', d: 'Crea una tarjeta de bono de 10 sesiones, una tarjeta de sellos de asistencia o una tarjeta de puntos, y pruébala en modo sandbox.' },
      { t: 'Personaliza la tarjeta', d: 'Elige una de las 111 plantillas y añade el logotipo del gimnasio, tus colores, el enlace al horario o a las reservas y el teléfono de la recepción.' },
      { t: 'Registra a tus socios', d: 'Coloca el PDF A4 con el código QR en la recepción y en los vestuarios, importa tu base de socios actual y comparte el enlace de instalación en tus redes.' },
      { t: 'Escanea en cada visita', d: 'Instala el escáner PWA en la recepción y crea una cuenta de gestor para cada entrenador o recepcionista.' },
    ],
    example: {
      title: 'Ejemplo: un estudio de yoga en Tánger',
      text: 'Pensemos en un estudio de yoga en Tánger que vende clases sueltas y bonos. Sustituye sus tarjetas de cartón por una tarjeta de bono de 10 sesiones: el alumno paga su bono en la recepción, la tarjeta se carga y cada clase descuenta una sesión. El código QR está en la entrada y el enlace se comparte en el grupo de WhatsApp de los alumnos. Los alumnos que llevan 28 días sin clase reciben un recordatorio automático, y el estudio envía cada domingo el horario de la semana. Durante el Ramadán, anuncia por notificación sus sesiones de noche después del ftour. También activa la recomendación para que cada alumno pueda invitar a una amiga.',
    },
    faq: [
      { q: '¿Se puede gestionar un bono de 10 sesiones con TRYB Loyalty?', a: 'Sí. La tarjeta de bono muestra el número de sesiones restantes y se descuenta en cada visita con el escáner. El socio ve su saldo en Apple Wallet o Google Wallet.' },
      { q: '¿Cómo recupero a los socios que ya no vienen?', a: 'Se envía una notificación automática 28 días después de la última visita. También puedes enviar gratis un mensaje manual a toda tu base o a un segmento de tu CRM.' },
      { q: '¿La recomendación está incluida?', a: 'El programa de recomendación está disponible a partir del plan Grow. El socio comparte la tarjeta con alguien cercano y recibe puntos o una bonificación que tú defines.' },
      { q: '¿Hace falta un lector de tarjetas de acceso?', a: 'No. La app de escáner PWA funciona en un smartphone o una tableta, con la cámara. No se necesita ningún equipo adicional.' },
      { q: '¿Cuánto cuesta una tarjeta de fidelidad para un gimnasio?', a: 'Desde 390 DH al mes, con tarjetas y notificaciones PUSH ilimitadas. Prueba gratis de 14 días sin tarjeta bancaria y posibilidad de reembolso sin justificación durante 60 días.' },
    ],
    related: [
      '/carte-abonnement-fidelite',
      '/carte-multipass',
      '/carte-fidelite-points',
      '/coupon-numerique',
      '/programme-fidelite/salon-beaute-barbier',
    ],
  },

  // 5. Tiendas: moda, calzado, concept stores, tiendas gourmet, comercio de proximidad
  {
    slug: '/es/programa-de-fidelidad/tienda',
    key: '/programme-fidelite/boutique-commerce',
    kind: 'industry',
    keyword: 'programa de fidelidad para tiendas',
    title: 'Programa de fidelidad para tiendas | TRYB Loyalty',
    description:
      'Programa de fidelidad para tiendas: cashback, puntos, descuento o tarjeta regalo para moda, concept stores y comercios de proximidad en Marruecos.',
    h1: 'Programa de fidelidad para tiendas: moda, concept stores y comercios de barrio',
    intro:
      'Un programa de fidelidad para tiendas debe premiar tanto al cliente que viene tres veces al año y gasta mucho como al del barrio que pasa cada semana. TRYB Loyalty adapta la tarjeta a estos dos casos, en Apple Wallet y Google Wallet; se añade escaneando un código QR en la caja, sin descargar ninguna aplicación.',
    pass: { shop: 'Concept Store', label: 'PUNTOS', value: '1240 pts', color: '#33285a' },
    sections: [
      {
        h2: 'Un programa de fidelidad para tiendas adaptado a tu ritmo de venta',
        paragraphs: [
          'Una tienda de moda en Casablanca, un concept store en Marrakech, una tienda gourmet en Rabat o un pequeño supermercado de barrio no tienen los mismos clientes. Unos los ven pocas veces al año, para el Aid o la vuelta al cole; otros, cada semana.',
          'En ambos casos, el problema es el mismo: no sabes quién vuelve. La tarjeta digital crea una ficha de cliente con cada instalación, registra cada compra y te permite volver a contactar a tus clientes gratis por notificación PUSH, sin pasar por SMS de pago.',
          'También sustituye los descuentos improvisados en la caja. En lugar de hacer una rebaja caso por caso, aplicas una regla escrita, visible en la tarjeta, igual para todos.',
        ],
      },
      {
        h2: 'Cashback, puntos o descuento: cómo elegir',
        paragraphs: [
          'Cuando la cesta es alta y las visitas espaciadas, las mecánicas basadas en el importe gastado son las más justas. Cuando la cesta es pequeña y frecuente, la sencillez cuenta más.',
          'El cashback tiene una ventaja sobre el descuento inmediato: el valor se queda en tu tienda y se gasta en la siguiente visita, lo que crea un motivo para volver. El descuento por niveles, en cambio, sirve para distinguir a tus mejores clientes sin tocar tus precios.',
        ],
        bullets: [
          'Cashback para la moda y el calzado: el 5 % de cada compra se abona en la tarjeta. Un par de zapatos de 800 DH genera 40 DH para gastar en la próxima compra.',
          'Recompensas (puntos) para el concept store y la tienda gourmet: 1 punto por cada dírham gastado, canjeable por un producto o un vale de compra.',
          'Descuento por niveles para los mejores clientes: un 5 % desde el registro y un 10 % a partir de un importe acumulado que tú fijas.',
          'Sellos para el comercio de proximidad: un sello por compra de más de 50 DH y un producto gratis en la 10.ª.',
          'Tarjeta regalo y cupón: una tarjeta regalo de 300 o 500 DH para el Aid y los cumpleaños, un cupón para atraer nuevos clientes en la apertura o durante las rebajas.',
        ],
      },
      {
        h2: 'Los momentos clave del comercio en Marruecos',
        paragraphs: [
          'El calendario comercial marroquí se presta muy bien a las notificaciones manuales. Las semanas previas al Aid el Fitr son las de la ropa nueva para los niños y los trajes de fiesta; la vuelta al cole de septiembre concentra las compras de zapatos y mochilas; el verano trae las bodas y la vuelta de los marroquíes residentes en el extranjero. Un mensaje enviado al segmento adecuado, en el momento adecuado, no cuesta nada con las notificaciones PUSH.',
          'Durante el Ramadán, los horarios cambian y muchas tiendas abren hasta tarde después del ftour: una notificación anuncia tu horario de noche. La notificación geolocalizada, que se activa a menos de 100 metros de la tienda, es especialmente útil en una calle comercial o un centro comercial, donde el cliente a menudo pasa por delante sin entrar.',
          'El recordatorio automático 28 días después de la última compra encaja con los comercios de proximidad. Para la moda, da prioridad a los mensajes ligados a las colecciones, y al control de calidad una hora después de la compra para recoger opiniones.',
        ],
      },
      {
        h2: 'En la caja: un gesto sencillo, sea cual sea el pago',
        paragraphs: [
          'El vendedor abre la app de escáner PWA en su teléfono o en la tableta de la caja, escanea la tarjeta del cliente e introduce el importe del ticket o añade un sello. Efectivo, tarjeta bancaria o pago móvil: el medio de pago no cambia nada.',
          'Cada vendedor puede tener su cuenta de gestor, para seguir la actividad por empleado o por tienda; si tienes varias tiendas, la misma tarjeta funciona en todas, según las geolocalizaciones de tu plan. Si vendes online, la API, los webhooks y Zapier conectan tu web o tu caja para dar los puntos automáticamente.',
          '¿Ya tienes un fichero de clientes? Impórtalo para emitir tarjetas en pocos minutos.',
        ],
      },
      {
        h2: 'Las cifras que conviene seguir',
        paragraphs: [
          'Las estadísticas integradas muestran el número de tarjetas instaladas, los importes abonados y las recompensas utilizadas. Crúzalas con tus ventas para ver el efecto real del programa en tu facturación.',
          'Si el cashback se acumula sin gastarse, recuerda el saldo por notificación antes de una nueva colección. Si pocos clientes instalan la tarjeta, haz que se ofrezca siempre en la caja.',
        ],
        bullets: [
          'La proporción de tickets asociados a una tarjeta de fidelidad.',
          'La frecuencia de compra de los titulares de tarjeta.',
          'La tasa de uso del cashback o de los puntos.',
          'Las ventas de tarjetas regalo antes del Aid y de las fiestas.',
        ],
      },
    ],
    steps: [
      { t: 'Elige la mecánica', d: 'Cashback, puntos, descuento o sellos: crea la promoción que corresponde a tu cesta media y pruébala en modo sandbox.' },
      { t: 'Crea la tarjeta', d: 'Parte de una de las 111 plantillas y añade logotipo, colores, dirección, enlace a tu Instagram o a tu web y las reglas de la promoción.' },
      { t: 'Registra a tus clientes', d: 'Coloca el PDF A4 con el código QR en la caja y en el probador, importa tu fichero de clientes y comparte el enlace en tus redes y por WhatsApp.' },
      { t: 'Prepara a tus vendedores', d: 'Instala el escáner PWA en los teléfonos de la tienda y crea una cuenta de gestor para cada vendedor.' },
    ],
    example: {
      title: 'Ejemplo: una zapatería en Casablanca',
      text: 'Imaginemos una zapatería del Maârif, en Casablanca, con una clientela de familias. Sustituye los descuentos concedidos caso por caso por un cashback del 5 % abonado en la tarjeta. El vendedor ofrece la tarjeta en cada paso por caja y escanea el ticket. Tres semanas antes del Aid el Fitr, el encargado envía una notificación a los titulares de tarjeta para presentar la colección infantil y recordar su saldo disponible. A finales de agosto, un segundo mensaje se centra en la vuelta al cole. Añade una tarjeta regalo de 300 DH para los clientes que buscan un regalo.',
    },
    faq: [
      { q: '¿Qué tarjeta de fidelidad elegir para una tienda de ropa?', a: 'El cashback suele ser lo más adecuado: premia el importe gastado y hace que el cliente vuelva para usar su saldo. Para distinguir a los mejores clientes, también es posible un descuento por niveles.' },
      { q: '¿Puedo usar la tarjeta en varias tiendas?', a: 'Sí. La tarjeta funciona en todos tus puntos de venta, con una cuenta de gestor para cada vendedor. El número de geolocalizaciones y de gestores depende del plan.' },
      { q: 'También vendo online, ¿es compatible?', a: 'Sí. Mediante la API, los webhooks o Zapier, puedes conectar tu tienda online para dar los puntos automáticamente; la API está incluida a partir del plan Business. También puedes emitir tarjetas con un widget en tu web.' },
      { q: 'Mis clientes pagan en efectivo, ¿es un problema?', a: 'No. El escaneo de la tarjeta se hace después de cobrar, sea cual sea el medio de pago.' },
      { q: '¿Cuánto cuesta un programa de fidelidad para una tienda?', a: 'Desde 390 DH al mes, con tarjetas y notificaciones PUSH ilimitadas. Prueba gratis de 14 días sin tarjeta bancaria.' },
    ],
    related: [
      '/carte-fidelite-cashback',
      '/carte-fidelite-points',
      '/carte-remise-fidelite',
      '/carte-cadeau-numerique',
      '/programme-fidelite/parapharmacie',
    ],
  },

  // 6. Panaderías, pastelerías, msemen y baghrir, bollería
  {
    slug: '/es/programa-de-fidelidad/panaderia-pasteleria',
    key: '/programme-fidelite/boulangerie-patisserie',
    kind: 'industry',
    keyword: 'tarjeta de fidelidad para panadería',
    title: 'Tarjeta de fidelidad para panadería | TRYB Loyalty',
    description:
      'Tarjeta de fidelidad para panadería y pastelería: sellos, packs prepagados y PUSH gratis para el Ramadán y el Aid, en Apple y Google Wallet. Sin app.',
    h1: 'Tarjeta de fidelidad para panadería y pastelería, sin papel ni aplicación',
    intro:
      'Una tarjeta de fidelidad para panadería debe ir tan rápido como tu mostrador por la mañana: un cliente, un pan, unos segundos. TRYB Loyalty pone esta tarjeta en Apple Wallet y Google Wallet; se añade escaneando un código QR junto a la caja, sin descargar ninguna aplicación, y te permite avisar a tus clientes gratis antes del Ramadán y del Aid.',
    pass: { shop: 'Boulangerie du Quartier', label: 'SELLOS', value: '8 / 10', stamps: 8, color: '#6a3d14' },
    sections: [
      {
        h2: 'Por qué una tarjeta de fidelidad digital para panadería',
        paragraphs: [
          'La panadería es el comercio de la frecuencia: algunos clientes pasan cada día a por el pan, otros el fin de semana a por la bollería, el msemen o el baghrir del desayuno. A menudo vienen porque estás en su camino. El día que abre otra panadería en la esquina, ese hábito puede cambiar muy rápido.',
          'La tarjeta de papel se pierde y no te dice nada de tus clientes. La tarjeta digital se queda en el teléfono, se actualiza en cada visita y crea una ficha en tu CRM, lo que te permite escribir gratis a tus clientes habituales.',
          'Para una pastelería, la lógica es un poco distinta: las visitas son menos frecuentes, pero la cesta es más alta, con tartas de cumpleaños, bandejas de dulces marroquíes o pedidos para las fiestas. La tarjeta debe premiar estos dos comportamientos.',
        ],
      },
      {
        h2: 'Sellos, multipass o puntos: las mecánicas adecuadas',
        paragraphs: [
          'El ticket medio de una panadería es bajo y la frecuencia alta: la mecánica debe entenderse en un segundo en el mostrador, tanto por el cliente como por la dependienta.',
          'Fija un importe mínimo para el sello; si no, un pan de pocos dírhams cuenta lo mismo que un pedido de 80 DH. Y empieza con una sola promoción: tu equipo la recordará más fácilmente en los momentos de más trabajo.',
        ],
        bullets: [
          'Sellos para el pan y la bollería: un sello por compra a partir de 15 DH y una pieza de bollería o un desayuno gratis en la 10.ª visita.',
          'Multipass para los habituales: un paquete de 10 desayunos prepagados, que se consume día tras día. El cliente paga una vez y ya no busca el cambio.',
          'Recompensas (puntos) para la pastelería: puntos por cada dírham gastado, canjeables por una caja de pasteles o un descuento en un pedido.',
          'Tarjeta regalo para las ocasiones: un importe para regalar una tarta de cumpleaños, por un nacimiento o una bandeja de fiesta.',
          'Cupón para una apertura: una pieza de bollería gratis en la primera compra para dar a conocer tu panadería.',
        ],
      },
      {
        h2: 'Ramadán y Aid: los periodos en los que la tarjeta cuenta más',
        paragraphs: [
          'El Ramadán suele ser el mes de más trabajo para una panadería-pastelería marroquí: msemen, harcha, baghrir, chebakia, sellou y pan para el ftour, con la afluencia concentrada a última hora de la tarde. Una notificación PUSH manual enviada unos días antes del comienzo del mes puede anunciar tu horario, tus especialidades y la posibilidad de encargar por adelantado. Además, la tarjeta incluye tu número de teléfono con un clic.',
          'Antes del Aid el Fitr, los pedidos de pastas secas, cuernos de gacela y ghriba llegan en masa. Un mensaje enviado una o dos semanas antes permite repartir los pedidos en lugar de recibirlos todos la víspera. Después de las fiestas, el recordatorio automático 28 días después de la última compra reactiva a los clientes que no han vuelto.',
          'El resto del año, la notificación geolocalizada a menos de 100 metros recuerda a los que pasan por delante tu hornada de la mañana, y el control de calidad una hora después de la compra te informa sobre un producto o la atención.',
        ],
      },
      {
        h2: 'En el mostrador: rápido incluso en las horas punta',
        paragraphs: [
          'La dependienta o el dependiente abre la app de escáner PWA en el teléfono de la tienda, escanea la tarjeta que muestra el cliente y añade un sello o descuenta una unidad del multipass. La operación dura unos segundos y se hace después del pago, tanto en efectivo como con tarjeta.',
          'En los picos de la mañana y de antes del ftour, coloca el código QR de registro bien a la vista, para que los nuevos clientes instalen la tarjeta mientras esperan su turno. Cada empleado puede tener su cuenta de gestor, para seguir los sellos que da cada persona.',
          'Si tienes varios puntos de venta, la misma tarjeta funciona en todos, con un número de geolocalizaciones que depende del plan.',
        ],
      },
      {
        h2: 'Qué medir',
        paragraphs: [
          'El panel de control te muestra en tiempo real las tarjetas instaladas, los sellos entregados y las recompensas utilizadas. Para una panadería, la pregunta principal es sencilla: ¿tus clientes habituales vienen más a menudo y vuelven después de una ausencia?',
          'Compara estas cifras de un periodo a otro, por ejemplo de un Ramadán al siguiente, para saber qué mensajes y qué recompensas funcionan de verdad en tu panadería.',
        ],
        bullets: [
          'El número de tarjetas instaladas cada semana.',
          'La frecuencia de visita de los titulares de tarjeta.',
          'Los packs multipass vendidos y renovados.',
          'Los pedidos de fiesta recibidos después de tus notificaciones de Ramadán y del Aid.',
        ],
      },
    ],
    steps: [
      { t: 'Crea la promoción', d: 'Sellos, multipass o puntos: define la regla, por ejemplo un sello por compra a partir de 15 DH y una pieza de bollería gratis en la 10.ª. Pruébala en modo sandbox.' },
      { t: 'Personaliza la tarjeta', d: 'Elige una de las 111 plantillas y añade tu logotipo, tus colores, tu horario, tu teléfono y un enlace a tu página de Instagram.' },
      { t: 'Coloca el código QR', d: 'Imprime el PDF A4 generado automáticamente y ponlo en el escaparate y junto a la caja. Comparte el enlace de instalación con tus clientes por WhatsApp.' },
      { t: 'Escanea en cada visita', d: 'Instala el escáner PWA en el teléfono del mostrador y crea una cuenta de gestor para cada empleado.' },
    ],
    example: {
      title: 'Ejemplo: una panadería-pastelería en Agadir',
      text: 'Pensemos en una panadería-pastelería de barrio en Agadir. Lanza una tarjeta de sellos: un sello por compra a partir de 15 DH y una pieza de bollería gratis en la 10.ª, con el código QR en la caja y en el escaparate. Una semana antes del Ramadán, la encargada envía una notificación para anunciar el msemen, la chebakia y el horario de antes del ftour, con el número de teléfono para hacer encargos. Diez días antes del Aid, un segundo mensaje invita a reservar las bandejas de pasteles. Cada semana revisa las tarjetas instaladas y los sellos entregados.',
    },
    faq: [
      { q: '¿Qué recompensa ofrecer en una panadería?', a: 'Una recompensa sencilla e inmediata: una pieza de bollería, un pan especial o un desayuno gratis en la 10.ª visita. Fija un importe mínimo por sello para que la recompensa siga siendo compatible con tus márgenes.' },
      { q: '¿El escaneo no va a ralentizar la cola por la mañana?', a: 'El escaneo dura unos segundos con el teléfono de la caja. Los nuevos clientes pueden instalar la tarjeta escaneando el código QR mientras esperan su turno.' },
      { q: '¿Sabrán usarla mis clientes de más edad?', a: 'La tarjeta se añade escaneando un código QR, sin aplicación; después basta con enseñar la pantalla en la caja. Tu equipo puede ayudar a instalarla la primera vez.' },
      { q: '¿Puedo vender packs prepagados?', a: 'Sí, con la tarjeta multipass: el cliente paga un pack, por ejemplo 10 desayunos, y cada visita descuenta una unidad. Ve el saldo restante en Apple Wallet o Google Wallet.' },
      { q: '¿Cuánto cuesta una tarjeta de fidelidad para una panadería?', a: 'Desde 390 DH al mes, con notificaciones PUSH ilimitadas incluidas. Prueba gratis de 14 días sin tarjeta bancaria y reembolso sin justificación durante 60 días.' },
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
