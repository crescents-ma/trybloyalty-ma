import type { PageCopy } from './types';

// Spanish copy, adapted from fr.ts (the master copy) for Spanish-speaking business owners in Morocco.
const es: PageCopy = {
  home: {
    meta: {
      title: 'Tarjeta de fidelidad digital en Marruecos | TRYB Loyalty',
      description: 'TRYB Loyalty es la plataforma de fidelización n.º 1 en Marruecos. Crea tarjetas de fidelidad digitales a tu medida para vender más y fidelizar a tus clientes.',
      ogTitle: 'Creador de tarjetas de fidelidad digitales para Apple Wallet y Google Pay | TRYB Loyalty',
    },
    hero: {
      h1: 'Fideliza a tus clientes con nuestra plataforma de tarjetas de fidelidad digitales',
      sub: 'Duplica tu tasa de fidelización y aumenta tu facturación un 30 % gracias a las tarjetas de fidelidad digitales',
      customers: 'Más de 3.000 empresas confían en nosotros',
      cndp: 'Conforme con la CNDP, ley 09-08',
      note: 'Empieza poco a poco y sube de plan cuando lo necesites.',
    },
    press: { title: 'Hablan de nosotros' },
    why: {
      h2: '¿Por qué elegir una tarjeta de fidelidad digital con nuestra plataforma de fidelización?',
      items: [
        { t: 'Retención de clientes', d: 'Nuestra plataforma te permite crear tarjetas de fidelidad digitales que animan a tus clientes a volver, visita tras visita.' },
        { t: 'Imagen de marca', d: 'Una tarjeta de fidelidad digital bien diseñada refuerza la imagen de tu negocio y demuestra tu compromiso con tus clientes.' },
        { t: 'Recogida de datos', d: 'Sigue los hábitos de compra de tus clientes para adaptar tus ofertas y mejorar tu servicio.' },
      ],
    },
    types: {
      h2: 'La plataforma de fidelización digital más completa de Marruecos',
      intro: 'Elige entre 8 tipos de tarjetas de fidelidad digitales según tus objetivos.',
      items: [
        { name: 'Sellos', d: 'Compra 10 artículos y llévate el 11.º gratis.', sample: '7 / 10' },
        { name: 'Cashback', d: 'Devuelve un porcentaje de cada compra para gastarlo en la próxima visita.', sample: '74,50 DH' },
        { name: 'Bono', d: 'Vende servicios por paquetes a tus clientes: 10 sesiones, 5 cortes, 4 lavados.', sample: '3 / 5' },
        { name: 'Recompensas', d: 'Puntos por cada dírham gastado, canjeables por recompensas.', sample: '1.240 pts' },
        { name: 'Descuento', d: 'Sistema de descuentos clásico con varios niveles de ventajas.', sample: '-10 %' },
        { name: 'Multipass', d: 'Sellos prepagados: el cliente compra un paquete y lo va gastando visita tras visita.', sample: '6 / 10' },
        { name: 'Cupón', d: 'Atrae nuevos clientes con cupones digitales.', sample: '-44 %' },
        { name: 'Tarjeta regalo', d: 'Vende tarjetas regalo digitales a tus clientes.', sample: '500 DH' },
      ],
    },
    how: {
      h2: 'Cómo funciona',
      intro: 'Crea tu programa de fidelización digital sin conocimientos técnicos gracias a nuestra plataforma intuitiva.',
      steps: [
        { t: 'Crea una promoción', d: 'Por ejemplo, regala cada 11.º café o devuelve un 10 % de cashback en cada pago.' },
        { t: 'Elige un modelo de tarjeta', d: 'Usa una de las 111 plantillas prediseñadas o diseña tu propia tarjeta con nuestro creador de tarjetas.' },
        { t: 'Diseño y contenido', d: 'Sube tu logotipo y tus colores. Añade las reglas de la promoción y tus datos de contacto.' },
        { t: 'Descarga tu promoción', d: 'El servicio genera automáticamente un PDF A4 con las reglas de tu promoción, el código QR de las tarjetas y las instrucciones de uso.' },
        { t: 'Promociona tu tarjeta', d: 'Imprime tu código QR y colócalo en tu local, y comparte el enlace de instalación de las tarjetas en redes sociales.' },
      ],
    },
    push: {
      h2: 'PUSH gratis en lugar de SMS',
      sub: 'Gratis e ilimitado. Las notificaciones llegan a la pantalla de bloqueo de tus clientes.',
      items: [
        { t: 'Transacción', d: 'Notificaciones PUSH automáticas con información sobre los cambios de saldo. Se envían al instante después de cada transacción.' },
        { t: 'Control de calidad', d: 'Se envían PUSH automáticos 1 h después de cada transacción invitando al cliente a valorar la calidad del servicio.' },
        { t: 'Marketing', d: 'Las notificaciones PUSH también se pueden enviar manualmente. Envía PUSH a toda tu clientela o a un segmento concreto.' },
        { t: 'Recordatorios', d: 'Se envían PUSH automáticos 28 días después de la última compra invitando a volver a comprar.' },
        { t: 'Geolocalización', d: 'Notificaciones PUSH automáticas a menos de 100 metros de tus establecimientos. Aparecen en la pantalla de bloqueo de quienes tienen tu tarjeta de fidelidad.' },
        { t: 'Créalas a tu manera', d: 'La herramienta de automatización PUSH te permite configurar cualquier texto o escenario para enviar notificaciones.' },
      ],
    },
    scanner: {
      h2: 'App de escáner',
      sub: 'La forma más sencilla de premiar a tus clientes con bonificaciones',
      d: 'Instala nuestra app de escáner PWA gratuita. Suma o resta puntos de fidelidad en las tarjetas digitales de tus clientes. Registra a tus gestores para llevar una contabilidad separada.',
      cta: 'Abrir la app de escáner',
    },
    automate: {
      h2: 'Automatiza tu flujo de trabajo',
      h2b: 'Integra más de 5.000 aplicaciones, posibilidades infinitas',
      d: 'Conecta TRYB Loyalty con tu caja, tu CRM, tu tienda online o tu herramienta de e-mailing mediante nuestra API, webhooks y Zapier. Los sellos y puntos se suman solos con cada venta.',
    },
    testimonials: { h2: 'Testimonios', sub: 'Comerciantes en Marruecos que han sustituido sus tarjetas de papel.' },
    pricing: { h2: 'Precios', sub: 'Prueba gratis de 14 días. Sin tarjeta bancaria.' },
    managed: {
      h2: 'Servicio totalmente gestionado',
      q: '¿No tienes tiempo para aprender cómo funciona? Tenemos la solución.',
      d: 'Nuestro equipo te ayudará a definir la mejor estrategia, personalizar por completo el servicio, ponerlo en marcha y formar a tus empleados, y nosotros haremos el seguimiento de las estadísticas.',
    },
    faq: {
      h2: 'Preguntas frecuentes (FAQ)',
      intro: '¿Tienes dudas sobre nuestras tarjetas de fidelidad digitales y nuestra plataforma de fidelización? Aquí encontrarás las respuestas a las preguntas más habituales sobre las tarjetas digitales, cómo funcionan y qué ventajas aportan a tu negocio.',
      items: [
        { q: '¿Qué es una tarjeta de fidelidad digital?', a: 'Una tarjeta de fidelidad digital es la versión desmaterializada de las tarjetas de papel de toda la vida. Permite a los clientes acumular puntos, sellos o recompensas desde su smartphone, sin perder ni olvidar nada.' },
        { q: '¿Qué diferencia hay entre una tarjeta de fidelidad digital y una tarjeta de fidelidad electrónica?', a: 'Los dos términos significan lo mismo. Unos prefieren decir tarjeta de fidelidad digital y otros electrónica. En ambos casos, se trata de una tarjeta que tus clientes usan desde su teléfono, a través de Apple Wallet, Google Wallet o una app móvil.' },
        { q: '¿Por qué elegir una plataforma de fidelización para mi negocio?', a: 'Una plataforma de fidelización como TRYB Loyalty te permite gestionar fácilmente tus tarjetas de fidelidad, tus recompensas y las estadísticas de tus clientes. Impulsa la fidelización y aumenta la frecuencia de compra sin esfuerzo.' },
        { q: '¿TRYB Loyalty ofrece tarjetas de fidelidad digitales personalizadas?', a: '¡Sí! TRYB Loyalty te permite crear tarjetas de fidelidad digitales 100 % personalizadas con tu marca. Logotipo, colores, reglas de fidelización… todo se configura desde tu panel de control.' },
        { q: '¿La tarjeta de fidelidad digital funciona sin aplicación?', a: 'Sí, tus clientes pueden usar su tarjeta de fidelidad digital directamente en Apple Wallet o Google Wallet, sin descargar ninguna aplicación. Es fácil, rápido y sin complicaciones.' },
      ],
    },
    blog: { h2: 'Blog y noticias' },
    final: { h2: 'Únete a más de 3.000 pymes', sub: 'Empieza poco a poco y sube de plan cuando lo necesites.' },
  },

  product: {
    meta: {
      title: 'Crea tu tarjeta de fidelidad digital en 15 minutos',
      description: 'Todas las funciones para lanzar en 15 minutos tus tarjetas de fidelidad digitales en Marruecos, con promociones automáticas. Asesoría gratis por Google Meet.',
    },
    h1: 'Funciones del producto',
    intro: 'Todo lo que necesitas para emitir, personalizar y dinamizar tus tarjetas de fidelidad digitales en Apple Wallet y Google Wallet.',
    data: {
      h2: 'Los datos de tus clientes, protegidos',
      items: [
        { t: 'Conforme con la CNDP', d: 'Ley marroquí de protección de datos personales (CNDP). N.º D-GC-400/2023.' },
        { t: 'Conforme con el RGPD', d: 'Reglamento General de Protección de Datos (RGPD), para tus clientes europeos.' },
        { t: 'Conforme con la CCPA', d: 'Ley de Privacidad del Consumidor de California (CCPA).' },
        { t: 'CRM', d: 'En cuanto el cliente rellena el formulario de emisión de la tarjeta, sus datos se envían al CRM.' },
        { t: 'Formulario web', d: 'Diseña tu propio formulario de emisión de tarjetas. Añade campos para obtener el nombre, los apellidos, el teléfono y la fecha de nacimiento.' },
        { t: 'Control de duplicados', d: 'Cuando los clientes rellenan el formulario de emisión, un algoritmo revisa tu base de clientes para detectar datos duplicados.' },
      ],
    },
    issuing: {
      h2: 'Emisión de tarjetas',
      items: [
        { t: '111 plantillas de tarjetas', d: 'Solo tienes que elegir la que mejor te encaje.' },
        { t: 'Formulario de emisión', d: 'Añade campos al cuestionario y consigue los datos que necesitas.' },
        { t: 'Tu propio diseño', d: 'Añade tu logotipo y tu icono y personaliza los colores. Crea tu tarjeta con el estilo de tu marca.' },
        { t: 'Reglas de la promoción', d: 'Añade las condiciones de la promoción. Muestra al cliente lo fácil que es conseguir bonificaciones.' },
      ],
    },
    custom: {
      h2: 'Tarjetas totalmente personalizables',
      sub: 'Cambia tus tarjetas al momento',
      items: [
        { t: 'Diseño', d: 'Puedes cambiar el color, el logotipo, las condiciones de la promoción y cualquier dato de la tarjeta sin tener que volver a emitirla.' },
        { t: 'Descripción', d: 'Cualquier cambio de información se muestra al instante en la tarjeta, así mantienes a tus clientes al día de las últimas novedades y les enseñas los datos actualizados.' },
        { t: 'Enlaces', d: 'Añade y edita enlaces a redes sociales, sitios web, reservas online y más.' },
      ],
    },
    push: {
      h2: 'PUSH gratis en lugar de SMS',
      sub: 'Totalmente gratis e ilimitado.',
      items: [
        { t: 'Transacción', d: 'Notificaciones PUSH automáticas con información sobre los cambios en el saldo de bonificaciones. Se envían al instante después de cada transacción.' },
        { t: 'Control de calidad', d: 'Se envían PUSH automáticos 1 h después de cada transacción invitando al cliente a dejar su opinión sobre la calidad del servicio.' },
        { t: 'Marketing', d: 'Las notificaciones se envían manualmente como mensaje PUSH. Envía PUSH a toda tu clientela o a un segmento concreto.' },
        { t: 'Recordatorio', d: 'Se envían PUSH automáticos 28 días después de la última compra invitando a repetir.' },
        { t: 'Geolocalización', d: 'Notificaciones PUSH automáticas a menos de 100 metros de tus establecimientos. Aparecen en la pantalla de bloqueo de quienes tienen tu tarjeta de fidelidad.' },
        { t: 'PUSH a tu manera', d: 'El generador de automatizaciones PUSH te permite configurar cualquier escenario para enviar notificaciones PUSH.' },
      ],
    },
    interactive: {
      h2: 'Interactivo',
      sub: 'Mantén una comunicación perfecta con tus clientes',
      items: [
        { t: 'Control de calidad', d: 'El enlace de control de calidad está disponible en la descripción de todas las tarjetas.' },
        { t: 'Enlaces de ruta', d: 'Al tocar la dirección, se abre la app de mapas del dispositivo y guía al cliente hasta tu negocio.' },
        { t: 'Recomendación', d: 'El cliente puede compartir la tarjeta con sus amigos y ganar puntos. Aumenta tu clientela sin coste adicional.' },
        { t: 'Enlaces a redes sociales', d: 'Publica enlaces a tus redes sociales. Cámbialos cuando quieras.' },
        { t: 'Llamada telefónica', d: 'Enlace interactivo a tu número de teléfono. El cliente puede contactarte siempre en 1 clic.' },
        { t: 'Enlaces a páginas web', d: 'Publica enlaces a cualquier sitio web. Cámbialos cuando quieras.' },
      ],
    },
    distribution: {
      h2: 'Da a conocer tu promoción',
      online: 'Online',
      offline: 'Offline',
      items: [
        { t: 'Redes sociales', d: 'Comparte el enlace de la tarjeta promocional con tus clientes en cualquier red social o app de mensajería. ¡Es gratis!' },
        { t: 'Importa a tus clientes', d: 'Puedes subir tu base de clientes y emitir tarjetas digitales en pocos minutos.' },
        { t: 'Sitio web', d: 'Emite tarjetas con un widget en tu sitio web.' },
        { t: 'Envío de SMS', d: 'Opción adicional de pago.' },
        { t: 'Recomendación', d: 'Tus clientes pueden compartir la tarjeta y recibir bonificaciones de tu tienda. Haz crecer tu clientela gratis.' },
        { t: 'Estado de la tarjeta', d: 'Controla en el CRM el estado de las tarjetas instaladas online.' },
      ],
      offlineItem: { t: 'Genera una promo en A4', d: 'Código QR, enlace directo, reglas e instrucciones.' },
    },
    scanner: {
      h2: 'App de escáner',
      sub: 'La forma más sencilla de premiar a tus clientes con bonificaciones',
      d: 'Instala nuestra app de escáner de tarjetas PWA gratuita. Da puntos y sellos por cada compra en el momento en que tu cliente paga. Facilita la app a cada vendedor de tu tienda y sigue las estadísticas compartidas en tiempo real.',
    },
  },

  useCases: {
    meta: {
      title: 'Casos de uso y testimonios | TRYB Loyalty',
      description: 'Ejemplos de comercios que usan tarjetas de fidelidad digitales en Marruecos: belleza, restauración, servicios y tiendas, con testimonios de sus clientes.',
    },
    h1: 'Casos de uso y testimonios',
    intro: 'Cómo los negocios de belleza, restauración, servicios y comercio minorista usan las tarjetas de fidelidad digitales de TRYB Loyalty.',
    labels: { activity: 'Actividad', growth: 'Crecimiento', duration: 'Duración' },
    groups: [
      { h2: 'Belleza', cases: [
        { activity: 'Face Fitness', growth: '110.000 DH', duration: '3 meses', quote: 'Tuvimos clientes habituales nada más abrir', text: 'Cuando abrimos un nuevo centro, ofrecimos un 44 % de descuento en el primer masaje e hicimos gratis cada 11.º masaje. Al final facturamos 110.000 DH en los 3 meses siguientes al lanzamiento y aumentamos mucho nuestra clientela.', author: 'Mari Fadeeva | FaceFit' },
        { activity: 'Salón de belleza', growth: '130.000 DH', duration: '2 meses', quote: 'Las tarjetas de cashback nos ayudaron a aumentar los ingresos y a fidelizar a nuestros clientes', text: 'Tras incorporar el cashback en nuestra tienda, nuestras ventas subieron un 12 % en solo 2 meses.', author: 'Victoria Simons | CAP Beauty' },
        { activity: 'Estudio de uñas', growth: '180.000 DH', duration: '4 meses', quote: '180.000 DH más de ingresos en 4 meses en nuestro estudio', text: 'Abrimos un nuevo local y queríamos atraer clientes habituales. Tras integrar los servicios de TRYB Loyalty, conseguimos 485 clientes nuevos y 180.000 DH de ingresos en los 4 primeros meses de actividad.', author: 'Jessica Annero | NailMakerBar' },
      ] },
      { h2: 'Alimentación', cases: [
        { activity: 'Poké bar', growth: '120.000 DH', duration: '3 meses', quote: 'A nuestros clientes les encantan nuestras nuevas tarjetas digitales', text: 'Lanzamos una promoción que regala cada 11.º poké y, en pocos meses, nuestra clientela creció un 15 %.', author: 'Vado Ryan | Pokeatery' },
        { activity: 'Cafetería', growth: '90.000 DH', duration: '3 meses', quote: 'Las tarjetas de fidelidad TRYB nos ayudaron a llenar las horas muertas de nuestra cafetería', text: 'Las tarjetas de fidelidad TRYB nos ayudaron de verdad a atraer más clientes a la hora de comer, cuando normalmente el local estaba bastante vacío.', author: 'Kenny Young | Cafe Yooki' },
        { activity: 'Café para llevar', growth: '45.000 DH', duration: '2 meses', quote: '45.000 DH más de ingresos en 2 meses', text: 'Abrimos una nueva cafetería en un centro de oficinas. Enseguida decidimos lanzar la promoción «6.º café gratis» ¡y montarlo todo solo nos llevó 15 minutos!', author: 'Mary Wong | Coffee Point' },
      ] },
      { h2: 'Servicios', cases: [
        { activity: 'Servicios de limpieza', growth: '80.000 DH', duration: '4 meses', quote: 'Ampliamos nuestra clientela y conseguimos nuevos clientes fieles', text: 'Lanzamos una promoción para nuevos clientes: un 44 % de descuento en su primer servicio de limpieza. Muchos de los que lo probaron se convirtieron en clientes habituales.', author: 'Faruh Oustag | Cleanstory' },
        { activity: 'Clínica dental', growth: '210.000 DH', duration: '6 meses', quote: '210.000 DH más de facturación en 6 meses', text: 'Dejamos las tarjetas de fidelidad impresas y nos pasamos a las digitales, que resultaron mucho más prácticas. Ahora podemos enviar recordatorios PUSH gratis a nuestros clientes habituales con solo pulsar un botón.', author: 'Jeremy Amish | Smile Design' },
      ] },
      { h2: 'Comercio minorista', cases: [
        { activity: 'Floristería', growth: '120.000 DH', duration: '4 meses', quote: 'TRYB Loyalty nos ayudó a mejorar la fidelización de nuestros clientes', text: 'Pasamos con éxito de las tarjetas impresas a las digitales. Los clientes ya no pueden perderlas ni olvidarlas en casa y siempre pueden usar sus bonificaciones.', author: 'Diana Rayans | Flowerstory' },
        { activity: 'Bar', growth: '110.000 DH', duration: '5 meses', quote: 'TRYB Loyalty nos ayudó a llenar las horas muertas del bar', text: 'Pasamos de las tarjetas de plástico a las digitales. Los clientes reaccionaron muy bien y empezaron a unirse activamente a nuestro nuevo programa de fidelización. Nuestra clientela habitual creció en 953 clientes nuevos en solo un mes.', author: 'Michael Watson | Vinotery Italian Bar' },
        { activity: 'Zapatos y bolsos', growth: '140.000 DH', duration: '5 meses', quote: '140.000 DH más de facturación en 5 meses', text: 'Dejamos de usar descuentos fijos y pasamos a un cashback acumulable. Los ingresos y la fidelización de los clientes aumentaron casi al instante.', author: 'Anjelica Marrow | MixBrands' },
      ] },
    ],
  },

  pricing: {
    meta: {
      title: 'Precios de tarjetas de fidelidad digitales | TRYB Loyalty',
      description: 'Precios de las tarjetas de fidelidad digitales para tu negocio en Marruecos. Desde 390 DH al mes, con 14 días de prueba gratis y sin tarjeta bancaria.',
    },
    h1: 'Precios',
    sub: 'El programa de fidelización n.º 1 para pymes',
    trial: 'Empieza con cualquier plan con una prueba de 14 días sin tarjeta de crédito. ¿Necesitas más tiempo? Decide con tranquilidad gracias al reembolso sin justificación durante 60 días.',
    block: {
      billing: { monthly: 'Mensual', quarterly: 'Trimestral', yearly: 'Anual', perMonth: 'DH / mes', billedQuarterly: 'facturado cada 3 meses', billedYearly: 'facturado anualmente', from: 'Desde', currency: 'DH' },
      popular: 'El más popular',
      choose: 'Empezar la prueba gratis',
      trialNote: 'Prueba gratis de 14 días. Sin tarjeta bancaria. Precios sin impuestos.',
      plans: [
        { name: 'Start', tagline: 'Para lanzar tu primera tarjeta', features: ['1 geolocalización', '1 puesto de gestor', '1 promoción', 'Tarjetas ilimitadas', 'Notificaciones PUSH ilimitadas'], price: { monthly: null, quarterly: null, yearly: 390 } },
        { name: 'Grow', tagline: 'Para hacer crecer tu clientela', popular: true, features: ['3 geolocalizaciones', '10 puestos de gestor', '3 promociones', 'Programa de recomendación', 'Verificación del teléfono'], price: { monthly: null, quarterly: null, yearly: null } },
        { name: 'Business', tagline: 'Para negocios con varios puntos de venta', features: ['10 geolocalizaciones', '50 puestos de gestor', '10 promociones', 'Automatización PUSH', 'API'], price: { monthly: null, quarterly: null, yearly: null } },
        { name: 'Franchise', tagline: 'Para redes y franquicias', features: ['Más de 10 geolocalizaciones', 'Más de 50 puestos de gestor', 'Más de 10 promociones', 'Automatización PUSH', 'API'], price: { monthly: null, quarterly: null, yearly: null } },
      ],
    },
    compareTitle: 'Compara nuestros planes',
    rows: [
      { label: 'Tipos de promociones', values: ['1', '3', '10', '>10'] },
      { label: 'PUSH geolocalizado', values: ['1', '3', '10', '>10'] },
      { label: 'Cuentas de gestor', values: ['1', '10', '50', '>50'] },
      { label: 'Recomendaciones (compartir la promoción)', values: ['—', '✓', '✓', '✓'] },
      { label: 'Diseñador de Auto-PUSH', values: ['—', '—', '✓', '✓'] },
      { label: 'Optimizador PUSH con IA', values: ['—', '—', '✓', '✓'] },
      { label: 'Permisos de gestores', values: ['—', '—', '✓', '✓'] },
      { label: 'Campos personalizados', values: ['—', '—', '✓', '✓'] },
      { label: 'API', values: ['—', '—', '✓', '✓'] },
      { label: 'Marca blanca', values: ['—', '—', '—', '✓'] },
    ],
    included: {
      h2: 'Incluido en todos los planes',
      items: [
        { t: 'Tarjetas ilimitadas', d: 'Tarjetas digitales ilimitadas: ahórrate desde 15.000 DH en la emisión de tarjetas físicas de plástico.' },
        { t: 'Plantillas de tarjetas', d: '111 plantillas de tarjetas listas para usar en distintos tipos de negocio.' },
        { t: 'Tarjetas personalizadas', d: 'Crea tu propia tarjeta con un diseño único en 5 minutos: colores, logotipo, imágenes de sellos y descripción.' },
        { t: 'Distribución de tarjetas', d: 'Online por SMS, e-mail y redes sociales, u offline en tus puntos de venta, con materiales imprimibles generados automáticamente (SMS de pago aparte).' },
        { t: 'Emisión sencilla de tarjetas', d: 'Tus clientes no necesitan descargar ninguna app adicional para instalar tu tarjeta en su teléfono.' },
        { t: 'CRM', d: 'CRM integrado con segmentación de clientes para envíos dirigidos y ventas hasta un 220 % mayores.' },
        { t: 'Modo Sandbox', d: 'Prueba tu programa de fidelización antes del lanzamiento sin afectar a las estadísticas reales de tus clientes.' },
        { t: 'PUSH gratis', d: 'Sustituye por completo a los SMS: notificaciones PUSH ilimitadas y gratuitas para todos tus clientes.' },
        { t: 'App de escáner PWA gratuita', d: 'Da puntos y recompensas a tus clientes sin hardware adicional.' },
        { t: 'Control de duplicados', d: 'Un cliente no puede emitir varias tarjetas para la misma promoción. Tu base solo contiene clientes únicos.' },
        { t: 'Analítica', d: 'Estadísticas integradas para medir en tiempo real la eficacia de tu programa de fidelización.' },
        { t: 'Soporte 24/7', d: 'Te ayudamos a configurar y lanzar tu promoción y a sacarle el máximo partido al sistema.' },
      ],
    },
    managed: {
      h2: 'Servicio totalmente gestionado',
      q: '¿No tienes tiempo para aprender cómo funciona? Tenemos la solución.',
      d: 'Nuestro equipo te ayudará a definir la mejor estrategia, personalizar por completo el servicio, ponerlo en marcha y formar a tus empleados, y nosotros haremos el seguimiento de las estadísticas.',
    },
  },

  contact: {
    meta: {
      title: 'Contacta con el equipo comercial | TRYB Loyalty',
      description: 'Habla con el equipo comercial de TRYB Loyalty sobre tarjetas de fidelidad digitales en Marruecos. Rellena el formulario y te responderemos muy pronto.',
    },
    h1: 'Contacto',
    intro: 'Rellena el formulario de abajo si quieres ponerte en contacto con nosotros. Te responderemos en un plazo de un día hábil.',
    call: 'Llámanos',
    subjectLabel: 'Asunto',
    subjects: ['Pregunta antes de la compra', 'Problema de facturación', 'Colaboración / Patrocinio'],
    message: 'Mensaje',
    send: 'Enviar',
  },

  cndp: {
    meta: {
      title: 'Declaración de conformidad CNDP | TRYB Loyalty',
      description: 'Cómo cumple TRYB Loyalty la ley 09-08 de Marruecos y los requisitos de la CNDP al tratar los datos de tus tarjetas de fidelidad digitales y tus clientes.',
    },
    h1: 'Conformidad con la CNDP',
    whatH2: '¿Qué es la CNDP?',
    what: [
      'La ley marroquí de protección de datos personales, también conocida como Ley 09-08 y regulada por la Comisión Nacional de Control de la Protección de Datos de Carácter Personal (C.N.D.P.), es la ley nacional de Marruecos que rige la protección de datos y la privacidad. Aplicada por la C.N.D.P., esta ley busca que los ciudadanos marroquíes controlen mejor sus datos personales, al tiempo que simplifica y unifica las normas para las empresas, reduce la burocracia y refuerza la confianza de los consumidores.',
      'Para saber más sobre la protección de datos y el enfoque de la C.N.D.P., consulta su sitio web oficial.',
    ],
    howH2: '¿Cómo garantizamos el cumplimiento de la CNDP?',
    howIntro: 'TRYB se adaptó a los requisitos de la CNDP en 2023 con el nombramiento de un delegado de protección de datos («DPO»). Junto con el equipo de seguridad de la empresa, el DPO se ha asegurado, entre otras cosas, de que:',
    how: [
      'Las políticas y los procedimientos internos se redactan, mantienen y aplican en todas las operaciones de la empresa.',
      'Las condiciones generales online se han revisado y modificado.',
      'La política de privacidad online se ha revisado y modificado.',
      'Hemos preparado un acuerdo de tratamiento de datos que debe firmarse entre tú y nosotros si te suscribes a nuestros servicios. Puedes solicitar una copia por e-mail a support@tryb.business.',
      'Se ponen a disposición de usuarios y visitantes políticas online adicionales.',
      'Se evalúan nuestras relaciones contractuales con los proveedores y se firman documentos adicionales sobre privacidad y protección de datos, en particular acuerdos o adendas de tratamiento de datos.',
      'Se han revisado a fondo los proveedores antiguos y algunos se han descartado únicamente por motivos de seguridad.',
      'Todos los miembros de la empresa reciben formación sobre privacidad y protección de datos. La seguridad de los servidores se ha reforzado todavía más.',
      'Los procedimientos de copia de seguridad se han modificado para minimizar el almacenamiento de información personal de los sistemas eliminados.',
    ],
    more: 'Sitio web oficial de la CNDP',
  },

  newsMeta: {
    title: 'Noticias y consejos sobre tarjetas de fidelidad digitales',
    description: 'Lee las últimas noticias en Marruecos sobre tarjetas de fidelidad digitales, trucos y consejos para tu programa de fidelización y las últimas tendencias.',
    h1: 'Noticias',
    intro: 'Guías, consejos y novedades de TRYB Loyalty sobre las tarjetas de fidelidad digitales en Marruecos.',
  },
};

export default es;
