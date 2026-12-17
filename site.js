/* ==========================================================================
   CRANK EC · JS compartido (versión 2, noviembre 2026). 100% estático.
   Única fuente de verdad: contacto, horarios, rodadas, rutas, servicios,
   textos compartidos, header/footer, calendario, votación y armador de viajes.
   Todo lo editable está en las secciones 1 y 2.
   ========================================================================== */

/* ====================== 1. CONFIGURACIÓN CENTRAL ========================= */
const CRANK = {
  whatsapp: '593995430561',            // tienda, rodadas, viajes
  whatsappPretty: '+593 99 543 0561',
  whatsappTaller: '593979001452',      // taller: el mismo número del enlace «Agenda tu servicio» de la app del taller
  whatsappTallerPretty: '+593 97 900 1452',
  instagram: 'crank.ec',
  email: 'crankecuador@gmail.com',
  ciudad: 'Cuenca, Ecuador',
  direccion: 'Calle Guayas y Calle Morona',
  mapsUrl: 'https://maps.app.goo.gl/azrKUX6zEkMQvYqo6',
  // Horario por día (0 = domingo ... 6 = sábado). null = cerrado.
  horario: { 0: null, 1: ['10:00', '19:30'], 2: ['10:00', '19:30'], 3: ['10:00', '19:30'], 4: ['10:00', '19:30'], 5: ['10:00', '19:30'], 6: ['11:00', '15:00'] },
  // Para mostrar conteos de votos e inscritos en vivo hace falta un servicio pequeño (hoja de Google o similar).
  // Mientras esté vacío, votos e inscripciones llegan a Crank por WhatsApp.
  votesEndpoint: '',
  // Datos para pagar por transferencia en el carrito. Mientras esté vacío, Crank los envía por WhatsApp.
  // Ejemplo: { banco: 'Banco Pichincha', tipo: 'Cuenta corriente', numero: '...', ruc: '...', beneficiario: 'Crank EC' }
  bank: null
};

/* ====================== 2. DATOS ======================================== */
/* RUTAS. src: 'crank' = cifras del cartel o publicación de Crank. 'ref' = referencia pública, falta el GPX de Crank.
   approx: true = cifra aproximada por confirmar. alt = altitud máxima (m), solo donde se conoce.
   oficial = tiempo que publicó Crank en el cartel. */
const ROUTES = [
  { id: 'cumbe', kind: 'ruta', name: 'Tarqui y Estación de Cumbe', km: 58.6, up: 559, oficial: '2:16 h', src: 'crank', img: 'grupo-valle',
    stops: ['Crank', 'Panamericana Sur', 'El Verde', 'Tarqui', 'Estación de Cumbe'],
    es: 'La ruta del Ride Like a Girl. Sale hacia el sur por la Panamericana, con ritmo amigable y poco desnivel. La mejor primera salida larga.',
    en: 'The Ride Like a Girl route. South along the Panamericana at a friendly pace with little climbing. The best first long ride.' },
  { id: 'azogues', kind: 'ruta', name: 'Easy Ride a Azogues', km: 55, up: 500, approx: true, src: 'crank', img: 'ruta-peloton',
    stops: ['Crank', 'Autopista', 'Primer redondel de Azogues', 'Crank'],
    es: 'El easy ride que rodamos antes de las carreras grandes: autopista hasta el primer redondel de Azogues y vuelta.',
    en: 'The easy ride we do before big races: the highway out to the first Azogues roundabout and back.' },
  { id: 'cojitambo', kind: 'ruta', name: 'Vuelta a Cojitambo', km: 88, up: 1562, oficial: '3:40 h', src: 'crank', img: 'grupo-cojitambo',
    stops: ['Crank', 'Ricaurte', 'Déleg', 'Cojitambo', 'Azogues', 'El Descanso', 'Challuabamba', 'Crank'],
    es: 'El recorrido del First Long Ride. Sube por Ricaurte y Déleg hasta Cojitambo y regresa por Azogues y Challuabamba al patio de Crank.',
    en: 'The First Long Ride loop. Up through Ricaurte and Déleg to Cojitambo, back via Azogues and Challuabamba to the Crank patio.' },
  { id: 'ingapirca', kind: 'gravel', name: 'Ingapirca por la ruta del tren', km: 76, up: 1393, alt: 3160, oficial: '3:30 h', src: 'crank', oneWay: true, img: 'tunel-ingapirca-p',
    stops: ['Crank', 'Challuabamba', 'Javier Loyola', 'Azogues', 'Biblián', 'Ingapirca'],
    es: 'Terreno mixto por la antigua vía del tren hasta las ruinas de Ingapirca. Es solo ida: el regreso se hace en transporte.',
    en: 'Mixed terrain along the old railway line to the Ingapirca ruins. One way: you come back by transport.' },
  { id: 'cajas', kind: 'ruta', name: 'Tres Cruces, El Cajas', km: 74, up: 1621, alt: 4160, src: 'ref', img: 'cajas-carretera',
    stops: ['Cuenca', 'Sayausí', 'Quinuas', 'Toreadora', 'Tres Cruces'],
    es: 'El gran puerto de Cuenca: 37 km de subida constante hasta los 4.160 m del paso de Tres Cruces, y bajada por el mismo camino. Arriba hace frío todo el año.',
    en: 'Cuenca\'s great climb: 37 km of steady climbing to the 4,160 m Tres Cruces pass, then back down the same road. It is cold at the top all year.' },
  { id: 'pucara', kind: 'ruta', name: 'Pucará, la Sucursal del Cielo', km: 50, up: 2500, src: 'crank', transfer: true, img: 'pucara-neblina-p',
    stops: ['Salida', 'Pucará'],
    es: 'El recorrido del Epic Ride Pucará, nuestro paseo de aniversario. Un ascenso exigente que pide cabeza y resistencia, con paisajes enormes y clima impredecible.',
    en: 'The Epic Ride Pucará route, our anniversary ride. A demanding ascent that takes a strong head and good endurance, with huge landscapes and unpredictable weather.' },
  { id: 'puertos', kind: 'ruta', name: 'Los tres puertos', km: 168, up: 3699, src: 'crank', selfSupported: true, img: 'neblina-ruta',
    stops: [],
    es: 'El desafío de The Last Dance: nuestros tres puertos favoritos del año en un solo día. Evento autoabastecido, cada quien lleva lo suyo.',
    en: 'The Last Dance challenge: our three favourite climbs of the year in a single day. Self-supported, everyone carries their own.' },
];

/* CALENDARIO DE RODADAS. Para publicar una rodada, agrega una línea.
   month = 'AAAA-MM' (obligatorio). date = 'AAAA-MM-DD' y time = 'HH:MM' solo cuando la fecha ya está confirmada.
   Sin date, la rodada aparece en su mes como «Fecha por anunciar» y la gente puede pedir que le avisen.
   route = id de ROUTES (opcional). type: 'ride' | 'female' | 'gravel' | 'evento'.
   form = enlace del formulario de Google para inscribirse (opcional). Si está, el botón de inscripción abre el formulario.
   img = foto o cartel de la rodada en /img (opcional). Sin img se usa la foto de la ruta.
   meet = punto de encuentro y fee = valor de la inscripción en dólares (opcionales).
   La sección encima de «Ya rodamos» muestra la rodada marcada con featured: true; si no hay ninguna, la más próxima. */
const RODADAS = [
  { id: 'epic-ride-pucara-2026', date: '2026-10-10', title: 'Epic Ride Pucará 2026', type: 'ride', route: 'pucara', featured: true,
    form: 'https://docs.google.com/forms/d/e/1FAIpQLSfkdcVu4AMjk0Uzgox-khY5sQPD3w1_v45SCni51r_O92xR2g/viewform',
    meet: 'Parqueadero del restaurante El Colibrí', fee: 48,
    es: 'Nuestro paseo de aniversario a la Sucursal del Cielo, con carros de apoyo y transporte de regreso desde Pucará hasta El Colibrí.',
    en: 'Our anniversary ride to the Sucursal del Cielo, with support cars and transport back from Pucará to El Colibrí.' },
  { id: 'last-dance-2026', month: '2026-12', title: 'The Last Dance', type: 'ride', route: 'puertos',
    es: 'El cierre del año. Reto autoabastecido de tres puertos.', en: 'Our end-of-year ride. A self-supported three-climb challenge.' },
  { id: 'first-long-ride-2027', month: '2027-02', title: 'First Long Ride', type: 'ride', route: 'cojitambo',
    es: 'El primer fondo del año, con punto de abasto en Cojitambo y llegada al patio de Crank.', en: 'The first long ride of the year, with a feed stop in Cojitambo and a finish at the Crank patio.' },
  { id: 'ride-like-a-girl-2027', month: '2027-03', title: 'Ride Like a Girl', type: 'female', route: 'cumbe',
    es: 'Rodada solo para mujeres por el Día de la Mujer. Ritmo amigable.', en: 'A women-only ride for International Women\'s Day. Friendly pace.' },
  { id: 'ingapirca-2027', month: '2027-04', title: 'Ingapirca MTB & Gravel', type: 'gravel', route: 'ingapirca',
    es: 'La ruta del tren hasta Ingapirca, con abasto, asistencia mecánica, almuerzo y transporte de regreso.', en: 'The railway route to Ingapirca, with feed stops, mechanical support, lunch and transport back.' },
  { id: 'epic-ride-pucara-2027', month: '2027-10', title: 'Epic Ride Pucará', type: 'ride', route: 'pucara',
    es: 'El paseo de aniversario de Crank a la Sucursal del Cielo, con carros de apoyo.', en: 'Crank\'s anniversary ride to the Sucursal del Cielo, with support cars.' },
];

/* FOTOS DE LAS RODADAS. Una carpeta privada de Google Drive por rodada.
   La gente pide acceso desde «Ya rodamos» con nombre, número y correo (llega a Crank por WhatsApp).
   Para aprobar: en Drive, compartir la carpeta con ese correo como Lector. Google le envía el enlace.
   drive = enlace de la carpeta (opcional). Si está, aparece «Ya tengo acceso: abrir la carpeta»; Drive solo la abre a quien fue aprobado. */
const GALLERIES = [
  { id: 'epic-ride-pucara-2026', name: 'Epic Ride Pucará 2026', drive: '' },
];

/* VOTACIÓN: rodadas que la comunidad puede pedir. */
const VOTE_OPTIONS = [
  { id: 'v-cajas', name: 'Tres Cruces, El Cajas', es: 'El puerto grande, hasta los 4.160 m.', en: 'The big climb, up to 4,160 m.' },
  { id: 'v-elpan', name: 'Fondo a El Pan', es: 'El fondo de feriado que rodamos en 2023.', en: 'The holiday long ride we did in 2023.' },
  { id: 'v-mazan', name: 'MTB: Mazán y Minas de Sayausí', es: 'Montaña, como la salida con Picos de Cuenca.', en: 'Mountain biking, like our outing with Picos de Cuenca.' },
  { id: 'v-century', name: 'First Century, 100 km', es: 'Los primeros 100 km del año, a ritmo amigable.', en: 'The first 100 km of the year, at a friendly pace.' },
  { id: 'v-noche', name: 'Ride nocturno por la ciudad', es: 'Como el Halloween Ride: de noche y con disfraz.', en: 'Like the Halloween Ride: at night, in costume.' },
  { id: 'v-costa', name: 'Guayaquil a Montañita, 200 km', es: 'A nivel del mar, con calor y humedad.', en: 'At sea level, in the heat and humidity.' },
  { id: 'v-easy', name: 'Easy Ride a Azogues', es: 'Suave, para soltar piernas y conversar.', en: 'Easy, to spin the legs and chat.' },
  { id: 'v-girls', name: 'Otro Girls Ride', es: 'Más salidas solo de mujeres.', en: 'More women-only rides.' },
];

/* MARKETPLACE. Una línea por producto. img = foto de la tarjeta, en /img sin extensión; imgs = galería del detalle (opcional).
   cat y sub = claves de MARKET_CATS (categoría y subcategoría). gender: 'h' hombre, 'm' mujer, 'u' unisex (solo indumentaria).
   sizes = tallas que se eligen antes de añadir al carrito (opcional).
   price: número en dólares, o null = «Consultar» (Crank confirma precio y disponibilidad por WhatsApp).
   cond: 'nuevo' (por defecto), 'anterior' (temporada anterior) o 'usado' (segunda mano, Crank lo revisa y lo publica).
   Para temporada anterior y usado: rrp = precio original (se muestra tachado con el % de descuento),
   size = talla única del artículo usado, condition = estado ('Como nuevo', 'Muy bueno', 'Bueno', 'Con detalles'),
   seller = nombre del vendedor (solo nombre), notes = descripción del vendedor, sold: true = se muestra «Vendido».
   Catálogo provisional armado con productos de las marcas (dic 2026): se reemplaza por el inventario real de la tienda.
   Cuando todos los productos del carrito tienen precio, aparece el total y el pago por transferencia. */
const PRODUCTS = [
  { id: "pinarello-ruta", name: "Pinarello de ruta", en: "Pinarello road bikes", brand: "Pinarello", cat: "bicis", sub: "ruta", price: null, img: "pinarello-perfil", imgs: ["pinarello-perfil", "pinarello-frontal"], tag: "Distribuidor oficial", tagEn: "Official dealer", attrs: ["Ruta", "Carbono", "Italia"], attrsEn: ["Road", "Carbon", "Italy"], ideal: "rodar rápido y subir los puertos de Cuenca", idealEn: "riding fast and climbing the passes around Cuenca" },
  { id: "cube-agree", name: "Cube Agree", en: "Cube Agree", brand: "Cube", cat: "bicis", sub: "ruta", price: null, img: "mk-cube-agree-1", tag: "Distribuidor oficial", tagEn: "Official dealer", attrs: ["Ruta", "Endurance"], attrsEn: ["Road", "Endurance"], ideal: "rodadas largas con una posición cómoda", idealEn: "long rides in a comfortable position" },
  { id: "cube-attain", name: "Cube Attain", en: "Cube Attain", brand: "Cube", cat: "bicis", sub: "ruta", price: null, img: "mk-cube-attain-1", tag: "Distribuidor oficial", tagEn: "Official dealer", attrs: ["Ruta", "Aluminio"], attrsEn: ["Road", "Aluminium"], ideal: "empezar en ruta y entrenar todo el año", idealEn: "getting into road riding and training all year" },
  { id: "cube-reaction", name: "Cube Reaction", en: "Cube Reaction", brand: "Cube", cat: "bicis", sub: "montana", price: null, img: "mk-cube-reaction-1", tag: "Distribuidor oficial", tagEn: "Official dealer", attrs: ["MTB", "Hardtail"], attrsEn: ["MTB", "Hardtail"], ideal: "senderos y cross country en los Andes", idealEn: "trails and cross country in the Andes" },
  { id: "cube-stereo", name: "Cube Stereo", en: "Cube Stereo", brand: "Cube", cat: "bicis", sub: "montana", price: null, img: "mk-cube-stereo-1", tag: "Distribuidor oficial", tagEn: "Official dealer", attrs: ["MTB", "Doble suspensión"], attrsEn: ["MTB", "Full suspension"], ideal: "trail y bajadas técnicas", idealEn: "trail riding and technical descents" },
  { id: "cube-nuroad", name: "Cube Nuroad", en: "Cube Nuroad", brand: "Cube", cat: "bicis", sub: "gravel", price: null, img: "mk-cube-nuroad-1", tag: "Distribuidor oficial", tagEn: "Official dealer", attrs: ["Gravel", "Bikepacking"], attrsEn: ["Gravel", "Bikepacking"], ideal: "asfalto, trocha y viajes largos", idealEn: "tarmac, dirt roads and long trips" },
  { id: "uc-fleece-almond", name: "Chaqueta polar unisex, Almond Beige", en: "Unisex Fleece Jacket, Almond Beige", brand: "Universal Colours", cat: "indumentaria", sub: "casacas", gender: "u", price: null, img: "mk-uc-fleece-almond-1", imgs: ["mk-uc-fleece-almond-1", "mk-uc-fleece-almond-2", "mk-uc-fleece-almond-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["XS", "S"], attrs: ["Unisex", "Polar", "Abrigada", "Almond Beige"], attrsEn: ["Unisex", "Fleece", "Warm", "Almond Beige"], ideal: "el café después de la rodada y los días fríos", idealEn: "post-ride coffee and cold days" },
  { id: "uc-mono-jersey-m-portobello", name: "Jersey Mono de mujer, Portobello Grey", en: "Women's Mono Short Sleeve Jersey, Portobello Grey", brand: "Universal Colours", cat: "indumentaria", sub: "jerseys", gender: "m", price: null, img: "mk-uc-mono-jersey-m-portobello-1", imgs: ["mk-uc-mono-jersey-m-portobello-1", "mk-uc-mono-jersey-m-portobello-2", "mk-uc-mono-jersey-m-portobello-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["S", "M"], attrs: ["Mujer", "Manga corta", "Portobello Grey"], attrsEn: ["Women", "Short sleeve", "Portobello Grey"], ideal: "las salidas de todos los días", idealEn: "everyday rides" },
  { id: "uc-mono-jersey-m-navy", name: "Jersey Mono de mujer, Navy Blue", en: "Women's Mono Short Sleeve Jersey, Navy Blue", brand: "Universal Colours", cat: "indumentaria", sub: "jerseys", gender: "m", price: null, img: "mk-uc-mono-jersey-m-navy-1", imgs: ["mk-uc-mono-jersey-m-navy-1", "mk-uc-mono-jersey-m-navy-2", "mk-uc-mono-jersey-m-navy-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["S", "M"], attrs: ["Mujer", "Manga corta", "Navy Blue"], attrsEn: ["Women", "Short sleeve", "Navy Blue"], ideal: "las salidas de todos los días", idealEn: "everyday rides" },
  { id: "uc-chroma-light-jersey-m-vivid", name: "Jersey Chroma Light de mujer, Vivid Blue", en: "Women's Chroma Light Short Sleeve Jersey, Vivid Blue", brand: "Universal Colours", cat: "indumentaria", sub: "jerseys", gender: "m", price: null, img: "mk-uc-chroma-light-jersey-m-vivid-1", imgs: ["mk-uc-chroma-light-jersey-m-vivid-1", "mk-uc-chroma-light-jersey-m-vivid-2", "mk-uc-chroma-light-jersey-m-vivid-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["S", "M"], attrs: ["Mujer", "Manga corta", "Liviano", "Vivid Blue"], attrsEn: ["Women", "Short sleeve", "Lightweight", "Vivid Blue"], ideal: "días de calor y subidas largas", idealEn: "hot days and long climbs" },
  { id: "uc-mono-rain-m-almond", name: "Casaca de lluvia Mono de mujer, Almond Beige", en: "Women's Mono Rain Jacket, Almond Beige", brand: "Universal Colours", cat: "indumentaria", sub: "casacas", gender: "m", price: null, img: "mk-uc-mono-rain-m-almond-1", imgs: ["mk-uc-mono-rain-m-almond-1", "mk-uc-mono-rain-m-almond-2", "mk-uc-mono-rain-m-almond-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["S"], attrs: ["Mujer", "Impermeable", "Almond Beige"], attrsEn: ["Women", "Waterproof", "Almond Beige"], ideal: "la lluvia de la tarde en la sierra", idealEn: "afternoon rain in the highlands" },
  { id: "uc-chroma-bib-m-slate", name: "Licra Chroma de mujer, Slate Blue", en: "Women's Chroma Bib Shorts, Slate Blue", brand: "Universal Colours", cat: "indumentaria", sub: "licras", gender: "m", price: null, img: "mk-uc-chroma-bib-m-slate-1", imgs: ["mk-uc-chroma-bib-m-slate-1", "mk-uc-chroma-bib-m-slate-2", "mk-uc-chroma-bib-m-slate-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["S", "M"], attrs: ["Mujer", "Con tirantes", "Slate Blue"], attrsEn: ["Women", "Bib shorts", "Slate Blue"], ideal: "rodadas largas", idealEn: "long rides" },
  { id: "uc-chroma-bib-m-black", name: "Licra Chroma de mujer, Black", en: "Women's Chroma Bib Shorts, Black", brand: "Universal Colours", cat: "indumentaria", sub: "licras", gender: "m", price: null, img: "mk-uc-chroma-bib-m-black-1", imgs: ["mk-uc-chroma-bib-m-black-1", "mk-uc-chroma-bib-m-black-2", "mk-uc-chroma-bib-m-black-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["S"], attrs: ["Mujer", "Con tirantes", "Black"], attrsEn: ["Women", "Bib shorts", "Black"], ideal: "rodadas largas", idealEn: "long rides" },
  { id: "uc-chroma-bib-m-bark", name: "Licra Chroma de mujer, Heavy Bark Brown", en: "Women's Chroma Bib Shorts, Heavy Bark Brown", brand: "Universal Colours", cat: "indumentaria", sub: "licras", gender: "m", price: null, img: "mk-uc-chroma-bib-m-bark-1", imgs: ["mk-uc-chroma-bib-m-bark-1", "mk-uc-chroma-bib-m-bark-2", "mk-uc-chroma-bib-m-bark-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["M"], attrs: ["Mujer", "Con tirantes", "Heavy Bark Brown"], attrsEn: ["Women", "Bib shorts", "Heavy Bark Brown"], ideal: "rodadas largas", idealEn: "long rides" },
  { id: "uc-mono-jersey-h-navy", name: "Jersey Mono de hombre, Navy Blue", en: "Men's Mono Short Sleeve Jersey, Navy Blue", brand: "Universal Colours", cat: "indumentaria", sub: "jerseys", gender: "h", price: null, img: "mk-uc-mono-jersey-h-navy-1", imgs: ["mk-uc-mono-jersey-h-navy-1", "mk-uc-mono-jersey-h-navy-2", "mk-uc-mono-jersey-h-navy-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["S", "M", "L"], attrs: ["Hombre", "Manga corta", "Navy Blue"], attrsEn: ["Men", "Short sleeve", "Navy Blue"], ideal: "las salidas de todos los días", idealEn: "everyday rides" },
  { id: "uc-chroma-bib-h-navy", name: "Licra Chroma de hombre, Navy Blue", en: "Men's Chroma Bib Shorts, Navy Blue", brand: "Universal Colours", cat: "indumentaria", sub: "licras", gender: "h", price: null, img: "mk-uc-chroma-bib-h-navy-1", imgs: ["mk-uc-chroma-bib-h-navy-1", "mk-uc-chroma-bib-h-navy-2", "mk-uc-chroma-bib-h-navy-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["S", "M", "L"], attrs: ["Hombre", "Con tirantes", "Navy Blue"], attrsEn: ["Men", "Bib shorts", "Navy Blue"], ideal: "rodadas largas", idealEn: "long rides" },
  { id: "uc-chroma-bib-h-slate", name: "Licra Chroma de hombre, Slate Blue", en: "Men's Chroma Bib Shorts, Slate Blue", brand: "Universal Colours", cat: "indumentaria", sub: "licras", gender: "h", price: null, img: "mk-uc-chroma-bib-h-slate-1", imgs: ["mk-uc-chroma-bib-h-slate-1", "mk-uc-chroma-bib-h-slate-2", "mk-uc-chroma-bib-h-slate-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["M"], attrs: ["Hombre", "Con tirantes", "Slate Blue"], attrsEn: ["Men", "Bib shorts", "Slate Blue"], ideal: "rodadas largas", idealEn: "long rides" },
  { id: "uc-chroma-bib-h-bark", name: "Licra Chroma de hombre, Heavy Bark Brown", en: "Men's Chroma Bib Shorts, Heavy Bark Brown", brand: "Universal Colours", cat: "indumentaria", sub: "licras", gender: "h", price: null, img: "mk-uc-chroma-bib-h-bark-1", imgs: ["mk-uc-chroma-bib-h-bark-1", "mk-uc-chroma-bib-h-bark-2", "mk-uc-chroma-bib-h-bark-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["M"], attrs: ["Hombre", "Con tirantes", "Heavy Bark Brown"], attrsEn: ["Men", "Bib shorts", "Heavy Bark Brown"], ideal: "rodadas largas", idealEn: "long rides" },
  { id: "uc-chroma-bib-h-blackbronze", name: "Licra Chroma de hombre, Black/Bronze", en: "Men's Chroma Bib Shorts, Black/Bronze", brand: "Universal Colours", cat: "indumentaria", sub: "licras", gender: "h", price: null, img: "mk-uc-chroma-bib-h-blackbronze-1", imgs: ["mk-uc-chroma-bib-h-blackbronze-1", "mk-uc-chroma-bib-h-blackbronze-2", "mk-uc-chroma-bib-h-blackbronze-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["L"], attrs: ["Hombre", "Con tirantes", "Black/Bronze"], attrsEn: ["Men", "Bib shorts", "Black/Bronze"], ideal: "rodadas largas", idealEn: "long rides" },
  { id: "uc-chroma-jersey-h-midnight", name: "Jersey Chroma de hombre, Midnight Blue", en: "Men's Chroma Short Sleeve Jersey, Midnight Blue", brand: "Universal Colours", cat: "indumentaria", sub: "jerseys", gender: "h", price: null, img: "mk-uc-chroma-jersey-h-midnight-1", imgs: ["mk-uc-chroma-jersey-h-midnight-1", "mk-uc-chroma-jersey-h-midnight-2", "mk-uc-chroma-jersey-h-midnight-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["S", "M"], attrs: ["Hombre", "Manga corta", "Midnight Blue"], attrsEn: ["Men", "Short sleeve", "Midnight Blue"], ideal: "rodadas largas y ritmo de grupo", idealEn: "long rides and group pace" },
  { id: "uc-chroma-jersey-h-golden", name: "Jersey Chroma de hombre, Golden Brown", en: "Men's Chroma Short Sleeve Jersey, Golden Brown", brand: "Universal Colours", cat: "indumentaria", sub: "jerseys", gender: "h", price: null, img: "mk-uc-chroma-jersey-h-golden-1", imgs: ["mk-uc-chroma-jersey-h-golden-1", "mk-uc-chroma-jersey-h-golden-2", "mk-uc-chroma-jersey-h-golden-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["S", "M"], attrs: ["Hombre", "Manga corta", "Golden Brown"], attrsEn: ["Men", "Short sleeve", "Golden Brown"], ideal: "rodadas largas y ritmo de grupo", idealEn: "long rides and group pace" },
  { id: "uc-chroma-jersey-h-earthred", name: "Jersey Chroma de hombre, Earth Red", en: "Men's Chroma Short Sleeve Jersey, Earth Red", brand: "Universal Colours", cat: "indumentaria", sub: "jerseys", gender: "h", price: null, img: "mk-uc-chroma-jersey-h-earthred-1", imgs: ["mk-uc-chroma-jersey-h-earthred-1", "mk-uc-chroma-jersey-h-earthred-2", "mk-uc-chroma-jersey-h-earthred-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["S", "M"], attrs: ["Hombre", "Manga corta", "Earth Red"], attrsEn: ["Men", "Short sleeve", "Earth Red"], ideal: "rodadas largas y ritmo de grupo", idealEn: "long rides and group pace" },
  { id: "uc-gilet-violet", name: "Chaleco Spectrum 2.0 unisex, Iridescent Violet", en: "Unisex Spectrum Gilet 2.0, Iridescent Violet", brand: "Universal Colours", cat: "indumentaria", sub: "chalecos", gender: "u", price: null, img: "mk-uc-gilet-violet-1", imgs: ["mk-uc-gilet-violet-1", "mk-uc-gilet-violet-2", "mk-uc-gilet-violet-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["S", "M", "L"], attrs: ["Unisex", "Cortavientos", "Reflectivo", "Iridescent Violet"], attrsEn: ["Unisex", "Windproof", "Reflective", "Iridescent Violet"], ideal: "las mañanas frías de Cuenca", idealEn: "cold Cuenca mornings" },
  { id: "uc-gilet-amethyst", name: "Chaleco Spectrum 2.0 unisex, Amethyst Purple", en: "Unisex Spectrum Gilet 2.0, Amethyst Purple", brand: "Universal Colours", cat: "indumentaria", sub: "chalecos", gender: "u", price: null, img: "mk-uc-gilet-amethyst-1", imgs: ["mk-uc-gilet-amethyst-1", "mk-uc-gilet-amethyst-2", "mk-uc-gilet-amethyst-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["S", "M", "L"], attrs: ["Unisex", "Cortavientos", "Amethyst Purple"], attrsEn: ["Unisex", "Windproof", "Amethyst Purple"], ideal: "las mañanas frías de Cuenca", idealEn: "cold Cuenca mornings" },
  { id: "uc-mitts-black", name: "Guantes Mono Mitts, Black", en: "Mono Mitts, Black", brand: "Universal Colours", cat: "indumentaria", sub: "accesorios", gender: "u", price: null, img: "mk-uc-mitts-black-1", imgs: ["mk-uc-mitts-black-1", "mk-uc-mitts-black-2", "mk-uc-mitts-black-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["S", "M", "L"], attrs: ["Unisex", "Guantes", "Dedos cortos", "Black"], attrsEn: ["Unisex", "Gloves", "Short finger", "Black"], ideal: "agarre y comodidad en cada salida", idealEn: "grip and comfort on every ride" },
  { id: "uc-knee-black", name: "Calentadores de rodilla, Black", en: "Knee Warmers, Black", brand: "Universal Colours", cat: "indumentaria", sub: "accesorios", gender: "u", price: null, img: "mk-uc-knee-black-1", imgs: ["mk-uc-knee-black-1", "mk-uc-knee-black-2", "mk-uc-knee-black-3"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["M/L"], attrs: ["Unisex", "Calentadores", "Black"], attrsEn: ["Unisex", "Warmers", "Black"], ideal: "salidas temprano que luego calientan", idealEn: "early starts that warm up later" },
  { id: "uc-socks-black", name: "Medias Mono Summer, Black", en: "Mono Summer Socks, Black", brand: "Universal Colours", cat: "indumentaria", sub: "accesorios", gender: "u", price: null, img: "mk-uc-socks-black-1", tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["S/M", "L/XL"], attrs: ["Unisex", "Medias", "Black"], attrsEn: ["Unisex", "Socks", "Black"], ideal: "todo el año", idealEn: "all year round" },
  { id: "uc-socks-white", name: "Medias Mono Summer, White", en: "Mono Summer Socks, White", brand: "Universal Colours", cat: "indumentaria", sub: "accesorios", gender: "u", price: null, img: "mk-uc-socks-white-1", tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", sizes: ["S/M", "L/XL"], attrs: ["Unisex", "Medias", "White"], attrsEn: ["Unisex", "Socks", "White"], ideal: "todo el año", idealEn: "all year round" },
  { id: "uc-musette-violet", name: "Musette Spectrum, Iridescent Violet", en: "Spectrum Musette, Iridescent Violet", brand: "Universal Colours", cat: "indumentaria", sub: "accesorios", gender: "u", price: null, img: "mk-uc-musette-violet-1", imgs: ["mk-uc-musette-violet-1", "mk-uc-musette-violet-2"], tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", attrs: ["Unisex", "Bolso", "Talla única", "Iridescent Violet"], attrsEn: ["Unisex", "Bag", "One size", "Iridescent Violet"], ideal: "llevar lo necesario al café o a la rodada", idealEn: "carrying the essentials to the café or the ride" },
  { id: "uc-bottle-bronze", name: "Caramañola biodegradable 500 ml, Bronze", en: "Biodegradable Bottle 500ml, Bronze", brand: "Universal Colours", cat: "indumentaria", sub: "accesorios", gender: "u", price: null, img: "mk-uc-bottle-bronze-1", tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", attrs: ["Unisex", "Caramañola", "500 ml", "Bronze"], attrsEn: ["Unisex", "Bottle", "500 ml", "Bronze"], ideal: "hidratarte en cada salida", idealEn: "staying hydrated on every ride" },
  { id: "uc-bottle-white", name: "Caramañola biodegradable 500 ml, White", en: "Biodegradable Bottle 500ml, White", brand: "Universal Colours", cat: "indumentaria", sub: "accesorios", gender: "u", price: null, img: "mk-uc-bottle-white-1", tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", attrs: ["Unisex", "Caramañola", "500 ml", "White"], attrsEn: ["Unisex", "Bottle", "500 ml", "White"], ideal: "hidratarte en cada salida", idealEn: "staying hydrated on every ride" },
  { id: "uc-bottle-black", name: "Caramañola biodegradable 500 ml, Black", en: "Biodegradable Bottle 500ml, Black", brand: "Universal Colours", cat: "indumentaria", sub: "accesorios", gender: "u", price: null, img: "mk-uc-bottle-black-1", tag: "Preventa", tagEn: "Pre-order", tagTone: "lima", attrs: ["Unisex", "Caramañola", "500 ml", "Black"], attrsEn: ["Unisex", "Bottle", "500 ml", "Black"], ideal: "hidratarte en cada salida", idealEn: "staying hydrated on every ride" },
  { id: "chalecos-crank", name: "Chalecos Crank", en: "Crank vests", brand: "Crank", cat: "indumentaria", sub: "chalecos", gender: "u", price: null, img: "indumentaria-chalecos", tag: "Crank", tagTone: "lima", attrs: ["Unisex", "Edición Crank"], attrsEn: ["Unisex", "Crank edition"], ideal: "las mañanas frías de Cuenca", idealEn: "cold Cuenca mornings" },
  { id: "kask-protone-icon", name: "Kask Protone Icon", en: "Kask Protone Icon", brand: "Kask", cat: "cascos", sub: "cascos", price: null, img: "mk-kask-protone-icon-1", sizes: ["S", "M", "L"], attrs: ["Casco", "Ruta"], attrsEn: ["Helmet", "Road"], ideal: "ruta rápida con buena ventilación", idealEn: "fast road riding with good ventilation" },
  { id: "kask-utopia-y", name: "Kask Utopia Y", en: "Kask Utopia Y", brand: "Kask", cat: "cascos", sub: "cascos", price: null, img: "mk-kask-utopia-y-1", imgs: ["mk-kask-utopia-y-1", "mk-kask-utopia-y-2"], sizes: ["S", "M", "L"], attrs: ["Casco", "Aero"], attrsEn: ["Helmet", "Aero"], ideal: "ir rápido en llano y en grupo", idealEn: "going fast on the flat and in the group" },
  { id: "kask-sintesi", name: "Kask Sintesi", en: "Kask Sintesi", brand: "Kask", cat: "cascos", sub: "cascos", price: null, img: "mk-kask-sintesi-1", imgs: ["mk-kask-sintesi-1", "mk-kask-sintesi-2"], sizes: ["S", "M", "L"], attrs: ["Casco", "Ruta y gravel"], attrsEn: ["Helmet", "Road and gravel"], ideal: "un casco para todo tipo de salida", idealEn: "one helmet for every kind of ride" },
  { id: "koo-alibi", name: "Koo Alibi", en: "Koo Alibi", brand: "Koo", cat: "cascos", sub: "gafas", price: null, img: "mk-koo-alibi-1", imgs: ["mk-koo-alibi-1", "mk-koo-alibi-2"], attrs: ["Gafas", "Ciclismo"], attrsEn: ["Eyewear", "Cycling"], ideal: "la luz fuerte de la sierra", idealEn: "the strong Andean light" },
  { id: "koo-spectro", name: "Koo Spectro", en: "Koo Spectro", brand: "Koo", cat: "cascos", sub: "gafas", price: null, img: "mk-koo-spectro-1", imgs: ["mk-koo-spectro-1", "mk-koo-spectro-2"], attrs: ["Gafas", "Ciclismo"], attrsEn: ["Eyewear", "Cycling"], ideal: "ruta y gravel con campo de visión amplio", idealEn: "road and gravel with a wide field of view" },
  { id: "koo-supernova", name: "Koo Supernova", en: "Koo Supernova", brand: "Koo", cat: "cascos", sub: "gafas", price: null, img: "mk-koo-supernova-1", imgs: ["mk-koo-supernova-1", "mk-koo-supernova-2"], attrs: ["Gafas", "Ciclismo"], attrsEn: ["Eyewear", "Cycling"], ideal: "rodadas largas con cambios de luz", idealEn: "long rides with changing light" },
  { id: "conti-gp5000-str", name: "Continental Grand Prix 5000 S TR", en: "Continental Grand Prix 5000 S TR", brand: "Continental", cat: "llantas", sub: "ruta", price: null, img: "mk-conti-gp5000-str-1", attrs: ["Llanta", "Ruta", "Tubeless"], attrsEn: ["Tyre", "Road", "Tubeless"], ideal: "ruta rápida con buen agarre", idealEn: "fast road riding with good grip" },
  { id: "conti-terra-speed", name: "Continental Terra Speed ProTection", en: "Continental Terra Speed ProTection", brand: "Continental", cat: "llantas", sub: "gravel", price: null, img: "mk-conti-terra-speed-1", attrs: ["Llanta", "Gravel"], attrsEn: ["Tyre", "Gravel"], ideal: "gravel rápido y caminos mixtos", idealEn: "fast gravel and mixed roads" },
  { id: "maxxis-rambler", name: "Maxxis Rambler", en: "Maxxis Rambler", brand: "Maxxis", cat: "llantas", sub: "gravel", price: null, img: "mk-maxxis-rambler-1", attrs: ["Llanta", "Gravel"], attrsEn: ["Tyre", "Gravel"], ideal: "trocha suelta y bikepacking", idealEn: "loose dirt roads and bikepacking" },
  { id: "maxxis-receptor", name: "Maxxis Receptor", en: "Maxxis Receptor", brand: "Maxxis", cat: "llantas", sub: "gravel", price: null, img: "mk-maxxis-receptor-1", attrs: ["Llanta", "Gravel"], attrsEn: ["Tyre", "Gravel"], ideal: "gravel firme y asfalto", idealEn: "hardpack gravel and tarmac" },
  { id: "conti-kryptotal-re", name: "Continental Kryptotal-Re", en: "Continental Kryptotal-Re", brand: "Continental", cat: "llantas", sub: "mtb", price: null, img: "mk-conti-kryptotal-re-1", attrs: ["Llanta", "MTB", "Trasera"], attrsEn: ["Tyre", "MTB", "Rear"], ideal: "enduro y senderos técnicos", idealEn: "enduro and technical trails" },
  { id: "maxxis-rekon", name: "Maxxis Rekon", en: "Maxxis Rekon", brand: "Maxxis", cat: "llantas", sub: "mtb", price: null, img: "mk-maxxis-rekon-1", attrs: ["Llanta", "MTB"], attrsEn: ["Tyre", "MTB"], ideal: "trail y cross country", idealEn: "trail and cross country" },
  { id: "maxxis-minion-dhf", name: "Maxxis Minion DHF", en: "Maxxis Minion DHF", brand: "Maxxis", cat: "llantas", sub: "mtb", price: null, img: "mk-maxxis-minion-dhf-1", attrs: ["Llanta", "MTB", "Delantera"], attrsEn: ["Tyre", "MTB", "Front"], ideal: "agarre en curvas y bajadas", idealEn: "grip in corners and descents" },
];
const MARKET_CONDS = [
  { key: 'todo', es: 'Todo', en: 'All' },
  { key: 'nuevo', es: 'Nuevo', en: 'New' },
  { key: 'anterior', es: 'Temporadas anteriores', en: 'Previous seasons' },
  { key: 'usado', es: 'Usado', en: 'Pre-owned' },
];
const condOf = (p) => p.cond || 'nuevo';
const MARKET_CATS = [
  { key: 'todo', es: 'Todo', en: 'All' },
  { key: 'bicis', es: 'Bicicletas', en: 'Bikes', subs: [{ key: 'ruta', es: 'Ruta', en: 'Road' }, { key: 'montana', es: 'Montaña', en: 'Mountain' }, { key: 'gravel', es: 'Gravel', en: 'Gravel' }] },
  { key: 'indumentaria', es: 'Indumentaria', en: 'Apparel', gender: true, subs: [{ key: 'jerseys', es: 'Jerseys', en: 'Jerseys' }, { key: 'chalecos', es: 'Chalecos', en: 'Gilets' }, { key: 'casacas', es: 'Casacas', en: 'Jackets' }, { key: 'licras', es: 'Licras', en: 'Bib shorts' }, { key: 'accesorios', es: 'Accesorios', en: 'Accessories' }] },
  { key: 'cascos', es: 'Cascos y gafas', en: 'Helmets and eyewear', subs: [{ key: 'cascos', es: 'Cascos', en: 'Helmets' }, { key: 'gafas', es: 'Gafas', en: 'Eyewear' }] },
  { key: 'llantas', es: 'Llantas', en: 'Tyres', subs: [{ key: 'ruta', es: 'Ruta', en: 'Road' }, { key: 'gravel', es: 'Gravel', en: 'Gravel' }, { key: 'mtb', es: 'MTB', en: 'MTB' }] },
];

/* SERVICIOS DEL TALLER. price: null = se cotiza. note = aclaración del precio (se marca con *). */
const SERVICES = [
  { name: 'Mantenimiento básico', en: 'Basic service', price: 15, desc: 'Lavado, lubricación y ajuste de cambios.', descEn: 'Wash, lube and gear adjustment.' },
  { name: 'Mantenimiento completo o ABC', en: 'Full service (ABC)', price: 45, desc: 'Desarme total, limpieza profunda, cambio de cables y revisión integral.', descEn: 'Full strip-down, deep clean, new cables and a complete check.',
    note: 'El precio no incluye repuestos.', noteEn: 'Price does not include parts.', short: 'sin repuestos', shortEn: 'parts not included' },
  { name: 'Servicio de suspensión', en: 'Suspension service', price: 40, desc: 'Horquillas y shocks: cambio de aceite, retenes y calibración.', descEn: 'Forks and shocks: oil change, seals and setup.' },
  { name: 'Tubeless setup', en: 'Tubeless setup', price: 35, desc: 'Instalación profesional de sistema tubeless.', descEn: 'Professional tubeless installation.' },
  { name: 'Armado de bici', en: 'Bike build', price: 30, desc: 'Armado profesional de cuadros nuevos.', descEn: 'Professional build of new frames.' },
  { name: 'Servicio a domicilio', en: 'Home service', price: 3, desc: 'Retiramos tu bici o vamos a donde estés. Se coordina por WhatsApp.', descEn: 'We collect your bike or come to you. Arranged over WhatsApp.' },
  { name: 'Bike fit', en: 'Bike fit', price: 120, desc: 'Ajuste profesional de tu posición. Más cómodo, más eficiente, sin lesiones.', descEn: 'Professional position fitting. More comfort, more efficiency, fewer injuries.' },
];

/* ETAPAS DEL TALLER: las mismas del tablero interno (Pendiente, Aprobación, En proceso, Listo, Entregado). */
const STAGES = [
  { key: 'agenda', es: 'Agendas', en: 'You book', dEs: 'Nos escribes por WhatsApp con tu nombre, tu bici, el servicio y el día que prefieres.', dEn: 'You message us on WhatsApp with your name, your bike, the service and the day you prefer.' },
  { key: 'pendiente', es: 'Recibida', en: 'Checked in', dEs: 'Abrimos una orden de trabajo con lo que pediste y un mecánico diagnostica la bici.', dEn: 'We open a work order with what you asked for and a mechanic diagnoses the bike.' },
  { key: 'aprobacion', es: 'Tú apruebas', en: 'You approve', dEs: 'Si aparece algo más, te enviamos el detalle y el valor. Nada se hace sin tu visto bueno.', dEn: 'If anything else comes up, we send you the details and the cost. Nothing is done without your OK.' },
  { key: 'proceso', es: 'En proceso', en: 'In progress', dEs: 'Tu bici está en el banco de trabajo, con repuestos originales.', dEn: 'Your bike is on the stand, with original parts.' },
  { key: 'listo', es: 'Lista', en: 'Ready', dEs: 'Te avisamos por WhatsApp apenas esté lista para retirar.', dEn: 'We message you on WhatsApp as soon as it is ready to collect.' },
  { key: 'recordatorio', es: 'Te recordamos', en: 'We remind you', dEs: 'Cuando se acerca el próximo mantenimiento, te escribimos. Tu historial queda guardado.', dEn: 'When the next service is due, we write to you. Your history is kept on file.' },
];

/* Carrusel de la portada. */
const HERO_SLIDES = [
  { img: 'img/san-cristobal-w.jpg',   imgM: 'img/san-cristobal-p.jpg',   title: 'San Cristóbal',    place: 'Cuenca, Ecuador' },
  { img: 'img/pucara-neblina-w.jpg',  imgM: 'img/pucara-neblina-p.jpg',  title: 'Epic Ride Pucará', place: 'Pucará, Azuay' },
  { img: 'img/tunel-ingapirca-w.jpg', imgM: 'img/tunel-ingapirca-p.jpg', title: 'The Last Dance',   place: 'Ingapirca, Cañar' },
  { img: 'img/pico-ruta-w.jpg',       imgM: 'img/pico-ruta-p.jpg',       title: 'Crank Long Ride',  place: 'Azuay, Ecuador' },
];
const HERO_DELAY = 6000;

const NAV_ITEMS = [
  { page: 'taller',      es: 'Mecánica',       en: 'Workshop',       href: 'taller.html' },
  { page: 'eventos',     es: 'Rodadas',        en: 'Rides',          href: 'eventos.html' },
  { page: 'viaje',       es: 'Arma tu viaje',  en: 'Plan your trip', href: 'viaje.html' },
  { page: 'guia',        es: 'Guía de Cuenca', en: 'Cuenca guide',   href: 'guia.html' },
  { page: 'bicis',       es: 'Tu bici',        en: 'Your bike',      href: 'bicis.html' },
  { page: 'cafe',        es: 'Café',           en: 'Coffee',         href: 'cafe.html' },
  { page: 'marketplace', es: 'Marketplace',    en: 'Marketplace',    href: 'marketplace.html' },
];

/* Idioma: español por defecto, inglés para quien nos visita. */
let LANG = 'es';
try { LANG = localStorage.getItem('crank_lang') === 'en' ? 'en' : 'es'; } catch (e) {}
const T = (es, en) => (LANG === 'en' && en ? en : es);
const wa = (text, num) => `https://wa.me/${num || CRANK.whatsapp}${text ? '?text=' + encodeURIComponent(text) : ''}`;
const money = (n) => '$' + Number(n).toLocaleString('es-EC');
const fmtNum = (n, d) => Number(n).toLocaleString(LANG === 'en' ? 'en-US' : 'es-EC', { maximumFractionDigits: d == null ? 1 : d });

/* ====================== 3. ÍCONOS Y UTILIDADES ========================== */
const I = {
  arrow: '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>',
  left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4M11 5l-7 7 7 7"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v16M5 13l7 7 7-7"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M3 8h18M3 16h18"/></svg>',
  km: '<svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M2 1l9 5-9 5z"/></svg>',
  up: '<svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M6 1l5.5 10h-11z"/></svg>',
  time: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="6" r="4.6"/><path d="M6 3.4V6l1.7 1.2"/></svg>',
  pin: '<svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M6 .6a3.9 3.9 0 00-3.9 3.9C2.1 7.6 6 11.4 6 11.4s3.9-3.8 3.9-6.9A3.9 3.9 0 006 .6zm0 5.3a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
};
/* Wordmark CRANK (trazado del manual de marca). Hereda el color con currentColor. */
const WORDMARK = '<svg class="wm" viewBox="0 0 526.6 100" fill="currentColor" fill-rule="evenodd" role="img" aria-label="Crank"><path d="M504.84 0.88 L465.93 47.69 L465.93 48.35 L506.81 98.46 L526.37 98.46 L526.59 97.58 L485.71 48.13 L491.43 40.66 L523.96 1.54 L523.74 0.88Z M447.03 0.88 L446.59 1.32 L446.59 98.02 L447.03 98.46 L463.74 98.46 L463.96 1.10Z M326.37 0.88 L326.15 98.24 L343.08 98.46 L343.52 98.02 L343.52 26.81 L344.18 26.59 L390.33 97.58 L391.43 98.46 L411.87 98.46 L412.09 1.10 L394.73 1.10 L394.73 72.31 L394.07 72.75 L346.81 0.88Z M242.86 0.88 L205.93 98.02 L206.37 98.46 L222.64 98.46 L224.84 93.63 L231.87 74.29 L233.41 72.53 L268.57 72.53 L269.89 74.07 L279.12 98.24 L296.48 98.24 L296.04 96.26 L289.89 80.88 L288.13 75.38 L280.22 55.38 L280.22 54.51 L279.56 53.63 L279.12 51.65 L270.55 29.89 L260.00 1.32 L259.56 0.88Z M250.77 21.10 L251.43 21.54 L254.07 30.11 L259.34 44.62 L259.34 45.49 L261.10 49.67 L261.10 50.55 L263.30 56.26 L262.86 57.14 L238.90 57.14 L238.24 56.70 L249.67 23.30Z M112.75 0.88 L112.53 98.24 L129.67 98.24 L129.67 61.10 L130.55 60.22 L135.82 60.66 L145.27 60.44 L145.93 61.10 L167.91 98.24 L187.03 98.46 L187.25 97.58 L163.30 58.24 L163.96 57.14 L169.01 55.16 L172.53 53.19 L176.04 50.55 L180.00 46.15 L183.52 39.34 L184.40 35.82 L184.84 31.43 L184.40 23.30 L182.42 17.14 L179.12 11.87 L176.70 9.45 L173.41 7.03 L168.35 4.40 L162.64 2.64 L157.80 1.76 L148.35 0.88Z M129.89 16.70 L130.55 16.26 L149.67 16.48 L155.82 17.36 L161.54 19.34 L163.96 21.10 L165.27 22.64 L167.03 26.15 L167.25 32.53 L167.03 34.29 L165.93 36.92 L164.18 39.34 L162.20 41.10 L160.00 42.20 L154.95 43.74 L149.23 44.62 L142.42 45.05 L130.55 44.84 L129.89 44.18Z M36.48 1.76 L24.84 6.15 L16.92 11.43 L11.87 16.26 L8.13 21.10 L5.27 25.93 L3.52 29.89 L0.88 38.46 L0.00 45.27 L0.22 55.60 L1.76 63.96 L3.52 69.45 L6.37 75.60 L8.79 79.56 L12.53 84.18 L18.90 90.11 L24.62 93.63 L30.33 96.48 L39.56 99.12 L48.57 100.00 L56.48 100.00 L63.30 99.12 L69.01 97.36 L70.11 97.36 L72.09 96.48 L73.19 96.48 L83.30 92.75 L83.74 92.09 L83.30 90.55 L80.88 85.27 L79.78 81.76 L78.46 78.90 L78.02 78.68 L69.45 81.76 L68.35 81.76 L62.42 83.52 L57.14 84.18 L49.23 84.18 L44.84 83.52 L36.70 80.88 L30.55 77.36 L24.40 71.43 L21.10 66.15 L19.12 60.88 L17.80 53.41 L17.80 46.37 L18.46 41.10 L20.00 36.04 L21.76 32.09 L24.62 27.69 L28.57 23.52 L32.97 20.22 L36.70 18.24 L41.32 16.48 L46.81 15.38 L53.63 15.16 L62.86 15.82 L69.23 17.36 L75.82 19.78 L76.92 19.78 L82.42 7.47 L82.42 6.37 L77.36 4.40 L76.48 4.40 L72.09 2.64 L64.18 0.88 L55.16 0.00 L47.03 0.00Z"/></svg>';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pic = (name, alt, sizes) =>
  `<img src="img/${name}.jpg" srcset="img/sm/${name}.jpg 640w, img/${name}.jpg 1200w" sizes="${sizes || '(max-width: 760px) 50vw, 25vw'}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
function currentPage() { return document.body.dataset.page || 'inicio'; }
function normalize(s) { return (s || '').toString().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
const store = {
  get(k, session) { try { return (session ? sessionStorage : localStorage).getItem(k); } catch (e) { return null; } },
  set(k, v, session) { try { (session ? sessionStorage : localStorage).setItem(k, v); } catch (e) {} },
  del(k, session) { try { (session ? sessionStorage : localStorage).removeItem(k); } catch (e) {} },
};


/* ====================== 4. HORARIO: ¿ABIERTO AHORA? ===================== */
const DIAS_ES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const DIAS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const dia = (d) => (LANG === 'en' ? DIAS_EN : DIAS_ES)[d];
function nowInCuenca() {
  try {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Guayaquil', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    const g = (t) => (parts.find((p) => p.type === t) || {}).value;
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday'));
    return { day, mins: (+g('hour') % 24) * 60 + +g('minute') };
  } catch (e) { const d = new Date(); return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() }; }
}
const toMins = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const prettyHour = (hhmm) => hhmm.replace(/^0/, '');
function openStatus() {
  const { day, mins } = nowInCuenca();
  const today = CRANK.horario[day];
  if (today && mins >= toMins(today[0]) && mins < toMins(today[1])) return { open: true, day, text: T(`Abierto ahora, hasta las ${prettyHour(today[1])}`, `Open now, until ${prettyHour(today[1])}`) };
  if (today && mins < toMins(today[0])) return { open: false, day, text: T(`Cerrado ahora, abre hoy a las ${prettyHour(today[0])}`, `Closed now, opens today at ${prettyHour(today[0])}`) };
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7, h = CRANK.horario[d];
    if (h) return { open: false, day, text: T(`Cerrado ahora, abre ${i === 1 ? 'mañana' : 'el ' + DIAS_ES[d].toLowerCase()} a las ${prettyHour(h[0])}`, `Closed now, opens ${i === 1 ? 'tomorrow' : 'on ' + DIAS_EN[d]} at ${prettyHour(h[0])}`) };
  }
  return { open: false, day, text: T('Cerrado', 'Closed') };
}
function renderStatus() {
  const s = openStatus();
  $$('[data-status]').forEach((el) => { el.textContent = s.text; el.classList.add('status'); el.classList.toggle('is-open', s.open); });
  $$('[data-hours]').forEach((el) => {
    el.classList.add('hours');
    if (el.dataset.hours === 'short') {
      // Agrupa días seguidos con el mismo horario: "Lunes a viernes"
      const order = [1, 2, 3, 4, 5, 6, 0], groups = [];
      order.forEach((d) => {
        const key = CRANK.horario[d] ? CRANK.horario[d].join('-') : 'x', g = groups[groups.length - 1];
        if (g && g.key === key) g.to = d; else groups.push({ key, from: d, to: d });
      });
      el.innerHTML = groups.map((g) => {
        const h = CRANK.horario[g.from];
        const name = g.from === g.to ? dia(g.from) : T(`${DIAS_ES[g.from]} a ${DIAS_ES[g.to].toLowerCase()}`, `${DIAS_EN[g.from]} to ${DIAS_EN[g.to]}`);
        return `<li class="${h ? '' : 'is-closed'}"><span>${name}</span><span>${h ? prettyHour(h[0]) + T(' a ', ' to ') + prettyHour(h[1]) : T('Cerrado', 'Closed')}</span></li>`;
      }).join('');
      return;
    }
    el.innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => {
      const h = CRANK.horario[d];
      return `<li class="${d === s.day ? 'is-today' : ''}${h ? '' : ' is-closed'}"><span>${dia(d)}${d === s.day ? T(' (hoy)', ' (today)') : ''}</span><span>${h ? prettyHour(h[0]) + T(' a ', ' to ') + prettyHour(h[1]) : T('Cerrado', 'Closed')}</span></li>`;
    }).join('');
  });
  $$('[data-address]').forEach((el) => {
    const txt = CRANK.direccion ? `${CRANK.direccion}, ${CRANK.ciudad}` : CRANK.ciudad;
    el.innerHTML = CRANK.mapsUrl ? `<a href="${esc(CRANK.mapsUrl)}" target="_blank" rel="noopener">${esc(txt)}</a>` : esc(txt);
  });
}


/* ====================== 5. IDIOMA, HEADER, FOOTER, DIÁLOGOS ============== */
function applyLang() {
  document.documentElement.lang = LANG === 'en' ? 'en' : 'es-EC';
  $$('[data-en]').forEach((el) => { if (el.dataset.es == null) el.dataset.es = el.innerHTML; el.innerHTML = LANG === 'en' ? el.dataset.en : el.dataset.es; });
  $$('[data-en-ph]').forEach((el) => { if (el.dataset.esPh == null) el.dataset.esPh = el.getAttribute('placeholder') || ''; el.setAttribute('placeholder', LANG === 'en' ? el.dataset.enPh : el.dataset.esPh); });
}
function setLang(l) { LANG = l === 'en' ? 'en' : 'es'; store.set('crank_lang', LANG); renderAll(); }

function renderChrome() {
  const cur = currentPage();
  const link = (i) => `<a href="${i.href}"${i.page === cur ? ' aria-current="page"' : ''}>${T(i.es, i.en)}</a>`;
  const langBtn = `<div class="lang" role="group" aria-label="${T('Idioma', 'Language')}"><button type="button" data-lang="es" aria-pressed="${LANG === 'es'}">ES</button><button type="button" data-lang="en" aria-pressed="${LANG === 'en'}">EN</button></div>`;
  const menuOpen = !!$('#siteMenu.is-open');
  const head = $('#site-header');
  if (head) head.innerHTML = `
  <header class="nav${cartCount() ? ' has-cart' : ''}" id="siteNav">
    <div class="wrap nav__in">
      <a class="nav__logo" href="index.html" aria-label="${T('Crank, ir al inicio', 'Crank, go to home')}">${WORDMARK}</a>
      <nav class="nav__links" aria-label="${T('Principal', 'Main')}">${NAV_ITEMS.map(link).join('')}</nav>
      <div class="nav__side">
        <span class="label" data-status></span>
        ${langBtn}
        <button class="nav__cart" type="button" data-open-cart aria-label="${T('Abrir carrito', 'Open cart')}"${cartCount() ? '' : ' hidden'}><span class="txt">${T('Carrito', 'Cart')}</span><span class="nav__count" data-cart-count>${cartCount()}</span></button>
        <a class="btn btn--sm nav__cta" href="contacto.html">${T('Contacto', 'Contact')}</a>
        <button class="nav__burger" type="button" data-open-menu aria-label="${T('Abrir menú', 'Open menu')}" aria-expanded="${menuOpen}" aria-controls="siteMenu">${I.menu}</button>
      </div>
    </div>
  </header>
  <div class="menu on-dark${menuOpen ? ' is-open' : ''}" id="siteMenu" aria-hidden="${!menuOpen}">
    <div class="menu__top">
      <a href="index.html" aria-label="Crank">${WORDMARK}</a>
      <button class="menu__close" type="button" data-close-menu aria-label="${T('Cerrar menú', 'Close menu')}">${I.x}</button>
    </div>
    <nav class="menu__links" aria-label="${T('Menú', 'Menu')}">
      <a href="index.html"${cur === 'inicio' ? ' aria-current="page"' : ''}>${T('Inicio', 'Home')}</a>
      ${NAV_ITEMS.map(link).join('')}
      <a href="contacto.html"${cur === 'contacto' ? ' aria-current="page"' : ''}>${T('Contacto', 'Contact')}</a>
    </nav>
    <div class="menu__foot">
      <span class="label" data-status></span>
      <a class="btn btn--lima btn--block" href="${wa(T('Hola Crank! Tengo una consulta.', 'Hi Crank! I have a question.'))}" target="_blank" rel="noopener">${T('Escríbenos por WhatsApp', 'Message us on WhatsApp')}</a>
    </div>
  </div>`;
  const foot = $('#site-footer');
  if (foot) foot.innerHTML = `
  <footer class="foot on-dark">
    <div class="wrap">
      <div class="foot__grid">
        <div>
          <p class="foot__lead">${T('Asesoría para elegir tu bici, un taller que la deja a punto y una comunidad que rueda todo el año.', 'Advice to choose your bike, a workshop that keeps it running right and a community that rides all year.')}</p>
          <div class="foot__social">
            <a class="btn btn--line btn--sm" href="https://instagram.com/${CRANK.instagram}" target="_blank" rel="noopener">Instagram @${CRANK.instagram}</a>
          </div>
        </div>
        <div>
          <h2>${T('Rodar', 'Ride')}</h2>
          <ul>
            <li><a href="eventos.html">${T('Calendario de rodadas', 'Ride calendar')}</a></li>
            <li><a href="eventos.html#votar">${T('Vota la próxima rodada', 'Vote for the next ride')}</a></li>
            <li><a href="viaje.html">${T('Arma tu viaje', 'Plan your trip')}</a></li>
            <li><a href="guia.html">${T('Guía de Cuenca', 'Cuenca guide')}</a></li>
          </ul>
        </div>
        <div>
          <h2>Crank</h2>
          <ul>
            <li><a href="taller.html">${T('Mecánica', 'Workshop')}</a></li>
            <li><a href="bicis.html">${T('Tu bici', 'Your bike')}</a></li>
            <li><a href="cafe.html">${T('Café y comunidad', 'Coffee and community')}</a></li>
            <li><a href="marketplace.html">Marketplace</a></li>
            <li><a href="contacto.html">${T('Horarios y contacto', 'Hours and contact')}</a></li>
            ${CRANK.mapsUrl ? `<li><a href="${esc(CRANK.mapsUrl)}" target="_blank" rel="noopener">${T('Cómo llegar: Google Maps', 'Directions: Google Maps')}</a></li>` : ''}
          </ul>
        </div>
        <div>
          <h2>${T('Escríbenos', 'Get in touch')}</h2>
          <ul>
            <li><a href="${wa()}" target="_blank" rel="noopener">${T('Tienda', 'Shop')} ${CRANK.whatsappPretty}</a></li>
            <li><a href="${wa('', CRANK.whatsappTaller)}" target="_blank" rel="noopener">${T('Taller', 'Workshop')} ${CRANK.whatsappTallerPretty}</a></li>
            <li><a href="mailto:${CRANK.email}">${CRANK.email}</a></li>
          </ul>
        </div>
      </div>
      <a class="foot__mark" href="index.html" aria-label="Crank">${WORDMARK}</a>
      <div class="foot__base">
        <span>© ${new Date().getFullYear()} Crank EC. ${T('Cuenca, Ecuador, 2.560 m s. n. m.', 'Cuenca, Ecuador, 2,560 m above sea level.')}</span>
        <span>No coffee, no ride.</span>
      </div>
    </div>
  </footer>`;
}

function injectGlobals() {
  document.body.insertAdjacentHTML('beforeend', `
  <dialog class="dlg" id="advisorDlg" aria-label="Asesor Crank"></dialog>
  <dialog class="dlg" id="signupDlg" aria-label="Inscripción"></dialog>
  <dialog class="dlg" id="photosDlg" aria-label="Fotos"></dialog>
  <dialog class="dlg dlg--wide" id="routeDlg" aria-label="Ruta"></dialog>
  <dialog class="dlg dlg--wide" id="quickDlg" aria-label="Producto"></dialog>
  <dialog class="dlg" id="bankDlg" aria-labelledby="bankTitle"></dialog>
  <div class="scrim" id="scrim"></div>
  <aside class="drawer" id="cartDrawer" role="dialog" aria-modal="true" aria-labelledby="cartTitle" aria-hidden="true">
    <div class="drawer__head"><h2 id="cartTitle"></h2><button class="xbtn" type="button" data-close-cart>${I.x}</button></div>
    <div class="drawer__items" id="cartItems"></div>
    <div class="drawer__foot" id="cartFooter" hidden>
      <div class="drawer__total"><span id="cartTotalLabel">Total</span><span id="cartTotal">$0</span></div>
      <button class="btn btn--lima btn--block" type="button" data-checkout="whatsapp"></button>
      <button class="btn btn--line btn--block" type="button" data-checkout="bank" hidden></button>
      <p class="drawer__note" id="cartNote"></p>
    </div>
  </aside>
  <dialog class="dlg" id="waDlg" aria-labelledby="waTitle">
    <div class="dlg__in">
      <div class="dlg__head"><h2 class="dlg__title" id="waTitle"></h2><button class="xbtn" type="button" data-close-dlg aria-label="Cerrar">${I.x}</button></div>
      <p class="dlg__sub" id="waSub"></p>
      <a class="btn btn--lima btn--block" id="waDlgLink" href="#" target="_blank" rel="noopener"></a>
    </div>
  </dialog>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <a class="wa" href="#" id="waFloat" target="_blank" rel="noopener">${I.wa}</a>`);
}
function renderGlobalsText() {
  const ct = $('#cartTitle');
  if (ct) {
    ct.textContent = T('Tu carrito', 'Your cart');
    $('[data-close-cart]').setAttribute('aria-label', T('Cerrar carrito', 'Close cart'));
    $('[data-checkout="bank"]').textContent = T('Pagar por transferencia', 'Pay by bank transfer');
    $('#cartNote').textContent = T('Te confirmamos precio, tallas y disponibilidad por WhatsApp. Retiras en tienda o coordinamos el envío.', 'We confirm price, sizes and availability on WhatsApp. Pick up in store or we arrange delivery.');
  }
  const f = $('#waFloat');
  if (f) { f.href = wa(T('Hola Crank! Tengo una consulta.', 'Hi Crank! I have a question.')); f.setAttribute('aria-label', T('Escríbenos por WhatsApp', 'Message us on WhatsApp')); }
}
/* Abre WhatsApp. Si el navegador bloquea la ventana, ofrece el enlace directo. */
function openWA(text, num) {
  const url = wa(text, num);
  let w = null;
  try { w = window.open(url, '_blank'); } catch (e) {}
  if (w) { try { w.opener = null; } catch (e) {} showToast(T('Abriendo WhatsApp', 'Opening WhatsApp')); return; }
  $('#waTitle').textContent = T('Tu mensaje está listo', 'Your message is ready');
  $('#waSub').textContent = T('Ábrelo en WhatsApp y envíalo. Te respondemos en horario de tienda.', 'Open it in WhatsApp and send it. We reply during shop hours.');
  const a = $('#waDlgLink'); a.href = url; a.textContent = T('Abrir WhatsApp', 'Open WhatsApp');
  openDlg('waDlg');
}
function openDlg(id) { const d = document.getElementById(id); if (d && !d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); } }
function closeDlg(d) { if (d && d.open) { if (d.close) d.close(); else d.removeAttribute('open'); } }
let _toastT = null;
function showToast(msg) { const t = $('#toast'); if (!t) return; t.textContent = msg; t.classList.add('is-on'); clearTimeout(_toastT); _toastT = setTimeout(() => t.classList.remove('is-on'), 2400); }
function toggleMenu(open) {
  const m = $('#siteMenu'), b = $('[data-open-menu]'); if (!m) return;
  if (open === m.classList.contains('is-open')) return;
  m.classList.toggle('is-open', open); m.setAttribute('aria-hidden', !open);
  if (b) b.setAttribute('aria-expanded', open);
  document.body.classList.toggle('is-locked', open);
  if (open) { const x = $('[data-close-menu]'); if (x) x.focus(); } else if (b) b.focus();
}
function initNavScroll() {
  const onScroll = () => { const nav = $('#siteNav'), hero = $('.hero'); if (nav) nav.classList.toggle('is-over', !!hero && window.scrollY < hero.offsetHeight - nav.offsetHeight - 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  return onScroll;
}
const todayISO = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const parseISO = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const toISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fmtDate = (d, opts) => new Intl.DateTimeFormat(LANG === 'en' ? 'en-GB' : 'es-EC', opts).format(d);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const loadJSON = (k, def) => { try { const v = JSON.parse(store.get(k)); return v == null ? def : v; } catch (e) { return def; } };

/* ====================== 6. TALLER: SERVICIOS, SEGUIMIENTO, FORMULARIOS === */
function renderServices() {
  const from = (s) => (s.price == null ? T('Se cotiza', 'On quote') : T('desde ', 'from ') + money(s.price) + (s.note ? '*' : ''));
  const note = (s) => (s.note ? ' *' + T(s.note, s.noteEn) : '');
  $$('[data-services="compact"]').forEach((el) => {
    el.innerHTML = SERVICES.map((s) => `<li><span class="prices__name">${esc(T(s.name, s.en))}</span><span class="prices__price">${from(s)}</span></li>`).join('');
  });
  $$('[data-services="full"]').forEach((el) => {
    el.innerHTML = SERVICES.map((s) => `
      <li>
        <h3 class="svc__name">${esc(T(s.name, s.en))}</h3>
        <p class="svc__desc">${esc(T(s.desc, s.descEn) + note(s))}</p>
        <p class="svc__price">${from(s)}</p>
        <a class="btn btn--line btn--sm" href="#" data-advisor="taller" data-servicio="${esc(s.name)}">${T('Agendar', 'Book')}</a>
      </li>`).join('');
  });
  $$('select[data-services-select]').forEach((el) => {
    const v = el.value;
    el.innerHTML = `<option value="">${T('Selecciona un servicio', 'Choose a service')}</option>` + SERVICES.map((s) => `<option value="${esc(s.name)}">${esc(T(s.name, s.en))}${s.price == null ? '' : ' (' + T('desde ', 'from ') + money(s.price) + (s.short ? ', ' + esc(T(s.short, s.shortEn)) : '') + ')'}</option>`).join('') + `<option value="Otro">${T('Otro', 'Other')}</option>`;
    el.value = v;
  });
}
let _stage = 0;
function renderTracker() {
  $$('[data-tracker]').forEach((el) => {
    const s = STAGES[_stage];
    el.innerHTML = `
    <ol class="trk__steps">${STAGES.map((st, n) => `<li><button type="button" data-stage="${n}" class="${n < _stage ? 'is-done' : ''}${n === _stage ? ' is-on' : ''}" aria-current="${n === _stage ? 'step' : 'false'}"><i>${n + 1}</i><span>${T(st.es, st.en)}</span></button></li>`).join('')}</ol>
    <div class="trk__panel">
      <div class="trk__text">
        <p class="label">${T('Etapa', 'Stage')} ${_stage + 1} ${T('de', 'of')} ${STAGES.length}</p>
        <h3 class="h3">${T(s.es, s.en)}</h3>
        <p>${T(s.dEs, s.dEn)}</p>
        <div class="btn-row">
          ${_stage < STAGES.length - 1 ? `<button class="btn btn--line btn--sm" type="button" data-stage="${_stage + 1}">${T('Siguiente etapa', 'Next stage')} ${I.arrow}</button>` : `<button class="btn btn--line btn--sm" type="button" data-stage="0">${T('Ver desde el inicio', 'Start over')}</button>`}
        </div>
      </div>
      <div class="ot" aria-label="${T('Orden de trabajo de ejemplo', 'Sample work order')}">
        <div class="ot__top"><span class="label">OT ${T('de ejemplo', 'sample')}</span><span class="ot__pill is-${s.key}">${T(s.es, s.en)}</span></div>
        <p class="ot__bike">${T('Gravel de aluminio', 'Aluminium gravel bike')}</p>
        <p class="ot__job">${T('Mantenimiento completo', 'Full service')}</p>
        <ul class="ot__log">
          ${STAGES.slice(0, _stage + 1).map((st, n) => `<li class="${n === _stage ? 'is-now' : ''}">${T(st.es, st.en)}</li>`).join('')}
        </ul>
      </div>
    </div>`;
  });
}
function initForms() {
  $$('form[data-wa-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form));
      if (form.dataset.waForm === 'taller') {
        openWA('Hola Crank, quiero agendar un servicio para mi bici.\n'
          + `Nombre: ${d.nombre}\nBici: ${[d.marca, d.modelo].filter(Boolean).join(' ') || '-'}\nServicio: ${d.servicio}\nDía y hora preferidos: ${d.fecha}${d.hora ? ' ' + d.hora : ''}\nTeléfono: ${d.telefono}`
          + (d.domicilio ? '\nServicio a domicilio: sí' : '') + (d.mensaje ? `\nDetalles: ${d.mensaje}` : ''), CRANK.whatsappTaller);
      } else {
        openWA(`Hola Crank! Quiero asesoría:\n\nNombre: ${d.nombre}\nTeléfono: ${d.telefono}\nMe interesa: ${d.interes}` + (d.mensaje ? `\nMensaje: ${d.mensaje}` : ''));
      }
    });
  });
  $$('input[type="date"]').forEach((i) => { i.min = todayISO(); });
  $$('[role="tablist"]').forEach((list) => {
    const tabs = $$('[role="tab"]', list);
    const select = (tab) => tabs.forEach((t) => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; const pane = document.getElementById(t.getAttribute('aria-controls')); if (pane) pane.hidden = !on; });
    tabs.forEach((t) => t.addEventListener('click', () => select(t)));
    list.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const i = tabs.indexOf(document.activeElement); if (i < 0) return;
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); select(n);
    });
    list._select = select;
  });
}

/* ====================== 7. RUTAS: DIFICULTAD Y TIEMPO ==================== */
/* Modelo simple y transparente, ajustado con los tiempos que Crank publica en sus carteles:
   esfuerzo = km + desnivel/100 (100 m de subida pesan como 1 km llano).
   tiempo = esfuerzo / velocidad del ritmo. Gravel rinde 10% menos. Sobre los 3.000 m se rueda más lento. */
const PACES = { tranquilo: { v: 20, es: 'Tranquilo', en: 'Easy' }, medio: { v: 24, es: 'Medio', en: 'Steady' }, fuerte: { v: 28, es: 'Fuerte', en: 'Fast' } };
const LEVELS = [null, { es: 'Suave', en: 'Easy' }, { es: 'Moderada', en: 'Moderate' }, { es: 'Exigente', en: 'Hard' }, { es: 'Dura', en: 'Very hard' }, { es: 'Épica', en: 'Epic' }];
const KINDS = { ruta: { es: 'Ruta', en: 'Road' }, gravel: { es: 'Gravel', en: 'Gravel' } };
const routeById = (id) => ROUTES.find((r) => r.id === id);
const effort = (r) => r.km + r.up / 100;
function routeHours(r, pace) {
  const v = PACES[pace || 'medio'].v * (r.kind === 'gravel' ? 0.9 : 1);
  const alt = r.alt ? 1 + Math.max(0, r.alt - 3000) / 4000 : 1;
  return (effort(r) / v) * alt;
}
function routeLevel(r) {
  const e = effort(r);
  let l = e < 45 ? 1 : e < 75 ? 2 : e < 110 ? 3 : e < 160 ? 4 : 5;
  if ((r.alt || 0) >= 3800 || r.up / r.km > 35) l = Math.min(5, l + 1);
  return l;
}
const fmtHours = (h) => { const m = Math.round(h * 60 / 5) * 5; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} h`; };
const lvlMeter = (l) => `<span class="lvl" role="img" aria-label="${T('Dificultad', 'Difficulty')} ${l} ${T('de', 'of')} 5">${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= l ? 'on' : ''}"></i>`).join('')}<b>${T(LEVELS[l].es, LEVELS[l].en)}</b></span>`;
function routeStats(r, pace) {
  const ap = r.approx ? '≈ ' : '';
  return `<ul class="stats label">
    <li>${I.km}${ap}${fmtNum(r.km)} km</li>
    <li>${I.up}${ap}${fmtNum(r.up, 0)} m+</li>
    <li>${I.time}${fmtHours(routeHours(r, pace))}</li>
  </ul>`;
}
const stopsLine = (r) => (r.stops && r.stops.length ? `<ol class="stops">${r.stops.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>` : '');
function routeFlags(r) {
  const f = [];
  if (r.alt) f.push(T(`Techo: ${fmtNum(r.alt, 0)} m`, `High point: ${fmtNum(r.alt, 0)} m`));
  if (r.oneWay) f.push(T('Solo ida, regreso en transporte', 'One way, return by transport'));
  if (r.transfer) f.push(T('Requiere traslado desde Cuenca', 'Needs a transfer from Cuenca'));
  if (r.selfSupported) f.push(T('Autoabastecida', 'Self-supported'));
  if (r.oficial) f.push(T(`Tiempo del cartel Crank: ${r.oficial}`, `Crank poster time: ${r.oficial}`));
  if (r.src === 'ref') f.push(T('Cifras de referencia pública', 'Public reference figures'));
  if (r.approx) f.push(T('Cifras aproximadas, por confirmar', 'Approximate figures, to be confirmed'));
  return f;
}
function routeCard(r, opts) {
  opts = opts || {};
  const l = routeLevel(r);
  return `
  <article class="rcard" data-kind="${r.kind}">
    <button class="rcard__media" type="button" data-route-open="${r.id}" aria-label="${T('Ver la ruta', 'View route')} ${esc(r.name)}">
      ${pic(r.img, r.name, '(max-width: 760px) 100vw, 33vw')}
      <span class="rcard__kind label">${T(KINDS[r.kind].es, KINDS[r.kind].en)}</span>
    </button>
    <div class="rcard__body">
      <h3 class="rcard__name">${esc(r.name)}</h3>
      ${routeStats(r, opts.pace)}
      ${lvlMeter(l)}
      <p class="rcard__desc">${esc(T(r.es, r.en))}</p>
      <div class="rcard__foot">
        ${opts.add ? `<button class="btn btn--ink btn--sm" type="button" data-trip-add="${r.id}">${I.plus} ${T('Añadir al día', 'Add to day')} ${opts.day}</button>` : `<a class="btn btn--ink btn--sm" href="viaje.html" data-trip-seed="${r.id}">${T('Añadir a mi viaje', 'Add to my trip')}</a>`}
        <button class="tlink" type="button" data-route-open="${r.id}">${T('Ver ruta', 'View route')}</button>
      </div>
    </div>
  </article>`;
}
function openRoute(id) {
  const r = routeById(id); if (!r) return;
  const l = routeLevel(r), pace = (typeof TRIP !== 'undefined' && TRIP.pace) || 'medio';
  $('#routeDlg').innerHTML = `
  <div class="qv">
    <div class="qv__media">${pic(r.img, r.name, '(max-width: 720px) 100vw, 480px')}</div>
    <div class="qv__body">
      <button class="xbtn qv__close" type="button" data-close-dlg aria-label="${T('Cerrar', 'Close')}">${I.x}</button>
      <div><p class="label muted">${T(KINDS[r.kind].es, KINDS[r.kind].en)}</p><h2 class="dlg__title">${esc(r.name)}</h2></div>
      ${lvlMeter(l)}
      <p>${esc(T(r.es, r.en))}</p>
      <dl class="qv__spec">
        <div><dt>${T('Distancia', 'Distance')}</dt><dd>${r.approx ? '≈ ' : ''}${fmtNum(r.km)} km</dd></div>
        <div><dt>${T('Desnivel', 'Climbing')}</dt><dd>${r.approx ? '≈ ' : ''}${fmtNum(r.up, 0)} m+</dd></div>
        <div><dt>${T('Tiempo', 'Time')}</dt><dd>${Object.keys(PACES).map((p) => `${T(PACES[p].es, PACES[p].en)} ${fmtHours(routeHours(r, p))}`).join(' · ')}</dd></div>
        ${r.stops && r.stops.length ? `<div><dt>${T('Recorrido', 'Route')}</dt><dd>${r.stops.map(esc).join(' → ')}</dd></div>` : ''}
        ${routeFlags(r).length ? `<div><dt>${T('Ten en cuenta', 'Good to know')}</dt><dd>${routeFlags(r).join('. ')}.</dd></div>` : ''}
      </dl>
      <div class="btn-row">
        ${$('#tripDays') ? `<button class="btn btn--lima" type="button" data-trip-add="${r.id}" data-close-after>${T('Añadir a mi viaje', 'Add to my trip')}</button>` : `<a class="btn btn--lima" href="viaje.html" data-trip-seed="${r.id}">${T('Añadir a mi viaje', 'Add to my trip')}</a>`}
        <a class="btn btn--line" href="${wa(T(`Hola Crank! Quiero rodar la ruta ${r.name}. ¿Me orientan?`, `Hi Crank! I would like to ride the ${r.name} route. Can you advise me?`))}" target="_blank" rel="noopener">${T('Preguntar a Crank', 'Ask Crank')}</a>
      </div>
    </div>
  </div>`;
  openDlg('routeDlg');
}
function renderRouteLists() {
  $$('[data-routes]').forEach((el) => {
    const ids = el.dataset.routes ? el.dataset.routes.split(',') : ROUTES.map((r) => r.id);
    el.innerHTML = ids.map(routeById).filter(Boolean).map((r) => routeCard(r)).join('');
  });
}

/* ====================== 8. CALENDARIO DE RODADAS ========================= */
const TYPES = { ride: { es: 'Ruta', en: 'Road' }, female: { es: 'Solo mujeres', en: 'Women only' }, gravel: { es: 'Gravel y MTB', en: 'Gravel and MTB' }, evento: { es: 'Evento', en: 'Event' } };
let SIGNUPS = loadJSON('crank_signups', {});
let calMonth = null, calType = 'todo', calSel = null;
const evMonth = (e) => e.month || (e.date || '').slice(0, 7);
const evKey = (e) => e.date || evMonth(e) + '-99';
const upcoming = () => RODADAS.filter((r) => (r.date ? r.date >= todayISO() : evMonth(r) >= todayISO().slice(0, 7))).sort((a, b) => (evKey(a) < evKey(b) ? -1 : 1));
const rodadaById = (id) => RODADAS.find((r) => r.id === id);
const monthDate = (ym) => { const [y, m] = ym.split('-').map(Number); return new Date(y, m - 1, 1); };
const monthName = (ym) => fmtDate(monthDate(ym), { month: 'long', year: 'numeric' });
function gcalLink(ev) {
  const r = routeById(ev.route), d = ev.date.replace(/-/g, ''), [h, m] = (ev.time || '07:00').split(':').map(Number);
  const hrs = r ? Math.ceil(routeHours(r, 'tranquilo')) + 1 : 4, end = new Date(2000, 0, 1, h + hrs, m);
  const p = (n) => String(n).padStart(2, '0');
  const q = new URLSearchParams({ action: 'TEMPLATE', text: `${ev.title} · Crank`, dates: `${d}T${p(h)}${p(m)}00/${d}T${p(Math.min(23, end.getHours()))}${p(end.getMinutes())}00`, ctz: 'America/Guayaquil',
    details: `${ev.es} WhatsApp ${CRANK.whatsappPretty}`, location: 'Crank, Cuenca, Ecuador' });
  return 'https://calendar.google.com/calendar/render?' + q.toString();
}
function eventCard(ev, compact) {
  const r = routeById(ev.route), mine = SIGNUPS[ev.id], dated = !!ev.date;
  const d = dated ? parseISO(ev.date) : monthDate(evMonth(ev));
  const mon = cap(fmtDate(d, { month: 'short' })).replace('.', '');
  const dateBox = dated
    ? `<span class="ev__day">${d.getDate()}</span><span class="label">${mon} ${d.getFullYear()}</span><span class="label ev__dow">${cap(fmtDate(d, { weekday: 'long' }))}</span>`
    : `<span class="ev__day ev__day--mon">${mon}</span><span class="label">${d.getFullYear()}</span>`;
  return `
  <article class="ev${compact ? ' ev--compact' : ''}${mine ? ' is-mine' : ''}" id="ev-${ev.id}">
    <div class="ev__date">${dateBox}</div>
    <div class="ev__main">
      <div class="ev__pills"><span class="tagpill label is-${ev.type}">${T(TYPES[ev.type].es, TYPES[ev.type].en)}</span>${dated ? `<span class="tagpill label is-ok">${T('Confirmada', 'Confirmed')}</span>` : `<span class="tagpill label is-tent">${T('Fecha por anunciar', 'Date to be announced')}</span>`}${mine ? `<span class="tagpill label is-mine">${dated ? T('Estás en la lista', 'You are on the list') : T('Te avisaremos', 'We will let you know')}</span>` : ''}</div>
      <h3 class="ev__name">${esc(ev.title)}</h3>
      <ul class="stats label">
        ${dated ? `<li>${I.pin}${T('Salida', 'Start')} ${ev.time || ''}</li>` : ''}
        ${r ? `<li>${I.km}${r.approx ? '≈ ' : ''}${fmtNum(r.km)} km</li><li>${I.up}${fmtNum(r.up, 0)} m+</li>` : ''}
      </ul>
      ${compact ? '' : `<p class="ev__desc">${esc(T(ev.es, ev.en))}</p>${r ? lvlMeter(routeLevel(r)) : ''}`}
    </div>
    <div class="ev__act">
      ${mine ? `<button class="btn btn--line btn--sm" type="button" data-signup-cancel="${ev.id}">${dated ? T('Salir de la lista', 'Leave the list') : T('Quitar aviso', 'Remove alert')}</button>`
             : ev.form ? `<a class="btn btn--ink btn--sm" href="${esc(ev.form)}" target="_blank" rel="noopener">${T('Inscribirme', 'Sign up')}</a>`
             : `<button class="btn btn--ink btn--sm" type="button" data-signup="${ev.id}">${dated ? T('Apuntarme', 'Sign me up') : T('Avísenme', 'Notify me')}</button>`}
      ${compact ? '' : `${dated ? `<a class="tlink" href="${gcalLink(ev)}" target="_blank" rel="noopener">${T('Añadir a mi calendario', 'Add to my calendar')}</a>` : ''}${r ? `<button class="tlink" type="button" data-route-open="${r.id}">${T('Ver ruta', 'View route')}</button>` : ''}`}
    </div>
  </article>`;
}
function emptyRodadas() {
  return `<div class="empty"><h3 class="h3">${T('Ahora mismo no hay rodadas publicadas.', 'There are no rides published right now.')}</h3>
    <p>${T('Las fechas nuevas se anuncian primero por WhatsApp e Instagram. Mientras tanto, vota la que quieres rodar.', 'New dates are announced first on WhatsApp and Instagram. Meanwhile, vote for the one you want to ride.')}</p>
    <div class="btn-row"><a class="btn btn--ink" href="eventos.html#votar">${T('Votar la próxima rodada', 'Vote for the next ride')}</a></div></div>`;
}
function renderRodadas() {
  const up = upcoming();
  $$('[data-rodadas]').forEach((el) => {
    const n = +el.dataset.rodadas || 0;
    const list = (n ? up.slice(0, n) : up).filter((e) => n || calType === 'todo' || e.type === calType);
    el.innerHTML = list.length ? list.map((e) => eventCard(e, !!n)).join('') : (up.length ? `<p class="muted">${T('No hay rodadas de este tipo por ahora.', 'No rides of this type for now.')}</p>` : emptyRodadas());
  });
  const chips = $('#calTypes');
  if (chips) chips.innerHTML = [['todo', T('Todas', 'All')]].concat(Object.keys(TYPES).filter((k) => RODADAS.some((r) => r.type === k)).map((k) => [k, T(TYPES[k].es, TYPES[k].en)]))
    .map(([k, l]) => `<button class="chip" type="button" data-cal-type="${k}" aria-pressed="${k === calType}">${l}</button>`).join('');
  renderMonth();
}
/* PRÓXIMA RODADA: la más cercana del calendario, con foto, datos e inscripción. */
function renderNextRide() {
  $$('[data-next-ride]').forEach((el) => {
    const ev = RODADAS.find((x) => x.featured) || upcoming()[0];
    if (!ev) { el.innerHTML = ''; return; }
    const ahead = ev.date ? ev.date >= todayISO() : evMonth(ev) >= todayISO().slice(0, 7);
    const r = routeById(ev.route), img = ev.img || (r && r.img) || 'evento-salida';
    const when = ev.date
      ? `${cap(fmtDate(parseISO(ev.date), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}${ev.time ? ', ' + ev.time : ''}`
      : `${cap(monthName(evMonth(ev)))}. ${T('Fecha por anunciar', 'Date to be announced')}`;
    const flags = r ? routeFlags(r).filter((f) => !/cartel|poster|referencia|reference|autoabastecida|self-supported/i.test(f)) : [];
    const cta = ev.form
      ? `<a class="btn btn--lima" href="${esc(ev.form)}" target="_blank" rel="noopener">${T('Inscríbete', 'Sign up')} ${I.arrow}</a>`
      : `<button class="btn btn--lima" type="button" data-signup="${ev.id}">${ev.date ? T('Apuntarme', 'Sign me up') : T('Avísenme', 'Notify me')} ${I.arrow}</button>`;
    el.innerHTML = `
    <section class="sec sec--sand" id="proxima" aria-labelledby="next-t"><div class="wrap split">
      <div class="split__media">${pic(img, ev.title, '(max-width: 900px) 100vw, 40vw')}</div>
      <div class="split__body">
        <p class="label poster__date">${ahead ? T('Próxima rodada', 'Next ride') + ': ' : ''}${when}</p>
        <h2 class="h2" id="next-t">${esc(ev.title)}</h2>
        <p class="lede">${esc(T(ev.es, ev.en))}</p>
        ${r ? routeStats(r) + lvlMeter(routeLevel(r)) : ''}
        ${ev.meet || ev.fee ? `<ul class="stats label">${ev.meet ? `<li>${I.pin}${T('Punto de encuentro', 'Meeting point')}: ${esc(ev.meet)}</li>` : ''}${ev.fee ? `<li>${T('Inscripción', 'Entry')}: ${money(ev.fee)}</li>` : ''}</ul>` : ''}
        ${flags.length ? `<p class="muted">${flags.map(esc).join('. ')}.</p>` : ''}
        <div class="btn-row">${cta}${r ? `<button class="btn btn--line" type="button" data-route-open="${r.id}">${T('Ver la ruta', 'View the route')}</button>` : ''}</div>
      </div>
    </div></section>`;
  });
}
function renderMonth() {
  const el = $('#calGrid'); if (!el) return;
  const up = upcoming();
  if (!calMonth) calMonth = up[0] ? monthDate(evMonth(up[0])) : new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const y = calMonth.getFullYear(), m = calMonth.getMonth(), ym = toISO(calMonth).slice(0, 7), first = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate(), today = todayISO();
  const dows = LANG === 'en' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  let cells = dows.map((d) => `<div class="cal__dow label">${d}</div>`).join('') + '<div class="cal__pad"></div>'.repeat(first);
  for (let d = 1; d <= days; d++) {
    const iso = toISO(new Date(y, m, d)), evs = RODADAS.filter((r) => r.date === iso);
    cells += evs.length
      ? `<button type="button" class="cal__day has-ev${iso === calSel ? ' is-sel' : ''}${iso === today ? ' is-today' : ''}${evs.some((e) => SIGNUPS[e.id]) ? ' is-mine' : ''}" data-cal-day="${iso}" aria-label="${d}: ${esc(evs.map((e) => e.title).join(', '))}"><span>${d}</span><em>${esc(evs[0].title)}</em></button>`
      : `<div class="cal__day${iso === today ? ' is-today' : ''}${iso < today ? ' is-past' : ''}"><span>${d}</span></div>`;
  }
  const inMonth = up.filter((e) => evMonth(e) === ym), tba = inMonth.filter((e) => !e.date), nextEv = up.find((e) => evMonth(e) > ym);
  el.innerHTML = `
    <div class="cal__head">
      <h3 class="h3">${cap(monthName(ym))}</h3>
      <div class="rail-ctrl"><button type="button" data-cal-nav="-1" aria-label="${T('Mes anterior', 'Previous month')}">${I.left}</button><button type="button" data-cal-nav="1" aria-label="${T('Mes siguiente', 'Next month')}">${I.arrow}</button></div>
    </div>
    <div class="cal__grid">${cells}</div>
    ${tba.length ? `<ul class="cal__tba">${tba.map((e) => `<li><button type="button" data-cal-ev="${e.id}"><strong>${esc(e.title)}</strong><span class="label">${T('Este mes, fecha por anunciar', 'This month, date to be announced')}</span></button></li>`).join('')}</ul>` : ''}
    ${inMonth.length ? '' : `<p class="cal__none">${T('Sin rodadas este mes.', 'No rides this month.')}${nextEv ? ` <button class="tlink" type="button" data-cal-goto="${evMonth(nextEv)}">${T('Ir a la siguiente', 'Go to the next one')}: ${esc(nextEv.title)}</button>` : ''}</p>`}`;
}
function flashEvent(id) {
  const card = document.getElementById('ev-' + id); if (!card) return;
  card.scrollIntoView({ behavior: 'smooth', block: 'center' }); card.classList.add('is-flash'); setTimeout(() => card.classList.remove('is-flash'), 1600);
}
function openSignup(id) {
  const ev = rodadaById(id); if (!ev) return;
  const me = loadJSON('crank_me', {}), dated = !!ev.date;
  const when = dated ? `${cap(fmtDate(parseISO(ev.date), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}${ev.time ? ', ' + ev.time : ''}` : cap(monthName(evMonth(ev)));
  $('#signupDlg').innerHTML = `
  <form class="dlg__in" data-signup-form="${ev.id}">
    <div class="dlg__head">
      <div><p class="label muted">${when}</p><h2 class="dlg__title">${esc(ev.title)}</h2></div>
      <button class="xbtn" type="button" data-close-dlg aria-label="${T('Cerrar', 'Close')}">${I.x}</button>
    </div>
    ${dated ? '' : `<p class="note">${T('Todavía no hay día fijo. Déjanos tus datos y Crank te escribe apenas se anuncie la fecha.', 'There is no set day yet. Leave your details and Crank will write to you as soon as the date is announced.')}</p>`}
    <div class="adv__fields">
      <div class="field"><label for="su-nombre">${T('Nombre', 'Name')}</label><input id="su-nombre" name="nombre" required autocomplete="name" value="${esc(me.nombre || '')}"></div>
      <div class="field"><label for="su-tel">WhatsApp</label><input id="su-tel" name="telefono" type="tel" required autocomplete="tel" placeholder="+593 99 999 9999" value="${esc(me.telefono || '')}"></div>
      <div class="field"><label for="su-nivel">${T('¿Cómo vienes rodando?', 'How have you been riding?')}</label>
        <select id="su-nivel" name="nivel" required><option value="">${T('Elige una opción', 'Choose one')}</option><option>${T('Es mi primera rodada larga', 'This is my first long ride')}</option><option>${T('Salgo los fines de semana', 'I ride at weekends')}</option><option>${T('Entreno varias veces por semana', 'I train several times a week')}</option></select></div>
      ${dated ? `<div class="field"><label for="su-n">${T('¿Cuántos vienen contigo?', 'How many are coming with you?')}</label><input id="su-n" name="acompanantes" type="number" min="0" max="10" value="0" inputmode="numeric"></div>
      <div class="field"><label for="su-em">${T('Contacto de emergencia', 'Emergency contact')} <i>(${T('opcional', 'optional')})</i></label><input id="su-em" name="emergencia" placeholder="${T('Nombre y teléfono', 'Name and phone')}"></div>` : ''}
    </div>
    <div class="adv__nav"><button class="btn btn--line" type="button" data-close-dlg>${T('Ahora no', 'Not now')}</button><button class="btn btn--lima" type="submit">${T('Enviar por WhatsApp', 'Send on WhatsApp')}</button></div>
    <p class="form__note">${T('Tu mensaje llega a Crank por WhatsApp. Aquí queda marcado solo en tu dispositivo.', 'Your message reaches Crank on WhatsApp. Here it is marked on your device only.')}</p>
  </form>`;
  openDlg('signupDlg');
}
function submitSignup(form) {
  const ev = rodadaById(form.dataset.signupForm), d = Object.fromEntries(new FormData(form)); if (!ev) return;
  store.set('crank_me', JSON.stringify({ nombre: d.nombre, telefono: d.telefono }));
  SIGNUPS[ev.id] = { at: todayISO() }; store.set('crank_signups', JSON.stringify(SIGNUPS));
  closeDlg($('#signupDlg')); renderRodadas();
  const who = `\n\nNombre: ${d.nombre}\nWhatsApp: ${d.telefono}\nNivel: ${d.nivel}`;
  if (ev.date) openWA(`Hola Crank! Quiero apuntarme a: ${ev.title} (${ev.date}).${who}\nAcompañantes: ${d.acompanantes || 0}` + (d.emergencia ? `\nContacto de emergencia: ${d.emergencia}` : ''));
  else openWA(`Hola Crank! Avísenme cuando haya fecha para: ${ev.title} (${new Intl.DateTimeFormat('es-EC', { month: 'long', year: 'numeric' }).format(monthDate(evMonth(ev)))}).${who}`);
}

/* ====================== 9. VOTACIÓN ===================================== */
const MAX_VOTES = 3;
let VOTES = loadJSON('crank_votes', { picks: [], sent: '' });
function renderVotes() {
  $$('[data-votes]').forEach((el) => {
    const left = MAX_VOTES - VOTES.picks.length;
    el.innerHTML = `
    <div class="vote__grid">${VOTE_OPTIONS.map((o) => { const on = VOTES.picks.includes(o.id); return `
      <button type="button" class="vote${on ? ' is-on' : ''}" data-vote="${o.id}" aria-pressed="${on}" ${!on && left <= 0 ? 'disabled' : ''}>
        <span class="vote__box">${on ? '✓' : ''}</span><span class="vote__txt"><strong>${esc(o.name)}</strong><span>${esc(T(o.es, o.en))}</span></span>
      </button>`; }).join('')}</div>
    <div class="vote__bar">
      <div class="field"><label for="voteIdea">${T('¿Otra idea? Propón una ruta', 'Another idea? Suggest a route')} <i>(${T('opcional', 'optional')})</i></label><input id="voteIdea" maxlength="120" placeholder="${T('Ej: Gualaceo y Chordeleg en gravel', 'E.g. Gualaceo and Chordeleg on gravel')}" value="${esc(VOTES.idea || '')}"></div>
      <div class="vote__send">
        <p class="label">${left > 0 ? T(`Te quedan ${left} de ${MAX_VOTES} votos`, `${left} of ${MAX_VOTES} votes left`) : T('Usaste tus 3 votos', 'You have used your 3 votes')}${VOTES.sent ? ' · ' + T('Enviados el ', 'Sent on ') + VOTES.sent : ''}</p>
        <button class="btn btn--lima" type="button" data-vote-send ${VOTES.picks.length || VOTES.idea ? '' : 'disabled'}>${VOTES.sent ? T('Enviar de nuevo', 'Send again') : T('Enviar mis votos a Crank', 'Send my votes to Crank')}</button>
      </div>
    </div>`;
  });
}
function sendVotes() {
  const idea = ($('#voteIdea') || {}).value || ''; VOTES.idea = idea.trim();
  if (!VOTES.picks.length && !VOTES.idea) return;
  VOTES.sent = todayISO(); store.set('crank_votes', JSON.stringify(VOTES)); renderVotes();
  openWA('Hola Crank! Mis votos para las próximas rodadas:\n\n' + VOTES.picks.map((id) => '• ' + (VOTE_OPTIONS.find((o) => o.id === id) || {}).name).join('\n') + (VOTES.idea ? `\n\nPropongo: ${VOTES.idea}` : ''));
}

/* ====================== 10. ARMA TU VIAJE =============================== */
const TRIP_LEVELS = { principiante: { es: 'Principiante', en: 'Beginner', max: 3 }, intermedio: { es: 'Intermedio', en: 'Intermediate', max: 4 }, avanzado: { es: 'Avanzado', en: 'Advanced', max: 5 } };
const TRIP_KINDS = { ruta: { es: 'Ruta', en: 'Road' }, gravel: { es: 'Gravel', en: 'Gravel' }, mixto: { es: 'Mixto', en: 'Mixed' } };
const EXTRAS = [
  { id: 'guia', es: 'Rodar con alguien de Crank', en: 'Ride with someone from Crank' },
  { id: 'apoyo', es: 'Carro de apoyo', en: 'Support car' },
  { id: 'revision', es: 'Revisión mecánica antes de salir', en: 'Mechanical check before riding' },
  { id: 'bici', es: 'Necesito conseguir bici', en: 'I need to find a bike' },
  { id: 'regreso', es: 'Transporte de regreso', en: 'Transport back' },
];
/* Planes sugeridos por nivel y número de días. null = día libre.
   Criterio: día 1 suave para aclimatarse a los 2.560 m, el reto grande del día 3 en adelante, y un día suave antes del más duro. */
const PLANS = {
  principiante: [['cumbe'], ['azogues', 'cumbe'], ['azogues', 'cumbe', 'cojitambo'], ['azogues', 'cumbe', null, 'cojitambo'], ['azogues', 'cumbe', null, 'cojitambo', 'ingapirca']],
  intermedio: [['cojitambo'], ['cumbe', 'cojitambo'], ['cumbe', 'cojitambo', 'cajas'], ['cumbe', 'cojitambo', 'azogues', 'cajas'], ['cumbe', 'cojitambo', 'ingapirca', 'azogues', 'cajas']],
  avanzado: [['cajas'], ['cojitambo', 'cajas'], ['cojitambo', 'azogues', 'cajas'], ['cojitambo', 'azogues', 'cajas', 'ingapirca'], ['cojitambo', 'azogues', 'cajas', 'cumbe', 'pucara']],
};
let TRIP = Object.assign({ days: [[], [], []], active: 0, pace: 'medio', level: 'intermedio', kind: 'mixto', people: 1, start: '', extras: [], lib: 'todo' }, loadJSON('crank_trip', {}));
function tripFix() {
  if (!Array.isArray(TRIP.days) || !TRIP.days.length) TRIP.days = [[]];
  TRIP.days = TRIP.days.slice(0, 5).map((d) => (Array.isArray(d) ? d.filter(routeById) : []));
  TRIP.active = Math.min(Math.max(0, TRIP.active | 0), TRIP.days.length - 1);
  if (!PACES[TRIP.pace]) TRIP.pace = 'medio';
  if (!TRIP_LEVELS[TRIP.level]) TRIP.level = 'intermedio';
  if (!TRIP_KINDS[TRIP.kind]) TRIP.kind = 'mixto';
  TRIP.people = Math.min(12, Math.max(1, TRIP.people | 0));
  if (!Array.isArray(TRIP.extras)) TRIP.extras = [];
}
const tripSave = () => store.set('crank_trip', JSON.stringify(TRIP));
function suggestTrip() {
  const n = TRIP.days.length;
  let plan = PLANS[TRIP.level][n - 1].slice();
  if (TRIP.kind === 'ruta') plan = plan.map((id) => (id === 'ingapirca' ? null : id));
  if (TRIP.kind === 'gravel' && !plan.includes('ingapirca')) {
    // Mete la ruta de gravel en el lugar del día medio que más se le parece
    const i = plan.indexOf('cojitambo') >= 0 ? plan.indexOf('cojitambo') : plan.length - 1;
    plan[i] = 'ingapirca';
  }
  TRIP.days = plan.map((id) => (id ? [id] : [])); TRIP.active = 0; tripSave(); renderTrip();
  showToast(T('Listo: este es nuestro plan sugerido. Ajústalo a tu gusto.', 'Done: this is our suggested plan. Adjust it as you like.'));
}
function dayTotals(ids) {
  const rs = ids.map(routeById).filter(Boolean);
  return { rs, km: rs.reduce((s, r) => s + r.km, 0), up: rs.reduce((s, r) => s + r.up, 0), h: rs.reduce((s, r) => s + routeHours(r, TRIP.pace), 0),
    lvl: rs.reduce((m, r) => Math.max(m, routeLevel(r)), 0), eff: rs.reduce((s, r) => s + effort(r), 0) };
}
const dayDate = (i) => (TRIP.start ? new Date(parseISO(TRIP.start).getTime() + i * 86400000) : null);
function dayInsights(i) {
  const t = dayTotals(TRIP.days[i]), out = [], d = dayDate(i), max = TRIP_LEVELS[TRIP.level].max;
  const prev = i > 0 ? dayTotals(TRIP.days[i - 1]) : null;
  if (!t.rs.length) { out.push({ tone: 'tip', text: T('Día libre: recupera, toma un café en Crank y recorre la ciudad con la guía.', 'Rest day: recover, have a coffee at Crank and explore the city with the guide.') }); }
  t.rs.forEach((r) => {
    if ((r.alt || 0) >= 3800 && i < 2) out.push({ tone: 'warn', text: T(`${r.name} sube a ${fmtNum(r.alt, 0)} m. Si vienes del nivel del mar, déjala para el día 3 o después.`, `${r.name} climbs to ${fmtNum(r.alt, 0)} m. If you are coming from sea level, leave it for day 3 or later.`) });
    if (routeLevel(r) > max) out.push({ tone: 'warn', text: T(`${r.name} es ${LEVELS[routeLevel(r)].es.toLowerCase()} para un nivel ${TRIP_LEVELS[TRIP.level].es.toLowerCase()}. Escríbenos y la revisamos contigo.`, `${r.name} is ${LEVELS[routeLevel(r)].en.toLowerCase()} for a ${TRIP_LEVELS[TRIP.level].en.toLowerCase()} rider. Message us and we will go over it with you.`) });
    if (r.oneWay) out.push({ tone: 'tip', text: T('Es solo ida: pide el transporte de regreso.', 'It is one way: ask for transport back.') });
    if (r.transfer) out.push({ tone: 'tip', text: T('No sale desde Cuenca: hay que coordinar el traslado.', 'It does not start in Cuenca: the transfer needs arranging.') });
    if (r.selfSupported) out.push({ tone: 'tip', text: T('Autoabastecida: lleva tu hidratación, comida y kit de reparación.', 'Self-supported: bring your own drinks, food and repair kit.') });
  });
  if (prev && prev.lvl >= 4 && t.lvl >= 4) out.push({ tone: 'warn', text: T('Dos días duros seguidos. Pon un día suave o libre en medio.', 'Two very hard days in a row. Put an easy or rest day in between.') });
  if (t.h > 6.5) out.push({ tone: 'warn', text: T(`Jornada larga: más de ${Math.floor(t.h)} horas en movimiento. Sal temprano.`, `A long day: more than ${Math.floor(t.h)} hours of riding. Start early.`) });
  if (i === 0 && t.rs.length && t.lvl <= 2) out.push({ tone: 'ok', text: T('Buen primer día: suave, para aclimatarte a los 2.560 m de Cuenca.', 'A good first day: easy, to get used to Cuenca\'s 2,560 m.') });
  if (d) {
    const ev = RODADAS.find((r) => r.date === toISO(d));
    if (ev) out.push({ tone: 'ok', text: T(`Ese día Crank rueda ${ev.title}. Puedes sumarte desde el calendario.`, `Crank rides ${ev.title} that day. You can join from the calendar.`) });
    if (!CRANK.horario[d.getDay()]) out.push({ tone: 'tip', text: T('Ese día la tienda está cerrada: coordina antes lo que necesites.', 'The shop is closed that day: arrange what you need beforehand.') });
  }
  return out;
}
function tripSummary() {
  const per = TRIP.days.map(dayTotals), ride = per.filter((t) => t.rs.length);
  return { per, rideDays: ride.length, km: ride.reduce((s, t) => s + t.km, 0), up: ride.reduce((s, t) => s + t.up, 0), h: ride.reduce((s, t) => s + t.h, 0), maxEff: Math.max(120, ...per.map((t) => t.eff)) };
}
const seg = (name, opts, cur) => `<div class="seg" role="group">${opts.map(([k, l]) => `<button type="button" data-trip-set="${name}" data-val="${k}" aria-pressed="${k === cur}">${l}</button>`).join('')}</div>`;
function renderTrip() {
  if (!$('#tripPanel')) return;
  tripFix();
  const S = tripSummary(), n = TRIP.days.length;
  const setup = $('#tripSetup');
  if (setup) setup.innerHTML = `
    <div class="setup__row">
      <div class="setup__f"><span class="label">${T('Días en Cuenca', 'Days in Cuenca')}</span>
        <div class="stepper"><button type="button" data-trip-days="-1" aria-label="${T('Un día menos', 'One day fewer')}" ${n <= 1 ? 'disabled' : ''}>−</button><b>${n}</b><button type="button" data-trip-days="1" aria-label="${T('Un día más', 'One more day')}" ${n >= 5 ? 'disabled' : ''}>+</button></div></div>
      <div class="setup__f"><span class="label">${T('Tu nivel', 'Your level')}</span>${seg('level', Object.keys(TRIP_LEVELS).map((k) => [k, T(TRIP_LEVELS[k].es, TRIP_LEVELS[k].en)]), TRIP.level)}</div>
      <div class="setup__f"><span class="label">${T('Terreno', 'Terrain')}</span>${seg('kind', Object.keys(TRIP_KINDS).map((k) => [k, T(TRIP_KINDS[k].es, TRIP_KINDS[k].en)]), TRIP.kind)}</div>
      <div class="setup__f"><span class="label">${T('Ritmo', 'Pace')}</span>${seg('pace', Object.keys(PACES).map((k) => [k, T(PACES[k].es, PACES[k].en)]), TRIP.pace)}</div>
      <div class="setup__f"><label class="label" for="tripStart">${T('Llegas el', 'You arrive on')} <i>(${T('opcional', 'optional')})</i></label><input id="tripStart" type="date" min="${todayISO()}" value="${esc(TRIP.start)}"></div>
    </div>
    <div class="btn-row"><button class="btn btn--lima" type="button" data-trip-suggest>${T('Sugerir mi viaje', 'Suggest my trip')} ${I.arrow}</button><span class="muted">${T('Lo armamos según tus días y tu nivel. Después cambias lo que quieras.', 'We build it from your days and level. Then you change whatever you like.')}</span></div>`;
  const lib = $('#tripLib');
  if (lib) {
    const list = ROUTES.filter((r) => TRIP.lib === 'todo' || r.kind === TRIP.lib).sort((a, b) => effort(a) - effort(b));
    lib.innerHTML = `<div class="chips">${[['todo', T('Todas', 'All')], ['ruta', T('Ruta', 'Road')], ['gravel', 'Gravel']].map(([k, l]) => `<button class="chip" type="button" data-trip-set="lib" data-val="${k}" aria-pressed="${k === TRIP.lib}">${l}<sup>${k === 'todo' ? ROUTES.length : ROUTES.filter((r) => r.kind === k).length}</sup></button>`).join('')}</div>
      <div class="rgrid">${list.map((r) => routeCard(r, { add: true, day: TRIP.active + 1, pace: TRIP.pace })).join('')}</div>`;
  }
  const dayBlock = (ids, i) => {
    const t = S.per[i], d = dayDate(i), ins = dayInsights(i);
    return `
    <li class="day${i === TRIP.active ? ' is-active' : ''}">
      <button class="day__head" type="button" data-trip-active="${i}" aria-pressed="${i === TRIP.active}">
        <span class="day__n">${T('Día', 'Day')} ${i + 1}</span>
        <span class="label day__date">${d ? cap(fmtDate(d, { weekday: 'short', day: 'numeric', month: 'short' })) : ''}</span>
        <span class="label day__pick">${i === TRIP.active ? T('Añadiendo aquí', 'Adding here') : T('Elegir', 'Select')}</span>
      </button>
      ${t.rs.map((r, k) => `
        <div class="leg">
          <div><button class="leg__name" type="button" data-route-open="${r.id}">${esc(r.name)}</button>
            <p class="label leg__st">${r.approx ? '≈ ' : ''}${fmtNum(r.km)} km · ${fmtNum(r.up, 0)} m+ · ${fmtHours(routeHours(r, TRIP.pace))}</p>${lvlMeter(routeLevel(r))}</div>
          <button class="xbtn xbtn--sm" type="button" data-trip-del="${i}:${k}" aria-label="${T('Quitar', 'Remove')} ${esc(r.name)}">${I.x}</button>
        </div>`).join('')}
      ${t.rs.length > 1 ? `<p class="label day__tot">${T('Total del día', 'Day total')}: ${fmtNum(t.km)} km · ${fmtNum(t.up, 0)} m+ · ${fmtHours(t.h)}</p>` : ''}
      ${ins.map((x) => `<p class="hint is-${x.tone}">${esc(x.text)}</p>`).join('')}
    </li>`;
  };
  $('#tripPanel').innerHTML = `
    <div class="trip__head"><h2 class="h3">${T('Tu viaje', 'Your trip')}</h2><button class="tlink" type="button" data-trip-reset>${T('Vaciar', 'Clear')}</button></div>
    <dl class="trip__sum">
      <div><dt class="label">${T('Días de ruta', 'Riding days')}</dt><dd>${S.rideDays}<small> / ${n}</small></dd></div>
      <div><dt class="label">${T('Distancia', 'Distance')}</dt><dd>${fmtNum(S.km, 0)}<small> km</small></dd></div>
      <div><dt class="label">${T('Desnivel', 'Climbing')}</dt><dd>${fmtNum(S.up, 0)}<small> m+</small></dd></div>
      <div><dt class="label">${T('En movimiento', 'Moving time')}</dt><dd>${S.h ? fmtHours(S.h).replace(' h', '') : '0:00'}<small> h</small></dd></div>
    </dl>
    <div class="chart" role="img" aria-label="${T('Esfuerzo por día', 'Effort per day')}">${S.per.map((t, i) => `<div class="chart__col${i === TRIP.active ? ' is-active' : ''}"><span class="label">${t.rs.length ? fmtNum(t.km, 0) + ' km' : T('libre', 'rest')}</span><i class="lv${t.lvl}" style="height:${Math.max(3, Math.round((t.eff / S.maxEff) * 100))}%"></i><b>${i + 1}</b></div>`).join('')}</div>
    <ol class="days" id="tripDays">${TRIP.days.map(dayBlock).join('')}</ol>
    <div class="trip__opts">
      <div class="setup__f"><span class="label">${T('¿Cuántos ruedan?', 'How many riders?')}</span><div class="stepper"><button type="button" data-trip-people="-1" aria-label="${T('Uno menos', 'One fewer')}" ${TRIP.people <= 1 ? 'disabled' : ''}>−</button><b>${TRIP.people}</b><button type="button" data-trip-people="1" aria-label="${T('Uno más', 'One more')}" ${TRIP.people >= 12 ? 'disabled' : ''}>+</button></div></div>
      <div><span class="label">${T('Quiero consultar', 'I would like to ask about')}</span>
        <div class="checks">${EXTRAS.map((x) => `<button type="button" class="check" data-trip-extra="${x.id}" aria-pressed="${TRIP.extras.includes(x.id)}">${T(x.es, x.en)}</button>`).join('')}</div></div>
    </div>
    <div class="trip__act">
      <button class="btn btn--lima btn--block" type="button" data-trip-send ${S.rideDays ? '' : 'disabled'}>${T('Enviar mi viaje a Crank', 'Send my trip to Crank')}</button>
      <button class="btn btn--line btn--block" type="button" data-trip-copy ${S.rideDays ? '' : 'disabled'}>${T('Copiar resumen', 'Copy summary')}</button>
    </div>
    <p class="form__note">${T('Tiempos estimados en movimiento, sin paradas, calibrados con los tiempos de los carteles de Crank. Tu viaje se guarda en este dispositivo.', 'Estimated moving times, without stops, calibrated against the times on Crank\'s ride posters. Your trip is saved on this device.')}</p>`;
  const bar = $('#tripBar');
  if (bar) bar.innerHTML = `<span><b>${T('Tu viaje', 'Your trip')}</b> ${S.rideDays}/${n} ${T('días', 'days')} · ${fmtNum(S.km, 0)} km · ${fmtNum(S.up, 0)} m+</span><a class="btn btn--lima btn--sm" href="#plan">${T('Ver', 'View')}</a>`;
}
function tripText() {
  const S = tripSummary();
  const lines = TRIP.days.map((ids, i) => {
    const t = S.per[i], d = dayDate(i), head = `Día ${i + 1}${d ? ' (' + fmtDate(d, { weekday: 'short', day: 'numeric', month: 'short' }) + ')' : ''}: `;
    return head + (t.rs.length ? t.rs.map((r) => `${r.name} · ${fmtNum(r.km)} km · ${fmtNum(r.up, 0)} m+ · ≈ ${fmtHours(routeHours(r, TRIP.pace))}`).join(' + ') : 'libre');
  });
  const ex = TRIP.extras.map((id) => (EXTRAS.find((x) => x.id === id) || {}).es).filter(Boolean);
  return 'Hola Crank! Armé este viaje en la web:\n\n' + lines.join('\n')
    + `\n\nTotal: ${S.rideDays} días de ruta · ${fmtNum(S.km, 0)} km · ${fmtNum(S.up, 0)} m+ · ≈ ${fmtHours(S.h)}`
    + `\nNivel: ${TRIP_LEVELS[TRIP.level].es} · Ritmo: ${PACES[TRIP.pace].es} · Personas: ${TRIP.people}`
    + (TRIP.start ? `\nLlegada: ${TRIP.start}` : '') + (ex.length ? `\nQuiero consultar: ${ex.join(', ').toLowerCase()}` : '');
}
function tripAdd(id) {
  if (!routeById(id)) return;
  tripFix();
  if (TRIP.days[TRIP.active].includes(id)) { showToast(T('Esa ruta ya está en este día', 'That route is already in this day')); return; }
  TRIP.days[TRIP.active].push(id); tripSave(); renderTrip();
  showToast(T(`Añadida al día ${TRIP.active + 1}`, `Added to day ${TRIP.active + 1}`));
}
function tripHandle(t) {
  if (t.matches('[data-trip-add]')) { tripAdd(t.dataset.tripAdd); if (t.hasAttribute('data-close-after')) closeDlg(t.closest('dialog')); return true; }
  if (t.matches('[data-trip-del]')) { const [i, k] = t.dataset.tripDel.split(':').map(Number); TRIP.days[i].splice(k, 1); }
  else if (t.matches('[data-trip-active]')) TRIP.active = +t.dataset.tripActive;
  else if (t.matches('[data-trip-set]')) TRIP[t.dataset.tripSet] = t.dataset.val;
  else if (t.matches('[data-trip-days]')) { const n = TRIP.days.length + +t.dataset.tripDays; if (n < 1 || n > 5) return true; if (+t.dataset.tripDays > 0) TRIP.days.push([]); else TRIP.days.pop(); }
  else if (t.matches('[data-trip-people]')) TRIP.people += +t.dataset.tripPeople;
  else if (t.matches('[data-trip-extra]')) { const id = t.dataset.tripExtra, k = TRIP.extras.indexOf(id); if (k >= 0) TRIP.extras.splice(k, 1); else TRIP.extras.push(id); }
  else if (t.matches('[data-trip-suggest]')) { suggestTrip(); return true; }
  else if (t.matches('[data-trip-reset]')) { TRIP.days = TRIP.days.map(() => []); TRIP.active = 0; TRIP.extras = []; }
  else if (t.matches('[data-trip-send]')) { openWA(tripText()); return true; }
  else if (t.matches('[data-trip-copy]')) { const txt = tripText(), ok = () => showToast(T('Resumen copiado', 'Summary copied')); try { navigator.clipboard.writeText(txt).then(ok, () => showToast(T('No se pudo copiar', 'Could not copy'))); } catch (e) { showToast(T('No se pudo copiar', 'Could not copy')); } return true; }
  else return false;
  tripSave(); renderTrip(); return true;
}

/* ====================== 8b. FOTOS DE LAS RODADAS ======================= */
/* Cada rodada tiene su carpeta privada en Google Drive (GALLERIES, sección 2).
   Aquí solo se pide acceso: nombre, número y correo llegan a Crank por WhatsApp y Crank comparte la carpeta con ese correo. */
let PHOTO_REQ = {};
try { PHOTO_REQ = JSON.parse(store.get('crank_photos') || '{}') || {}; } catch (e) { PHOTO_REQ = {}; }
const galleryById = (id) => GALLERIES.find((g) => g.id === id);

function openPhotos(id) {
  const g = galleryById(id); if (!g) return;
  let me = {}; try { me = JSON.parse(store.get('crank_me') || '{}') || {}; } catch (e) {}
  const asked = PHOTO_REQ[id];
  $('#photosDlg').innerHTML = `
  <form class="dlg__in" data-photos-form="${g.id}">
    <div class="dlg__head">
      <div><p class="label muted">${T('Fotos de la rodada', 'Ride photos')}</p><h2 class="dlg__title">${esc(g.name)}</h2></div>
      <button class="xbtn" type="button" data-close-dlg aria-label="${T('Cerrar', 'Close')}">${I.x}</button>
    </div>
    <p class="dlg__sub">${T('Las fotos están en una carpeta privada de Google Drive. Déjanos tus datos y, cuando aprobemos tu acceso, te llega la invitación al correo que pongas.', 'The photos are in a private Google Drive folder. Leave your details and once we approve your access, the invitation arrives at the email you give us.')}</p>
    ${asked ? `<p class="note">${T(`Ya pediste acceso el ${asked.at}. Si no te llegó la invitación, revisa tu correo o escríbenos.`, `You already asked for access on ${asked.at}. If the invitation has not arrived, check your email or message us.`)}</p>` : ''}
    <div class="adv__fields">
      <div class="field"><label for="ph-nombre">${T('Nombre', 'Name')}</label><input id="ph-nombre" name="nombre" required autocomplete="name" value="${esc(me.nombre || '')}"></div>
      <div class="field"><label for="ph-tel">${T('Número de WhatsApp', 'WhatsApp number')}</label><input id="ph-tel" name="telefono" type="tel" required autocomplete="tel" placeholder="+593 99 999 9999" value="${esc(me.telefono || '')}"></div>
      <div class="field"><label for="ph-mail">${T('Correo', 'Email')} <i>(${T('mejor si es Gmail', 'Gmail works best')})</i></label><input id="ph-mail" name="correo" type="email" required autocomplete="email" placeholder="nombre@gmail.com" value="${esc(me.correo || '')}"></div>
    </div>
    <div class="adv__nav"><button class="btn btn--line" type="button" data-close-dlg>${T('Ahora no', 'Not now')}</button><button class="btn btn--lima" type="submit">${asked ? T('Pedir acceso otra vez', 'Ask again') : T('Pedir acceso', 'Ask for access')}</button></div>
    ${g.drive ? `<a class="tlink" href="${esc(g.drive)}" target="_blank" rel="noopener">${T('Ya me aprobaron: abrir la carpeta', 'I am approved: open the folder')} ${I.arrow}</a>` : ''}
    <p class="form__note">${T('Tu solicitud llega a Crank por WhatsApp. Solo ven las fotos las personas aprobadas.', 'Your request reaches Crank on WhatsApp. Only approved people can see the photos.')}</p>
  </form>`;
  openDlg('photosDlg');
}
function submitPhotos(form) {
  const g = galleryById(form.dataset.photosForm), d = Object.fromEntries(new FormData(form)); if (!g) return;
  let me = {}; try { me = JSON.parse(store.get('crank_me') || '{}') || {}; } catch (e) {}
  store.set('crank_me', JSON.stringify(Object.assign(me, { nombre: d.nombre, telefono: d.telefono, correo: d.correo })));
  PHOTO_REQ[g.id] = { at: todayISO() }; store.set('crank_photos', JSON.stringify(PHOTO_REQ));
  closeDlg($('#photosDlg'));
  openWA(`Hola Crank! Quiero acceso a las fotos de: ${g.name}.\n\nNombre: ${d.nombre}\nWhatsApp: ${d.telefono}\nCorreo: ${d.correo}`);
}

/* ====================== 9. MARKETPLACE Y CARRITO ======================== */
/* Catálogo con filtros, detalle del producto, carrito y pedido por WhatsApp o transferencia.
   Los datos viven en PRODUCTS y MARKET_CATS (sección 2). */
let CART = {};
try { CART = JSON.parse(store.get('crank_cart') || '{}') || {}; } catch (e) { CART = {}; }
const saveCart = () => store.set('crank_cart', JSON.stringify(CART));
const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
const priceText = (p) => (p.price == null ? T('Consultar', 'Ask') : money(p.price));
const cartKey = (id, size) => (size ? `${id}|${size}` : id);
function cartLines() {
  return Object.entries(CART).map(([k, q]) => { const i = k.indexOf('|'); const id = i < 0 ? k : k.slice(0, i); return { k, p: findProduct(id), size: i < 0 ? '' : k.slice(i + 1), q }; })
    .filter((l) => l.p && l.q > 0);
}
const lineName = (l, lang) => (lang === 'en' ? (l.p.en || l.p.name) : l.p.name) + (l.size ? (lang === 'en' ? ` (size ${l.size})` : ` (talla ${l.size})`) : '');
const cartCount = () => cartLines().reduce((s, l) => s + l.q, 0);
const cartPriced = (lines) => lines.length > 0 && lines.every((l) => l.p.price != null);

function productCard(p) {
  const name = T(p.name, p.en);
  const tag = p.tag ? T(p.tag, p.tagEn) : '';
  return `
  <article class="pcard">
    <button class="pcard__media" type="button" data-quick="${p.id}" aria-label="${esc(T('Ver detalle de ', 'See details of ') + name)}">
      ${pic(p.img, name, '(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw')}
      ${tag ? `<span class="pcard__tag label${p.tagTone ? ' is-' + p.tagTone : ''}">${esc(tag)}</span>` : ''}
      <span class="pcard__view label">${T('Ver detalle', 'See details')}</span>
    </button>
    <div>
      <p class="pcard__brand label">${esc(p.brand)}</p>
      <h3 class="pcard__name">${esc(name)}</h3>
      <ul class="pcard__attrs label">${(LANG === 'en' && p.attrsEn ? p.attrsEn : p.attrs || []).map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
    </div>
    <div class="pcard__foot">
      <span class="pcard__price">${priceText(p)}</span>
      ${p.sizes ? `<button class="pcard__add" type="button" data-quick="${p.id}" aria-label="${esc(T('Elegir talla: ', 'Choose size: ') + name)}">${I.plus} ${T('Talla', 'Size')}</button>`
        : `<button class="pcard__add" type="button" data-add="${p.id}" aria-label="${esc(T('Añadir al carrito: ', 'Add to cart: ') + name)}">${I.plus} ${T('Añadir', 'Add')}</button>`}
    </div>
  </article>`;
}

/* Tarjetas del marketplace (estilo Re:Wear): precio, precio original tachado y % de descuento, talla, estado y vendedor. */
const offPct = (p) => (p.price != null && p.rrp && p.rrp > p.price ? Math.round((1 - p.price / p.rrp) * 100) : 0);
function priceBlock(p) {
  if (p.price == null) return `<strong>${T('Consultar', 'Ask')}</strong>`;
  const off = offPct(p);
  return `<strong>${money(p.price)}</strong>${p.rrp ? ` <s>${T('PVP', 'RRP')} ${money(p.rrp)}</s>` : ''}${off ? ` <b>-${off}%</b>` : ''}`;
}
const sizeText = (p) => (p.size ? p.size : p.sizes && p.sizes.length ? (p.sizes.length > 2 ? `${p.sizes[0]} ${T('a', 'to')} ${p.sizes[p.sizes.length - 1]}` : p.sizes.join(T(' y ', ' and '))) : '');
function mkCard(p) {
  const name = T(p.name, p.en);
  const tag = p.sold ? '' : condOf(p) === 'usado' ? T('Usado', 'Pre-owned') : condOf(p) === 'anterior' ? T('Temporada anterior', 'Previous season') : p.tag ? T(p.tag, p.tagEn) : '';
  const tone = condOf(p) === 'usado' ? 'lavanda' : condOf(p) === 'anterior' ? 'lima' : p.tagTone;
  const z = sizeText(p);
  return `
  <article class="mcard${p.sold ? ' is-sold' : ''}">
    <div class="mcard__media">
      <button class="mcard__img" type="button" data-quick="${p.id}" aria-label="${esc(T('Ver detalle de ', 'See details of ') + name)}">
        ${pic(p.img, name, '(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw')}
        ${tag ? `<span class="pcard__tag label${tone ? ' is-' + tone : ''}">${esc(tag)}</span>` : ''}
        ${p.sold ? `<span class="mcard__sold">${T('Vendido', 'Sold')}</span>` : ''}
      </button>
      ${p.sold ? '' : `<button class="mcard__bag" type="button" ${p.sizes ? `data-quick="${p.id}"` : `data-add="${p.id}"`} aria-label="${esc(T('Añadir al carrito: ', 'Add to cart: ') + name)}">${I.bag}</button>`}
    </div>
    <p class="mcard__brand label">${esc(p.brand)}</p>
    <h3 class="mcard__name"><button type="button" data-quick="${p.id}">${esc(name)}</button></h3>
    <p class="mcard__price">${p.sold ? `<span>${T('¡Te lo perdiste!', 'You missed it!')}</span>` : priceBlock(p)}</p>
    ${z ? `<p class="mcard__meta">${p.size ? T('Talla', 'Size') : T('Tallas', 'Sizes')}: ${esc(z)}</p>` : ''}
    ${p.condition ? `<p class="mcard__meta">${T('Estado', 'Condition')}: ${esc(p.condition)}</p>` : ''}
    ${p.seller ? `<p class="mcard__seller">${T('Publicado por', 'Listed by')} ${esc(p.seller)}</p>` : ''}
  </article>`;
}
function sellCard() {
  return `
  <article class="mcard mcard--sell">
    <div class="mcard__sellbox">
      <p class="label">${T('Segunda vida', 'Second life')}</p>
      <h3 class="display">${T('Vende lo que ya no usas', 'Sell what you no longer ride')}</h3>
      <p>${T('Bicis, ropa y equipo. Nos envías fotos, lo revisamos y lo publicamos por ti.', 'Bikes, apparel and gear. Send us photos, we check it and list it for you.')}</p>
      <button class="btn btn--lima" type="button" data-sell>${T('Vender mi producto', 'Sell my item')} ${I.arrow}</button>
    </div>
  </article>`;
}
function mkEmpty() {
  if (_mk.cond === 'usado') return `<div class="mk-empty"><h3 class="h3">${T('Todavía no hay productos usados publicados.', 'No pre-owned items listed yet.')}</h3><p>${T('Sé de los primeros en vender: bicis, ropa y equipo en buen estado. Crank lo revisa y lo publica por ti.', 'Be one of the first to sell: bikes, apparel and gear in good condition. Crank checks it and lists it for you.')}</p><div class="btn-row"><button class="btn btn--lima" type="button" data-sell>${T('Vender mi producto', 'Sell my item')} ${I.arrow}</button></div></div>`;
  if (_mk.cond === 'anterior') return `<div class="mk-empty"><h3 class="h3">${T('Muy pronto: temporadas anteriores.', 'Coming soon: previous seasons.')}</h3><p>${T('Estamos preparando modelos de temporadas anteriores con descuento. Pregúntanos por WhatsApp qué tenemos hoy.', 'We are getting previous-season models ready at a discount. Ask us on WhatsApp what we have today.')}</p><div class="btn-row"><a class="btn btn--line" href="${wa(T('Hola Crank! ¿Qué tienen de temporadas anteriores?', 'Hi Crank! What do you have from previous seasons?'))}" target="_blank" rel="noopener">${T('Preguntar por WhatsApp', 'Ask on WhatsApp')}</a></div></div>`;
  return `<p class="muted">${T('No hay productos con este filtro todavía. Pregúntanos por WhatsApp.', 'No products with this filter yet. Ask us on WhatsApp.')}</p>`;
}
function submitSell(form) {
  const d = Object.fromEntries(new FormData(form));
  openWA('Hola Crank! Quiero vender un producto en el marketplace.\n\n'
    + `Nombre: ${d.nombre}\nWhatsApp: ${d.telefono}\nTipo: ${d.tipo}\nMarca y modelo: ${d.marca}\n`
    + (d.talla ? `Talla: ${d.talla}\n` : '') + `Estado: ${d.estado}\n` + (d.anio ? `Año de compra: ${d.anio}\n` : '')
    + `Precio que espero: $${d.precio}` + (d.pvp ? `\nPrecio original: $${d.pvp}` : '') + (d.mensaje ? `\nDetalles: ${d.mensaje}` : '')
    + '\n\nTe envío las fotos en este chat.');
  closeDlg($('#sellDlg')); form.reset();
}
function submitOffer(form) {
  const p = findProduct(form.dataset.offerForm); if (!p) return;
  const v = Number(new FormData(form).get('oferta'));
  if (!v || v <= 0) { showToast(T('Escribe tu oferta en dólares', 'Enter your offer in dollars')); return; }
  openWA(`Hola Crank! Quiero hacer una oferta por: ${p.name}${p.size ? ` (talla ${p.size})` : ''}.\nMi oferta: ${money(v)}${p.price != null ? ` (precio publicado ${money(p.price)})` : ''}.`);
}
let _mk = { cond: 'todo', cat: 'todo', sub: '', g: '' };
function marketList() {
  const order = MARKET_CATS.map((c) => c.key);
  return PRODUCTS.filter((p) => (_mk.cond === 'todo' || condOf(p) === _mk.cond) && (_mk.cat === 'todo' || p.cat === _mk.cat) && (!_mk.sub || p.sub === _mk.sub) && (!_mk.g || p.gender === _mk.g || p.gender === 'u'))
    .sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat));
}
function renderMarket(f) {
  if (f) {
    if (f.cond != null) _mk.cond = f.cond;
    if (f.cat != null && f.cat !== _mk.cat) { _mk.cat = f.cat; _mk.sub = ''; _mk.g = ''; }
    if (f.sub != null) _mk.sub = f.sub;
    if (f.g != null) _mk.g = f.g;
  }
  const cat = MARKET_CATS.find((c) => c.key === _mk.cat) || MARKET_CATS[0];
  const grid = $('#productsGrid');
  if (grid) {
    const list = marketList();
    const cards = list.map(mkCard);
    if (_mk.cond !== 'anterior' && list.length) cards.splice(Math.min(7, cards.length), 0, sellCard());
    grid.innerHTML = cards.length ? cards.join('') : mkEmpty();
    const cnt = $('#mkCount'); if (cnt) cnt.textContent = T(`${list.length} ${list.length === 1 ? 'resultado' : 'resultados'}`, `${list.length} ${list.length === 1 ? 'result' : 'results'}`);
    const tit = $('#mkTitle'); if (tit) { const c = MARKET_CONDS.find((x) => x.key === _mk.cond); tit.textContent = _mk.cond === 'todo' ? T('Compra todo', 'Shop all') : T(c.es, c.en); }
  }
  const conds = $('#mkConds');
  if (conds) conds.innerHTML = MARKET_CONDS.map((c) => {
    const n = c.key === 'todo' ? PRODUCTS.length : PRODUCTS.filter((p) => condOf(p) === c.key).length;
    return `<button type="button" role="tab" data-mk-cond="${c.key}" aria-selected="${c.key === _mk.cond}">${T(c.es, c.en)} <sup>${n}</sup></button>`;
  }).join('');
  const chips = $('#shopFilters');
  if (chips) {
    chips.setAttribute('aria-label', T('Categorías', 'Categories'));
    chips.innerHTML = MARKET_CATS.map((c) => {
      const pool = PRODUCTS.filter((p) => _mk.cond === 'todo' || condOf(p) === _mk.cond);
      const n = c.key === 'todo' ? pool.length : pool.filter((p) => p.cat === c.key).length;
      return (n || c.key === 'todo') ? `<button class="chip" type="button" data-mk-filter="${c.key}" aria-pressed="${c.key === _mk.cat}">${T(c.es, c.en)}<sup>${n}</sup></button>` : '';
    }).join('');
  }
  const subs = $('#shopSubs');
  if (subs) {
    if (!cat.subs) { subs.hidden = true; subs.innerHTML = ''; }
    else {
      subs.hidden = false;
      subs.setAttribute('aria-label', T('Subcategorías', 'Subcategories'));
      const inCat = PRODUCTS.filter((p) => p.cat === cat.key && (_mk.cond === 'todo' || condOf(p) === _mk.cond));
      const chipsHtml = [{ key: '', es: 'Todo', en: 'All' }].concat(cat.subs).map((s2) => {
        const n = s2.key ? inCat.filter((p) => p.sub === s2.key).length : inCat.length;
        return n ? `<button class="chip" type="button" data-mk-sub="${s2.key || '*'}" aria-pressed="${(s2.key || '') === _mk.sub}">${T(s2.es, s2.en)}<sup>${n}</sup></button>` : '';
      }).join('');
      const seg = cat.gender ? `<div class="seg" role="group" aria-label="${T('Hombre o mujer', 'Men or women')}">${[['', 'Todos', 'All'], ['h', 'Hombre', 'Men'], ['m', 'Mujer', 'Women']].map(([k, es, en]) => `<button type="button" data-mk-g="${k || '*'}" aria-pressed="${k === _mk.g}">${T(es, en)}</button>`).join('')}</div>` : '';
      subs.innerHTML = `<div class="chips chips--sub">${chipsHtml}</div>${seg}`;
    }
  }
  updateCart();
}

let _qv = { id: '', size: '' };
function quickAsk(p) {
  const size = _qv.size ? ` (talla ${_qv.size})` : '';
  return p.price == null
    ? T(`Hola Crank! Quiero precio y disponibilidad de: ${p.name}${size}.`, `Hi Crank! I would like the price and availability of: ${p.en || p.name}${_qv.size ? ` (size ${_qv.size})` : ''}.`)
    : T(`Hola Crank! Quiero más información sobre: ${p.name}${size} (${money(p.price)}).`, `Hi Crank! I would like more information about: ${p.en || p.name} (${money(p.price)}).`);
}
function openQuick(id) {
  const p = findProduct(id); if (!p) return;
  _qv = { id, size: '' };
  const name = T(p.name, p.en);
  const attrs = LANG === 'en' && p.attrsEn ? p.attrsEn : p.attrs || [];
  const imgs = p.imgs && p.imgs.length ? p.imgs : [p.img];
  const pre = p.tag === 'Preventa';
  const d = $('#quickDlg');
  d.innerHTML = `
  <div class="qv">
    <div class="qv__media"><div class="qv__main">${pic(imgs[0], name, '(max-width: 720px) 100vw, 480px')}</div>
      ${imgs.length > 1 ? `<div class="qv__thumbs">${imgs.map((im, n) => `<button type="button" data-qv-img="${im}" aria-pressed="${n === 0}" aria-label="${T('Foto ', 'Photo ') + (n + 1)}"><img src="img/sm/${im}.jpg" alt="" loading="lazy"></button>`).join('')}</div>` : ''}</div>
    <div class="qv__body">
      <button class="xbtn qv__close" type="button" data-close-dlg aria-label="${T('Cerrar', 'Close')}">${I.x}</button>
      <div><p class="qv__brand label">${esc(p.brand)}</p><h2 class="dlg__title">${esc(name)}</h2></div>
      <p class="qv__price">${p.price == null ? T('Precio a consultar', 'Price on request') : priceBlock(p)}</p>
      ${p.seller ? `<p class="qv__seller">${T('Publicado por', 'Listed by')} <strong>${esc(p.seller)}</strong> · ${T('revisado por Crank', 'checked by Crank')}</p>` : ''}
      ${p.sizes ? `<div class="qv__sizes"><p class="label">${T('Elige tu talla', 'Choose your size')}</p><div class="seg" role="group" aria-label="${T('Talla', 'Size')}">${p.sizes.map((z) => `<button type="button" data-qv-size="${esc(z)}" aria-pressed="false">${esc(z)}</button>`).join('')}</div></div>` : ''}
      <dl class="qv__spec">
        ${p.condition ? `<div><dt>${T('Estado', 'Condition')}</dt><dd>${esc(p.condition)}</dd></div>` : ''}
        ${p.size ? `<div><dt>${T('Talla', 'Size')}</dt><dd>${esc(p.size)}</dd></div>` : ''}
        ${p.notes ? `<div><dt>${T('Del vendedor', 'From the seller')}</dt><dd>${esc(p.notes)}</dd></div>` : ''}
        ${attrs.length ? `<div><dt>${T('Características', 'Features')}</dt><dd>${attrs.map(esc).join(', ')}</dd></div>` : ''}
        ${p.ideal ? `<div><dt>${T('Ideal para', 'Ideal for')}</dt><dd>${esc(T(p.ideal, p.idealEn))}</dd></div>` : ''}
        <div><dt>${T('Disponibilidad', 'Availability')}</dt><dd>${p.sold ? T('Este producto ya se vendió.', 'This item has sold.') : condOf(p) === 'usado' ? T('Pieza única de segunda mano. Puedes verla en la tienda antes de comprar.', 'One-off pre-owned piece. You can see it in store before buying.') : pre
          ? T('Preventa de la nueva temporada: reserva tu talla por WhatsApp y te avisamos cuando llegue.', 'New season pre-order: reserve your size on WhatsApp and we let you know when it arrives.')
          : T('Te confirmamos disponibilidad, tallas y colores por WhatsApp.', 'We confirm availability, sizes and colours on WhatsApp.')}</dd></div>
        <div><dt>${T('Entrega', 'Delivery')}</dt><dd>${T('Retiro en tienda en Cuenca. Si necesitas envío, lo coordinamos por WhatsApp.', 'Pick up in store in Cuenca. If you need it shipped, we arrange it on WhatsApp.')}</dd></div>
      </dl>
      ${p.sold ? '' : `<div class="btn-row">
        <button class="btn btn--lima" type="button" data-add="${p.id}">${pre ? T('Reservar en el carrito', 'Reserve in the cart') : T('Añadir al carrito', 'Add to cart')}</button>
        <a class="btn btn--line" id="qvAsk" href="${wa(quickAsk(p))}" target="_blank" rel="noopener">${T('Preguntar por WhatsApp', 'Ask on WhatsApp')}</a>
      </div>`}
      ${condOf(p) === 'usado' && !p.sold ? `<form class="qv__offer" data-offer-form="${p.id}"><label class="label" for="offer-${p.id}">${T('Hacer una oferta', 'Make an offer')}</label><div><input id="offer-${p.id}" name="oferta" type="number" min="1" step="1" inputmode="numeric" placeholder="${T('Tu oferta en USD', 'Your offer in USD')}"><button class="btn btn--line btn--sm" type="submit">${T('Enviar oferta', 'Send offer')}</button></div></form>` : ''}
    </div>
  </div>`;
  openDlg('quickDlg');
}
function quickPick(t) {
  const p = findProduct(_qv.id); if (!p) return;
  const d = t.dataset;
  if (d.qvImg) {
    $$('#quickDlg [data-qv-img]').forEach((b) => b.setAttribute('aria-pressed', b === t));
    const m = $('#quickDlg .qv__main'); if (m) m.innerHTML = pic(d.qvImg, T(p.name, p.en), '(max-width: 720px) 100vw, 480px');
  }
  if (d.qvSize) {
    _qv.size = d.qvSize;
    $$('#quickDlg [data-qv-size]').forEach((b) => b.setAttribute('aria-pressed', b === t));
    const a = $('#qvAsk'); if (a) a.href = wa(quickAsk(p));
  }
}

function addToCart(id) {
  const p = findProduct(id); if (!p) return false;
  if (p.sizes) {
    if (_qv.id !== id || !$('#quickDlg[open]')) { openQuick(id); return false; }
    if (!_qv.size) { showToast(T('Elige tu talla primero', 'Choose your size first')); return false; }
  }
  const k = cartKey(id, p.sizes ? _qv.size : '');
  CART[k] = (CART[k] || 0) + 1; saveCart(); updateCart(); showToast(T('Añadido al carrito', 'Added to cart')); return true;
}
function changeQty(id, delta) { CART[id] = (CART[id] || 0) + delta; if (CART[id] <= 0) delete CART[id]; saveCart(); updateCart(); }

function updateCart() {
  const lines = cartLines();
  const count = lines.reduce((s, l) => s + l.q, 0);
  const priced = cartPriced(lines);
  const total = lines.reduce((s, l) => s + (l.p.price || 0) * l.q, 0);
  $$('[data-cart-count]').forEach((c) => { c.textContent = count; });
  const nb = $('.nav__cart'); if (nb) nb.hidden = count === 0;
  const nav = $('#siteNav'); if (nav) nav.classList.toggle('has-cart', count > 0);
  const t = $('#cartTotal'); if (t) t.textContent = priced ? money(total) : T('Por cotizar', 'To be quoted');
  const f = $('#cartFooter'); if (f) f.hidden = count === 0;
  const wb = $('[data-checkout="whatsapp"]'); if (wb) wb.textContent = priced ? T('Pedir por WhatsApp', 'Order on WhatsApp') : T('Pedir cotización por WhatsApp', 'Ask for a quote on WhatsApp');
  const bb = $('[data-checkout="bank"]'); if (bb) bb.hidden = !priced;
  const el = $('#cartItems'); if (!el) return;
  if (!lines.length) {
    el.innerHTML = `<div class="drawer__empty"><p>${T('Tu carrito está vacío. Empieza por el catálogo o deja que te asesoremos.', 'Your cart is empty. Start with the catalogue or let us advise you.')}</p><a class="btn btn--ink" href="marketplace.html#catalogo">${T('Ver el catálogo', 'See the catalogue')}</a></div>`;
    return;
  }
  el.innerHTML = lines.map((l) => { const { p, q, k } = l; return `
    <div class="citem">
      <img src="img/sm/${p.img}.jpg" alt="" loading="lazy">
      <div><div class="citem__name">${esc(lineName(l, LANG))}</div><div class="citem__price">${p.price == null ? T('Precio a consultar', 'Price on request') : money(p.price * q)}</div></div>
      <div class="qty"><button type="button" data-qty="-1" data-id="${esc(k)}" aria-label="${T('Quitar uno', 'Remove one')}">−</button><span>${q}</span><button type="button" data-qty="1" data-id="${esc(k)}" aria-label="${T('Agregar uno', 'Add one')}">+</button></div>
    </div>`; }).join('');
}

let _cartFocus = null;
function openCart() {
  _cartFocus = document.activeElement; updateCart();
  $('#scrim').classList.add('is-open');
  const d = $('#cartDrawer'); d.classList.add('is-open'); d.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  const x = $('[data-close-cart]'); if (x) x.focus();
}
function closeCart() {
  const d = $('#cartDrawer'); if (!d || !d.classList.contains('is-open')) return;
  $('#scrim').classList.remove('is-open'); d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  if (_cartFocus && _cartFocus.focus) _cartFocus.focus();
}
function orderText() {
  const lines = cartLines(); if (!lines.length) return null;
  const priced = cartPriced(lines);
  const list = lines.map((l) => `• ${l.q}x ${lineName(l, 'es')}${l.p.price == null ? '' : ' - ' + money(l.p.price * l.q)}`).join('\n');
  return priced ? `${list}\n\nTotal: ${money(lines.reduce((s, l) => s + l.p.price * l.q, 0))}` : list;
}
function checkoutWhatsApp() {
  const o = orderText(); if (!o) return;
  openWA(cartPriced(cartLines())
    ? `Hola Crank! Quiero pedir:\n\n${o}`
    : `Hola Crank! Quiero cotizar:\n\n${o}\n\n¿Me confirman precio, tallas y disponibilidad?`);
}
function renderBank() {
  const d = $('#bankDlg'); if (!d) return;
  const b = CRANK.bank;
  const row = (k, v) => `<div><dt>${k}</dt><dd>${esc(v)}</dd><button class="copy" type="button" data-copy="${esc(v)}">${T('Copiar', 'Copy')}</button></div>`;
  d.innerHTML = `
    <div class="dlg__in">
      <div class="dlg__head"><h2 class="dlg__title" id="bankTitle">${T('Transferencia bancaria', 'Bank transfer')}</h2><button class="xbtn" type="button" data-close-dlg aria-label="${T('Cerrar', 'Close')}">${I.x}</button></div>
      ${b
        ? `<p class="dlg__sub">${T('Haz la transferencia y envíanos el comprobante por WhatsApp para confirmar tu pedido.', 'Make the transfer and send us the receipt on WhatsApp to confirm your order.')}</p>
           <dl class="bank">${row(T('Banco', 'Bank'), b.banco)}${row(T('Tipo', 'Type'), b.tipo)}${row(T('Número', 'Number'), b.numero)}${row('RUC / CI', b.ruc)}${row(T('Beneficiario', 'Beneficiary'), b.beneficiario)}${row('Email', CRANK.email)}</dl>`
        : `<p class="dlg__sub">${T('Te enviamos los datos de la cuenta por WhatsApp junto con el resumen de tu pedido. Después nos mandas el comprobante por el mismo chat.', 'We send you the account details on WhatsApp with your order summary. Then you send us the receipt in the same chat.')}</p>`}
      <div class="adv__nav"><button class="btn btn--line" type="button" data-close-dlg>${T('Cerrar', 'Close')}</button><button class="btn btn--lima" type="button" data-bank-send>${b ? T('Enviar comprobante', 'Send the receipt') : T('Pedir datos por WhatsApp', 'Ask for the details on WhatsApp')}</button></div>
    </div>`;
}
function sendBankReceipt() {
  const o = orderText(); if (!o) return;
  openWA(CRANK.bank
    ? `Hola Crank! Voy a hacer transferencia para mi pedido:\n\n${o}\n\nEnviaré el comprobante por aquí.`
    : `Hola Crank! Quiero pagar por transferencia este pedido:\n\n${o}\n\n¿Me envían los datos de la cuenta?`);
  closeDlg($('#bankDlg'));
}
/* Clics del marketplace. Devuelve true si el clic era suyo. */
function marketHandle(t) {
  const d = t.dataset;
  if ('openCart' in d) { openCart(); return true; }
  if ('closeCart' in d) { closeCart(); return true; }
  if (d.add) { if (addToCart(d.add)) closeDlg($('#quickDlg')); return true; }
  if (d.qvImg || d.qvSize) { quickPick(t); return true; }
  if (d.qty) { changeQty(d.id, +d.qty); return true; }
  if (d.quick) { openQuick(d.quick); return true; }
  if (d.mkCond) { renderMarket({ cond: d.mkCond }); return true; }
  if (t.hasAttribute('data-sell')) { closeDlg($('#quickDlg')); openDlg('sellDlg'); return true; }
  if (d.mkFilter) { renderMarket({ cat: d.mkFilter }); return true; }
  if (d.mkSub) { renderMarket({ sub: d.mkSub === '*' ? '' : d.mkSub }); return true; }
  if (d.mkG) { renderMarket({ g: d.mkG === '*' ? '' : d.mkG }); return true; }
  if (d.checkout) {
    if (!cartLines().length) return true;
    closeCart();
    if (d.checkout === 'bank') { renderBank(); openDlg('bankDlg'); } else checkoutWhatsApp();
    return true;
  }
  if ('bankSend' in d) { sendBankReceipt(); return true; }
  if (d.copy) { const v = d.copy, done = () => showToast(T('Copiado: ', 'Copied: ') + v); try { navigator.clipboard.writeText(v).then(done, done); } catch (err) { done(); } return true; }
  return false;
}

/* ====================== 9. ASESOR GUIADO ================================ */
const ADVISOR_FLOWS = {
  compra: {
    title: 'Encuentra tu bici',
    steps: [
      { key: 'estilo', q: '¿Qué terreno o estilo te interesa?', type: 'options', options: ['Ruta', 'MTB', 'Gravel', 'Urbano / Commuter', 'Bikepacking', 'Niños'] },
      { key: 'nivel', q: '¿Cuál es tu nivel?', type: 'options', options: ['Principiante', 'Intermedio', 'Avanzado / Competición'] },
      { key: 'presupuesto', q: '¿Presupuesto aproximado?', type: 'options', options: ['Hasta $1.500', '$1.500 a $3.500', '$3.500 a $6.000', '$6.000 o más'] },
      { key: 'uso', q: '¿Para qué la vas a usar?', type: 'options', options: ['Fitness / salir a rodar', 'Competir', 'Aventura y viajes', 'Transporte diario'] },
      { key: 'contacto', q: '¿Cómo te contactamos?', type: 'fields', fields: [
        { name: 'nombre', label: 'Nombre', type: 'text', required: true, ph: 'Tu nombre', ac: 'name' },
        { name: 'telefono', label: 'Teléfono / WhatsApp', type: 'tel', required: true, ph: '+593 99 999 9999', ac: 'tel' }] }
    ],
    build: (a) => 'Hola Crank! Busqué mi bici con el asesor 🚲\n\n'
      + `Estilo/terreno: ${a.estilo || '-'}\nNivel: ${a.nivel || '-'}\nPresupuesto: ${a.presupuesto || '-'}\nUso: ${a.uso || '-'}\n`
      + (a.intencion ? `Motivo: ${a.intencion}\n` : '')
      + `\nNombre: ${a.nombre || ''}\nTeléfono: ${a.telefono || ''}`
  },
  taller: {
    title: 'Agenda tu taller',
    steps: [
      { key: 'servicio', q: '¿Qué servicio necesitas?', type: 'options', options: SERVICES.map((s) => s.name).concat('No estoy seguro') },
      { key: 'bici', q: '¿Marca y modelo de tu bici?', type: 'fields', fields: [
        { name: 'marca', label: 'Marca', type: 'text', required: false, ph: 'Ej: Specialized, Trek, Pinarello' },
        { name: 'modelo', label: 'Modelo / año', type: 'text', required: false, ph: 'Ej: Tarmac SL7, 2024' }] },
      { key: 'sintoma', q: '¿Qué notas o qué necesita?', type: 'options', options: ['Cambios desajustados', 'Frenos', 'Ruido raro', 'Suspensión', 'Revisión general', 'Otro'] },
      { key: 'fecha', q: '¿Fecha preferida?', type: 'fields', fields: [{ name: 'fecha', label: 'Fecha', type: 'date', required: true }] },
      { key: 'contacto', q: '¿Cómo te contactamos?', type: 'fields', fields: [
        { name: 'nombre', label: 'Nombre', type: 'text', required: true, ph: 'Tu nombre', ac: 'name' },
        { name: 'telefono', label: 'Teléfono / WhatsApp', type: 'tel', required: true, ph: '+593 99 999 9999', ac: 'tel' }] }
    ],
    num: () => CRANK.whatsappTaller,
    build: (a) => 'Hola Crank, quiero agendar un servicio para mi bici.\n'
      + `Nombre: ${a.nombre || ''}\n`
      + `Bici: ${[a.marca, a.modelo].filter(Boolean).join(' ') || '-'}\n`
      + `Servicio: ${a.servicio || '-'}${a.sintoma ? ' (' + a.sintoma + ')' : ''}\n`
      + `Día y hora preferidos: ${a.fecha || '-'}\n`
      + `Teléfono: ${a.telefono || ''}`
  }
};
let _adv = { flow: 'compra', step: 0, answers: {} };
let _pendingPrefill = {};
function matchOption(flow, key, raw) {
  const step = ADVISOR_FLOWS[flow].steps.find((s) => s.key === key);
  if (!step || !raw) return raw;
  const r = normalize(raw);
  return step.options.find((o) => normalize(o) === r) || step.options.find((o) => normalize(o).includes(r) || r.includes(normalize(o.split(' ')[0]))) || raw;
}
function openAdvisor(mode, prefill) {
  _adv = { flow: mode in ADVISOR_FLOWS ? mode : 'compra', step: 0, answers: Object.assign({}, prefill || {}) };
  renderAdvisor(); openDlg('advisorDlg');
}
function stepSatisfied() {
  const step = ADVISOR_FLOWS[_adv.flow].steps[_adv.step];
  if (step.type === 'options') return !!_adv.answers[step.key];
  return step.fields.every((f) => !f.required || (_adv.answers[f.name] && _adv.answers[f.name].trim()));
}
function renderAdvisor() {
  const flow = ADVISOR_FLOWS[_adv.flow], steps = flow.steps, i = _adv.step, step = steps[i], last = i === steps.length - 1;
  let body;
  if (step.type === 'options') {
    body = `<div class="adv__opts" role="group" aria-label="${esc(step.q)}">` + step.options.map((o) =>
      `<button type="button" data-adv-pick="${esc(o)}" aria-pressed="${_adv.answers[step.key] === o}">${esc(o)}</button>`).join('') + '</div>';
  } else {
    const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    body = '<div class="adv__fields">' + step.fields.map((f) => `
      <div class="field"><label for="adv-${f.name}">${f.label}${f.required ? '' : ' <i>(opcional)</i>'}</label>
      <input id="adv-${f.name}" type="${f.type}" name="${f.name}" ${f.required ? 'required' : ''} ${f.ac ? `autocomplete="${f.ac}"` : ''} ${f.type === 'date' ? `min="${today}"` : ''} placeholder="${esc(f.ph || '')}" value="${esc(_adv.answers[f.name] || '')}" data-adv-field></div>`).join('') + '</div>';
  }
  $('#advisorDlg').innerHTML = `
    <div class="dlg__in">
      <div class="dlg__head">
        <div><p class="label muted">Asesor Crank, paso ${i + 1} de ${steps.length}</p><h2 class="dlg__title">${flow.title}</h2></div>
        <button class="xbtn" type="button" data-close-dlg aria-label="Cerrar asesor">${I.x}</button>
      </div>
      <div class="progress"><i style="width:${Math.round(((i + 1) / steps.length) * 100)}%"></i></div>
      <p class="adv__q">${step.q}</p>
      ${body}
      <div class="adv__nav">
        ${i > 0 ? `<button class="btn btn--line" type="button" data-adv-back>${I.left} Atrás</button>` : '<span></span>'}
        <button class="btn btn--lima" type="button" data-adv-next ${stepSatisfied() ? '' : 'disabled'}>${last ? 'Enviar por WhatsApp' : 'Siguiente'} ${last ? '' : I.arrow}</button>
      </div>
    </div>`;
}
function advisorNext() {
  if (!stepSatisfied()) return;
  const steps = ADVISOR_FLOWS[_adv.flow].steps;
  if (_adv.step < steps.length - 1) { _adv.step++; renderAdvisor(); const f = $('#advisorDlg [data-adv-field]'); if (f) f.focus(); }
  else { const f = ADVISOR_FLOWS[_adv.flow], msg = f.build(_adv.answers); closeDlg($('#advisorDlg')); openWA(msg, f.num ? f.num() : null); }
}


/* ====================== 11. PORTADA: HERO, PILARES, CARRIL ============== */
function initHero() {
  const stage = $('#heroSlides'); if (!stage || !HERO_SLIDES.length) return;
  const capT = $('#heroCapTitle'), capP = $('#heroCapPlace'), cap = $('#heroCap'), dotsW = $('#heroDots'), count = $('#heroCount');
  const small = window.matchMedia('(max-width: 860px)').matches;
  const srcOf = (s) => (small && s.imgM) ? s.imgM : s.img;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  stage.innerHTML = HERO_SLIDES.map((s, n) => `<div class="hero__slide${n === 0 ? ' is-on' : ''}" ${n === 0 ? `style="background-image:url('${srcOf(s)}')"` : `data-bg="${srcOf(s)}"`}></div>`).join('');
  if (dotsW) { dotsW.style.setProperty('--hero-delay', HERO_DELAY + 'ms'); dotsW.innerHTML = HERO_SLIDES.map((s) => `<button type="button" aria-label="Ver ${esc(s.title)}"></button>`).join(''); }
  const slides = Array.from(stage.children), dots = dotsW ? Array.from(dotsW.children) : [];
  const load = (el) => { if (el && el.dataset.bg) { el.style.backgroundImage = `url('${el.dataset.bg}')`; delete el.dataset.bg; } };
  let i = 0, timer = null;
  const pad = (n) => String(n).padStart(2, '0');
  function paint(n, first) {
    slides[i].classList.remove('is-on');
    i = (n + slides.length) % slides.length;
    load(slides[i]); load(slides[(i + 1) % slides.length]);
    slides[i].classList.add('is-on');
    dots.forEach((d, k) => { d.classList.remove('is-on', 'is-done'); if (k < i) d.classList.add('is-done'); });
    if (dots[i]) { void dots[i].offsetWidth; dots[i].classList.add(reduce || slides.length < 2 ? 'is-done' : 'is-on'); }
    if (capT) capT.textContent = HERO_SLIDES[i].title;
    const capPT = document.getElementById('heroCapPlaceText'); if (capPT) capPT.textContent = HERO_SLIDES[i].place;
    if (count) count.textContent = `${pad(i + 1)} / ${pad(slides.length)}`;
    if (cap && !first) { cap.classList.remove('is-in'); void cap.offsetWidth; cap.classList.add('is-in'); }
  }
  const restart = () => { clearInterval(timer); if (!reduce && slides.length > 1) timer = setInterval(() => paint(i + 1), HERO_DELAY); };
  dots.forEach((b, n) => b.addEventListener('click', () => { paint(n); restart(); }));
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearInterval(timer); else restart(); });
  paint(0, true); restart();
}
function initPillars() {
  const media = $('.pillars__media'); if (!media) return;
  const imgs = $$('img', media);
  media.classList.add('is-js'); if (imgs[0]) imgs[0].classList.add('is-on');
  $$('.pillars__list a').forEach((a, n) => {
    const on = () => imgs.forEach((im, k) => im.classList.toggle('is-on', k === n));
    a.addEventListener('mouseenter', on); a.addEventListener('focus', on);
  });
}
function initRail() {
  $$('[data-rail]').forEach((rail) => {
    const prev = $(`[data-rail-prev="${rail.id}"]`), next = $(`[data-rail-next="${rail.id}"]`);
    const step = () => { const c = rail.firstElementChild; return c ? c.getBoundingClientRect().width + 16 : 320; };
    const sync = () => { if (prev) prev.disabled = rail.scrollLeft < 8; if (next) next.disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8; };
    if (prev) prev.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
    if (next) next.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));
    rail.addEventListener('scroll', sync, { passive: true }); window.addEventListener('resize', sync); sync();
  });
}


/* ====================== 12. INTERACCIÓN GLOBAL (delegada) =============== */
function initDelegation() {
  document.addEventListener('click', (e) => {
    const t = e.target.closest('button, a, [data-advisor]');
    if (!t) { if (e.target.tagName === 'DIALOG') closeDlg(e.target); if (e.target.id === 'scrim') closeCart(); return; }
    const d = t.dataset;
    if (marketHandle(t)) return;
    if (d.lang) return setLang(d.lang);
    if ('openMenu' in d) return toggleMenu(true);
    if ('closeMenu' in d) return toggleMenu(false);
    if ('closeDlg' in d) return closeDlg(t.closest('dialog'));
    if (d.advisor) {
      e.preventDefault();
      const pre = {};
      if (d.estilo) pre.estilo = matchOption('compra', 'estilo', d.estilo);
      if (d.servicio) pre.servicio = matchOption('taller', 'servicio', d.servicio);
      if (d.intencion) pre.intencion = d.intencion;
      toggleMenu(false);
      return openAdvisor(d.advisor, pre);
    }
    if (d.advPick) {
      const step = ADVISOR_FLOWS[_adv.flow].steps[_adv.step];
      _adv.answers[step.key] = d.advPick;
      $$('[data-adv-pick]').forEach((b) => b.setAttribute('aria-pressed', b === t));
      const n = $('[data-adv-next]'); if (n) n.disabled = !stepSatisfied();
      return;
    }
    if ('advBack' in d) { if (_adv.step > 0) { _adv.step--; renderAdvisor(); } return; }
    if ('advNext' in d) return advisorNext();
    if (d.routeOpen) return openRoute(d.routeOpen);
    if (d.tripSeed) { store.set('crank_trip_seed', d.tripSeed, true); return; }
    if (typeof tripHandle === 'function' && Object.keys(d).some((k) => k.indexOf('trip') === 0) && tripHandle(t)) return;
    if (d.photos) return openPhotos(d.photos);
    if (d.signup) return openSignup(d.signup);
    if (d.signupCancel) { delete SIGNUPS[d.signupCancel]; store.set('crank_signups', JSON.stringify(SIGNUPS)); renderRodadas(); showToast(T('Quitado. Si ya escribiste a Crank, avísales también por WhatsApp.', 'Removed. If you already wrote to Crank, let them know on WhatsApp too.')); return; }
    if (d.calNav) { calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + +d.calNav, 1); return renderMonth(); }
    if (d.calGoto) { calMonth = monthDate(d.calGoto); return renderMonth(); }
    if (d.calEv) return flashEvent(d.calEv);
    if (d.calDay) { calSel = d.calDay; renderMonth(); const ev = RODADAS.find((r) => r.date === d.calDay); if (ev) flashEvent(ev.id); return; }
    if (d.calType) { calType = d.calType; return renderRodadas(); }
    if (d.vote) {
      const k = VOTES.picks.indexOf(d.vote);
      if (k >= 0) VOTES.picks.splice(k, 1); else if (VOTES.picks.length < MAX_VOTES) VOTES.picks.push(d.vote);
      VOTES.idea = ($('#voteIdea') || {}).value || ''; store.set('crank_votes', JSON.stringify(VOTES)); return renderVotes();
    }
    if ('voteSend' in d) return sendVotes();
    if (d.stage != null && d.stage !== '') { _stage = +d.stage; return renderTracker(); }
    if (d.gallery) {
      $$('[data-gallery]').forEach((b) => b.setAttribute('aria-pressed', b === t));
      $$('.gallery figure').forEach((fig) => { fig.hidden = d.gallery !== 'todo' && fig.dataset.cat !== d.gallery; });
    }
  });
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.matches('[data-adv-field]')) { _adv.answers[t.name] = t.value; const n = $('[data-adv-next]'); if (n) n.disabled = !stepSatisfied(); }
    if (t.id === 'voteIdea') { const b = $('[data-vote-send]'); if (b) b.disabled = !(VOTES.picks.length || t.value.trim()); }
  });
  document.addEventListener('change', (e) => { if (e.target.id === 'tripStart') { TRIP.start = e.target.value; tripSave(); renderTrip(); } });
  document.addEventListener('submit', (e) => {
    if (e.target.matches('[data-signup-form]')) { e.preventDefault(); submitSignup(e.target); }
    if (e.target.matches('[data-photos-form]')) { e.preventDefault(); submitPhotos(e.target); }
    if (e.target.matches('[data-sell-form]')) { e.preventDefault(); submitSell(e.target); }
    if (e.target.matches('[data-offer-form]')) { e.preventDefault(); submitOffer(e.target); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeCart(); toggleMenu(false); }
    if (e.key === 'Enter' && e.target.matches('[data-adv-field]')) { e.preventDefault(); advisorNext(); }
  });
}

/* ====================== 13. INICIO ====================================== */
let _navSync = null;
function renderAll() {
  renderChrome(); applyLang(); renderGlobalsText();
  renderServices(); { const q = new URLSearchParams(location.search); renderMarket({ cond: ['nuevo', 'anterior', 'usado'].includes(q.get('tipo')) ? q.get('tipo') : 'todo', ...(q.get('cat') ? { cat: q.get('cat'), sub: q.get('sub') || '' } : {}) }); if (q.get('vender') != null && document.getElementById('sellDlg')) openDlg('sellDlg'); } renderTracker(); renderRouteLists(); renderRodadas(); renderNextRide(); renderVotes(); renderTrip();
  renderStatus(); if (_navSync) _navSync();
  if ($('#advisorDlg') && $('#advisorDlg').open) renderAdvisor();
}
document.addEventListener('DOMContentLoaded', () => {
  injectGlobals();
  _navSync = initNavScroll();
  renderAll(); setInterval(renderStatus, 60000);
  initDelegation(); initForms(); initHero(); initPillars(); initRail();
  // Ruta elegida en otra página: entra directo al día activo del viaje
  const seed = store.get('crank_trip_seed', true);
  if (seed && $('#tripPanel')) { store.del('crank_trip_seed', true); tripAdd(seed); }
  const p = new URLSearchParams(window.location.search);
  if (p.get('asesor') === 'taller' || p.get('servicio')) openAdvisor('taller', p.get('servicio') ? { servicio: matchOption('taller', 'servicio', p.get('servicio')) } : {});
  else if (p.get('asesor') === 'compra') openAdvisor('compra', {});
  if (window.location.hash === '#agendar-taller') { const tl = $('[role="tablist"]'), tb = $('#tab-taller'); if (tl && tb && tl._select) tl._select(tb); }
});
