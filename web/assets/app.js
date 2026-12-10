/* ==================================================================
   Apartamentos Turísticos Somo · Lógica de la web
   ------------------------------------------------------------------
   - Todo el contenido editable está en los bloques NEGOCIO, APARTAMENTOS,
     ENTORNO, VENTAJAS y FAQ de este archivo.
   - Navegación de una sola página (SPA) con el "#" de la dirección:
       #inicio, #apartamentos, #entorno, #faq, #contacto  → página principal
       #burby-1, #burby-2, #burby-3, #villa-luisa        → ficha del apartamento
       #aviso-legal                                         → aviso legal
   - FOTOS: en cada apartamento, rellena "src" con la ruta de la foto
     (por ejemplo "img/burby-2-1.jpg"). Mientras "src" esté vacío se
     muestra un marcador con su etiqueta (FOTO_BURBY_2_1, etc.).
   ================================================================== */
(() => {
  'use strict';

  /* ---------------------------------------------------------------
     1. DATOS DEL NEGOCIO
     --------------------------------------------------------------- */
  const NEGOCIO = {
    nombre: 'Apartamentos Turísticos Somo',
    telefono: '606888231',
    whatsapp: '34606888231',              // con prefijo de país, sin "+"
    email: 'malexcy@yahoo.es',            // destino del formulario (vía FormSubmit)
    registroTurismo: '[Nº Registro Turismo Cantabria]',
    fotoHero: '',                         // p. ej. 'img/hero.jpg'
  };

  /* ---------------------------------------------------------------
     2. APARTAMENTOS
     Los textos entre [corchetes] son datos pendientes de confirmar.
     --------------------------------------------------------------- */
  const SERVICIOS_COMUNES = [
    { icono: 'wifi', texto: 'Wi-Fi gratuito de alta velocidad' },
    { icono: 'cama', texto: 'Ropa de cama y toallas incluidas' },
    { icono: 'cocina', texto: 'Cocina completa con menaje y utensilios' },
  ];

  const BURBY_EXTERIOR = [
    'Pequeña terraza de uso privado',
    'Amplias zonas comunes ajardinadas',
    'Columpios para los peques en la finca',
  ];

  const APARTAMENTOS = [
    {
      id: 'burby-1',
      edificio: 'burby',
      nombre: 'El Burby 1 · 3 Hab.',
      habitaciones: 3,
      colores: ['#C7DAE9', '#DFE7E1', '#E6DCCB'],
      etiquetas: [
        { t: '3 habitaciones', icono: 'cama' },
        { t: '2 baños', icono: 'bano' },
        { t: 'Jardín y columpios', icono: 'arbol', ok: true },
        { t: 'Parking gratuito', icono: 'parking', ok: true },
        { t: 'No mascotas', icono: 'sinmascota', no: true },
      ],
      resumen: 'El más amplio de El Burby: tres dormitorios y dos baños para familias grandes o grupos de amigos, con terraza privada y jardín con columpios.',
      descripcion: [
        'El apartamento más espacioso del complejo El Burby: tres habitaciones, dos baños, salón con vigas de madera y paredes de piedra, y un comedor independiente con mesa para toda la familia. Ideal para familias numerosas o grupos que quieren estar juntos sin renunciar a su espacio.',
        'Cocina completamente equipada, ropa de cama, toallas y Wi-Fi de alta velocidad. Terraza de uso privado, zonas comunes ajardinadas con columpios y parking gratuito dentro de la finca.',
      ],
      distribucion: ['Dormitorio 1: cama de matrimonio', 'Dormitorio 2: cama de matrimonio', 'Dormitorio 3: dos camas individuales', 'Salón, comedor independiente y cocina equipada', 'Dos baños'],
      exteriores: BURBY_EXTERIOR,
      parking: 'Parking gratuito al aire libre dentro de la propiedad',
      mascotas: false,
      fotos: [
        { src: 'img/burby-1-salon-1.webp', label: 'FOTO_BURBY_1_1', alt: 'Salón con vigas de madera y sofás' },
        { src: 'img/burby-1-terraza.webp', label: 'FOTO_BURBY_1_2', alt: 'Terraza privada con mesa y plantas' },
        { src: 'img/burby-1-salon-2.webp', label: 'FOTO_BURBY_1_3', alt: 'Salón con televisión y pared de piedra' },
        { src: 'img/burby-1-comedor.webp', label: 'FOTO_BURBY_1_4', alt: 'Comedor con mesa para seis' },
        { src: 'img/burby-1-cocina.webp', label: 'FOTO_BURBY_1_5', alt: 'Cocina equipada con horno, microondas y lavadora' },
        { src: 'img/burby-1-habitacion-1.webp', label: 'FOTO_BURBY_1_6', alt: 'Dormitorio con cama de matrimonio' },
        { src: 'img/burby-1-habitacion-2.webp', label: 'FOTO_BURBY_1_7', alt: 'Segundo dormitorio con cama de matrimonio' },
        { src: 'img/burby-1-habitacion-3.webp', label: 'FOTO_BURBY_1_8', alt: 'Tercer dormitorio con dos camas individuales' },
        { src: 'img/burby-1-bano-1.webp', label: 'FOTO_BURBY_1_9', alt: 'Baño con ducha' },
        { src: 'img/burby-1-bano-2.webp', label: 'FOTO_BURBY_1_10', alt: 'Segundo baño' },
        { src: '', label: 'FOTO_BURBY_JARDIN', alt: 'Jardín comunitario con columpios' },
      ],
    },
    {
      id: 'burby-2',
      edificio: 'burby',
      nombre: 'El Burby 2 · 2 Hab.',
      habitaciones: 2,
      colores: ['#CFE0EE', '#E4EBE4', '#EAE3D9'],
      etiquetas: [
        { t: '2 habitaciones', icono: 'cama' },
        { t: 'Jardín y columpios', icono: 'arbol', ok: true },
        { t: 'Parking gratuito', icono: 'parking', ok: true },
        { t: 'No mascotas', icono: 'sinmascota', no: true },
      ],
      resumen: 'Dos dormitorios, terraza privada y jardín con columpios a la puerta. Pensado para familias que quieren playa por la mañana y tranquilidad por la tarde.',
      descripcion: [
        'Apartamento de dos habitaciones en el complejo El Burby, en Somo. Tiene todo lo necesario para una escapada o unas vacaciones completas: cocina totalmente equipada, ropa de cama, toallas y Wi-Fi de alta velocidad.',
        'Su terraza privada es perfecta para desayunar al aire libre, y los niños tienen los jardines comunes y los columpios a unos pasos. Aparcas gratis dentro de la propia finca y te olvidas del coche: la playa y el barco a Santander están muy cerca.',
      ],
      distribucion: ['Dormitorio 1: cama de matrimonio', 'Dormitorio 2: dos camas individuales', 'Salón-comedor y cocina equipada', 'Baño con ducha'],
      exteriores: BURBY_EXTERIOR,
      parking: 'Parking gratuito al aire libre dentro de la propiedad',
      mascotas: false,
      fotos: [
        { src: 'img/burby-2-salon-1.webp', label: 'FOTO_BURBY_2_1', alt: 'Salón luminoso con sofá y televisión' },
        { src: 'img/burby-2-terraza.webp', label: 'FOTO_BURBY_2_2', alt: 'Terraza privada con mesa y sillas' },
        { src: 'img/burby-2-salon-2.webp', label: 'FOTO_BURBY_2_3', alt: 'Salón con acceso a la cocina' },
        { src: 'img/burby-2-cocina.webp', label: 'FOTO_BURBY_2_4', alt: 'Cocina equipada con horno, microondas y lavadora' },
        { src: 'img/burby-2-habitacion-1.webp', label: 'FOTO_BURBY_2_5', alt: 'Dormitorio con cama de matrimonio' },
        { src: 'img/burby-2-habitacion-2.webp', label: 'FOTO_BURBY_2_6', alt: 'Dormitorio de matrimonio con armario' },
        { src: 'img/burby-2-habitacion-3.webp', label: 'FOTO_BURBY_2_7', alt: 'Dormitorio con dos camas individuales' },
        { src: 'img/burby-2-bano.webp', label: 'FOTO_BURBY_2_8', alt: 'Baño con ducha' },
        { src: '', label: 'FOTO_BURBY_JARDIN', alt: 'Jardín comunitario con columpios' },
      ],
    },
    {
      id: 'burby-3',
      edificio: 'burby',
      nombre: 'El Burby 3 · 2 Hab.',
      habitaciones: 2,
      colores: ['#D6E4EC', '#E8E6DC', '#EAE3D9'],
      etiquetas: [
        { t: '2 habitaciones', icono: 'cama' },
        { t: 'Terraza privada', icono: 'sol' },
        { t: 'Jardín y columpios', icono: 'arbol', ok: true },
        { t: 'No mascotas', icono: 'sinmascota', no: true },
      ],
      resumen: 'Luminoso, práctico y con terraza propia. Una base cómoda para recorrer Somo, hacer surf o cruzar en barco a Santander.',
      descripcion: [
        'Segundo apartamento de dos habitaciones de El Burby. Cocina equipada con menaje y utensilios, ropa de cama, toallas y Wi-Fi rápido para que solo tengas que llegar y disfrutar.',
        'Cuenta con su propio espacio de terraza privado y acceso a las amplias zonas ajardinadas de la finca, con columpios. Parking gratuito al aire libre dentro de la propiedad.',
      ],
      distribucion: ['Dormitorio 1: dos camas individuales', 'Dormitorio 2: dos camas individuales', 'Salón-comedor y cocina equipada', 'Baño con ducha'],
      exteriores: BURBY_EXTERIOR,
      parking: 'Parking gratuito al aire libre dentro de la propiedad',
      mascotas: false,
      fotos: [
        { src: 'img/burby-3-salon-1.webp', label: 'FOTO_BURBY_3_1', alt: 'Salón con sofá rojo y comedor' },
        { src: 'img/burby-3-terraza.webp', label: 'FOTO_BURBY_3_2', alt: 'Terraza privada con mesa y sillas' },
        { src: 'img/burby-3-salon-2.webp', label: 'FOTO_BURBY_3_3', alt: 'Comedor y salón con acceso a la cocina' },
        { src: 'img/burby-3-cocina.webp', label: 'FOTO_BURBY_3_4', alt: 'Cocina equipada con horno, microondas y lavadora' },
        { src: 'img/burby-3-habitacion-1.webp', label: 'FOTO_BURBY_3_5', alt: 'Dormitorio con dos camas individuales' },
        { src: 'img/burby-3-habitacion-2.webp', label: 'FOTO_BURBY_3_6', alt: 'Segundo dormitorio con dos camas individuales' },
        { src: 'img/burby-3-habitacion-3.webp', label: 'FOTO_BURBY_3_7', alt: 'Segundo dormitorio con armario' },
        { src: 'img/burby-3-bano.webp', label: 'FOTO_BURBY_3_8', alt: 'Baño con ducha' },
        { src: '', label: 'FOTO_BURBY_JARDIN', alt: 'Jardín comunitario con columpios' },
      ],
    },
    {
      id: 'villa-luisa',
      edificio: 'villa',
      nombre: 'Villa Luisa · 1 Hab.',
      habitaciones: 1,
      colores: ['#BFD9E6', '#DCE9E6', '#EFE6D6'],
      etiquetas: [
        { t: '1 habitación', icono: 'cama' },
        { t: 'Piscina', icono: 'piscina' },
        { t: '2 terrazas privadas', icono: 'sol' },
        { t: 'Admite mascotas', icono: 'mascota', ok: true },
      ],
      resumen: 'Para parejas (y su perro): dos terrazas privadas, piscina comunitaria y plaza de parking propia.',
      descripcion: [
        'Apartamento independiente de una habitación en Villa Luisa Apartments. Un refugio tranquilo para parejas, con cocina totalmente equipada, ropa de cama, toallas y Wi-Fi de alta velocidad.',
        'Dispone de dos terrazas privadas de uso exclusivo para tomar el sol o cenar al fresco, y acceso a la piscina comunitaria. Incluye plaza de parking privada. ¡Tu mascota también está invitada!',
      ],
      distribucion: ['Dormitorio: cama de matrimonio y televisión', 'Salón-comedor con salida a la terraza', 'Cocina equipada con lavavajillas', 'Baño completo'],
      exteriores: ['Dos terrazas privadas de uso exclusivo', 'Piscina comunitaria'],
      parking: 'Plaza de parking privado incluida',
      mascotas: true,
      fotos: [
        { src: 'img/villa-luisa-terraza-2.webp', label: 'FOTO_VILLA_LUISA_1', alt: 'Terraza privada con jardín, sillones y mesa' },
        { src: 'img/villa-luisa-salon-1.webp', label: 'FOTO_VILLA_LUISA_2', alt: 'Salón-comedor con salida a la terraza' },
        { src: 'img/villa-luisa-salon-2.webp', label: 'FOTO_VILLA_LUISA_3', alt: 'Salón con sofás y televisión' },
        { src: 'img/villa-luisa-cocina-1.webp', label: 'FOTO_VILLA_LUISA_4', alt: 'Cocina con horno, lavavajillas y frigorífico' },
        { src: 'img/villa-luisa-cocina-2.webp', label: 'FOTO_VILLA_LUISA_5', alt: 'Cocina con microondas y cafetera' },
        { src: 'img/villa-luisa-habitacion.webp', label: 'FOTO_VILLA_LUISA_6', alt: 'Dormitorio con cama de matrimonio y televisión' },
        { src: 'img/villa-luisa-bano.webp', label: 'FOTO_VILLA_LUISA_7', alt: 'Baño completo' },
        { src: 'img/villa-luisa-terraza-1.webp', label: 'FOTO_VILLA_LUISA_8', alt: 'Terraza junto a la entrada del apartamento' },
        { src: 'img/villa-luisa-terraza-peq.webp', label: 'FOTO_VILLA_LUISA_9', alt: 'Segunda terraza con tumbonas y mesa' },
        { src: '', label: 'FOTO_VILLA_LUISA_PISCINA', alt: 'Piscina comunitaria' },
      ],
    },
  ];

  /* ---------------------------------------------------------------
     3. ENTORNO, VENTAJAS Y PREGUNTAS FRECUENTES
     --------------------------------------------------------------- */
  const ENTORNO = [
    { icono: 'ola', titulo: 'Playa y surf', texto: 'Las playas de Somo, famosas por su surf y perfectas para largos paseos por la orilla.' },
    { icono: 'barco', titulo: 'Barco a Santander', texto: 'La pedreñera cruza la bahía cada 30 minutos: plántate en el centro de Santander sin coche.' },
    { icono: 'golf', titulo: '2 campos de golf', texto: 'Dos campos de golf a menos de 5 minutos en coche.' },
    { icono: 'avion', titulo: 'Aeropuerto cerca', texto: 'El Aeropuerto Seve Ballesteros-Santander está a pocos minutos.' },
    { icono: 'bus', titulo: 'Autobús', texto: 'Líneas regulares de autobús que conectan Somo con Santander y alrededores.' },
  ];

  const VENTAJAS = [
    { icono: 'etiqueta', titulo: 'Mejor precio garantizado', texto: 'Reservando aquí no pagas la comisión de las plataformas.' },
    { icono: 'mano', titulo: 'Trato directo', texto: 'Hablas siempre con nosotros, sin intermediarios ni centralitas.' },
    { icono: 'calendario', titulo: 'Flexibilidad', texto: 'Escapadas cortas o vacaciones completas: buscamos la mejor opción contigo.' },
    { icono: 'pin', titulo: 'Atención local', texto: 'Estamos en Somo y te recomendamos lo mejor de la zona.' },
  ];

  const FAQ = [
    { p: '¿Cómo reservo directamente?', r: 'Elige el apartamento y las fechas y envíanos la solicitud por WhatsApp o por el formulario. Te confirmamos disponibilidad y precio final, y te explicamos cómo cerrar la reserva.' },
    { p: '¿Se admiten mascotas?', r: 'Sí en Villa Luisa Apartments, que es pet-friendly. En los apartamentos de El Burby no se admiten mascotas.' },
    { p: '¿Hay aparcamiento?', r: 'Sí. En El Burby hay parking gratuito al aire libre dentro de la propiedad, y Villa Luisa incluye una plaza de parking privada.' },
    { p: '¿Qué incluye el alojamiento?', r: 'Todos los apartamentos incluyen ropa de cama, toallas, cocina completamente equipada con menaje y utensilios, y Wi-Fi gratuito de alta velocidad.' },
    { p: '¿Es buena opción para ir con niños?', r: 'Mucho. El Burby tiene amplias zonas ajardinadas con columpios, y las playas de Somo están muy cerca.' },
    { p: '¿Cómo llego a Santander sin coche?', r: 'Con el barco (la pedreñera) que cruza la bahía cada 30 minutos, o con las líneas regulares de autobús. El aeropuerto de Santander está a pocos minutos.' },
    { p: '¿A qué hora es la entrada y la salida?', r: 'La entrada es a partir de las 16:00 h y la salida antes de las 11:00 h. Si necesitas otro horario, pregúntanos y, siempre que sea posible, nos adaptamos.' },
  ];

  /* ---------------------------------------------------------------
     4. ICONOS (SVG en línea, trazo de 1.8)
     --------------------------------------------------------------- */
  const P = {
    wifi: '<path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><path d="M2 9a14.5 14.5 0 0 1 20 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/>',
    cama: '<path d="M3 18V7"/><path d="M3 14h18v4"/><path d="M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>',
    cocina: '<path d="M7 3v8a2 2 0 0 1-2 2v8"/><path d="M4 3v5a3 3 0 0 0 3 3"/><path d="M10 3v5a3 3 0 0 1-3 3"/><path d="M17 21V3c-2 1.5-3 4-3 7v3h3"/>',
    parking: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9.5 17V7h3.5a3 3 0 0 1 0 6H9.5"/>',
    mascota: '<circle cx="5" cy="10" r="2"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="6" r="2"/><circle cx="19" cy="10" r="2"/><path d="M12 12c-3 0-6 4.5-6 7 0 1.5 1.2 2 2.5 2 1.4 0 2.2-.8 3.5-.8s2.1.8 3.5.8c1.3 0 2.5-.5 2.5-2 0-2.5-3-7-6-7z"/>',
    sinmascota: '<circle cx="5" cy="10" r="2"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="6" r="2"/><circle cx="19" cy="10" r="2"/><path d="M12 12c-3 0-6 4.5-6 7 0 1.5 1.2 2 2.5 2 1.4 0 2.2-.8 3.5-.8s2.1.8 3.5.8c1.3 0 2.5-.5 2.5-2 0-2.5-3-7-6-7z"/><path d="M3 3l18 18"/>',
    arbol: '<path d="M12 22v-7"/><path d="M12 15c-4 0-7-2.5-7-6a7 7 0 0 1 14 0c0 3.5-3 6-7 6z"/><path d="M9 22h6"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    piscina: '<path d="M2 17c1.7 1.3 3.3 1.3 5 0s3.3-1.3 5 0 3.3 1.3 5 0 3.3-1.3 5 0"/><path d="M2 21c1.7 1.3 3.3 1.3 5 0s3.3-1.3 5 0 3.3 1.3 5 0 3.3-1.3 5 0"/><path d="M8 15V5a2 2 0 0 1 4 0"/><path d="M16 15V5a2 2 0 0 1 4 0"/><path d="M8 9h8M8 12.5h8"/>',
    ola: '<path d="M2 16c2 0 3-1.5 4.5-1.5S9 16 11 16s3-1.5 4.5-1.5S18 16 20 16"/><path d="M2 20c2 0 3-1.5 4.5-1.5S9 20 11 20s3-1.5 4.5-1.5S18 20 20 20"/><path d="M4 12c0-4.5 3.5-8 8-8 2.5 0 4.5 1 6 3-3 0-5 2-5 5"/>',
    barco: '<path d="M3 15h18l-2.5 5h-13z"/><path d="M6 15V10h12v5"/><path d="M12 10V5"/><path d="M9 7h6"/>',
    golf: '<path d="M10 20V3l8 4-8 4"/><ellipse cx="10" cy="20" rx="6" ry="1.6"/>',
    avion: '<path d="M10.5 13.5 4 12l-1.5-1.5L5 9.5l5 .5 4-4.5c1.2-1.2 3-1.5 3.8-.8.7.8.4 2.6-.8 3.8L12.5 12.5l.5 5-1 2.5-1.5-1.5z"/><path d="M3 21h18"/>',
    bus: '<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16"/><path d="M7 18v3M17 18v3"/><circle cx="8" cy="14.5" r=".8" fill="currentColor"/><circle cx="16" cy="14.5" r=".8" fill="currentColor"/>',
    etiqueta: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    mano: '<path d="M11 17l2 2a1.4 1.4 0 0 0 2-2"/><path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a5 5 0 0 1 6.1-.8l.5.3a3 3 0 0 0 2.1.4L21 6"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1.4 1.4 0 0 0 2-2"/><path d="M3 4h8"/>',
    bano: '<path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M6 12V5a2 2 0 0 1 3.5-1.3"/><path d="M7 19l-1 2M17 19l1 2"/>',
    reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    calendario: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    pin: '<path d="M12 22s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    telefono: '<path d="M5 3h3.5l1.8 4.5-2.3 1.5a11 11 0 0 0 6 6l1.5-2.3L20 14.5V18a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    correo: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    atras: '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
    izq: '<path d="m15 18-6-6 6-6"/>',
    der: '<path d="m9 18 6-6-6-6"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    cruz: '<path d="M6 6l12 12M18 6 6 18"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    usuarios: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',
  };
  // El icono de WhatsApp va relleno (no de trazo)
  const WHATSAPP = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="h-full w-full"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';

  const icono = (nombre, clase = 'h-5 w-5') => nombre === 'whatsapp'
    ? `<span class="inline-block ${clase}">${WHATSAPP}</span>`
    : `<svg class="${clase} shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[nombre] || ''}</svg>`;

  // Sustituye los <span data-icono="..."> del HTML por su SVG
  const pintarIconos = (raiz = document) => {
    raiz.querySelectorAll('[data-icono]').forEach((el) => {
      const n = el.dataset.icono;
      el.innerHTML = n === 'whatsapp' ? WHATSAPP : icono(n, 'h-full w-full');
      el.classList.add('inline-block', 'shrink-0');
      el.removeAttribute('data-icono');
    });
  };

  /* ---------------------------------------------------------------
     5. UTILIDADES
     --------------------------------------------------------------- */
  const $ = (sel, raiz = document) => raiz.querySelector(sel);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const urlWhatsApp = (texto = '') => `https://wa.me/${NEGOCIO.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
  const fechaHoy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const fechaES = (iso) => (iso ? iso.split('-').reverse().join('/') : '');
  const noches = (a, b) => {
    if (!a || !b) return 0;
    const [y1, m1, d1] = a.split('-').map(Number); const [y2, m2, d2] = b.split('-').map(Number);
    return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 864e5);
  };
  const emailValido = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

  // Foto real o marcador elegante con su etiqueta
  const foto = (f, clase, colores = []) => {
    if (f.src) return `<img src="${esc(f.src)}" alt="${esc(f.alt)}" loading="lazy" decoding="async" class="${clase} object-cover">`;
    const estilo = colores.length ? `style="--ph1:${colores[0]};--ph2:${colores[1]};--ph3:${colores[2]}"` : '';
    return `<div class="${clase} ph" ${estilo} role="img" aria-label="${esc(f.alt)} (foto pendiente)"><span class="ph-label">${esc(f.label)}</span></div>`;
  };

  // Abre WhatsApp (enlace normal; funciona en móvil y escritorio)
  const abrirWhatsApp = (texto) => {
    const url = urlWhatsApp(texto);
    const w = window.open(url, '_blank', 'noopener');
    if (!w) window.location.href = url;
  };

  // Envía un formulario al correo mediante FormSubmit (sin servidor propio)
  const enviarCorreo = async (datos) => {
    const r = await fetch(`https://formsubmit.co/ajax/${NEGOCIO.email}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _template: 'table', _captcha: 'false', ...datos }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || String(j.success) !== 'true') {
      const err = new Error(j.message || 'Error de envío');
      err.activacion = /activat/i.test(j.message || '');
      throw err;
    }
    return j;
  };

  const mostrarEstado = (cont, tipo, html) => {
    const estilos = {
      ok: 'bg-salvia/15 text-[#2F4A38]',
      error: 'bg-[#F6E3DC] text-[#7A3422]',
      info: 'bg-agua/10 text-mar',
    };
    cont.innerHTML = `<div class="aviso-form ${estilos[tipo]}">${html}</div>`;
  };

  /* ---------------------------------------------------------------
     6. PÁGINA PRINCIPAL: tarjetas, entorno, ventajas, FAQ
     --------------------------------------------------------------- */
  const tarjeta = (a) => `
    <article class="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-mar/5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-mar/10">
      <a href="#${a.id}" class="block overflow-hidden" tabindex="-1" aria-hidden="true">
        ${foto(a.fotos[0], 'aspect-[4/3] w-full transition duration-500 group-hover:scale-[1.03]', a.colores)}
      </a>
      <div class="flex flex-1 flex-col p-6">
        <h4 class="font-serif text-[22px] font-semibold text-mar">${esc(a.nombre)}</h4>
        <ul class="mt-3 flex flex-wrap gap-2">
          ${a.etiquetas.map((e) => `<li class="tag ${e.ok ? 'tag-ok' : ''} ${e.no ? 'tag-no' : ''}">${icono(e.icono, 'h-4 w-4')}${esc(e.t)}</li>`).join('')}
        </ul>
        <p class="mt-4 flex-1 text-[15px] leading-relaxed text-tinta/75">${esc(a.resumen)}</p>
        <a href="#${a.id}" class="btn-primario mt-6 w-full">Ver más fotos y detalles ${icono('der', 'h-5 w-5')}</a>
      </div>
    </article>`;

  const pintarInicio = () => {
    $('#lista-burby').innerHTML = APARTAMENTOS.filter((a) => a.edificio === 'burby').map(tarjeta).join('');
    $('#lista-villa').innerHTML = APARTAMENTOS.filter((a) => a.edificio === 'villa').map(tarjeta).join('');

    $('#lista-entorno').innerHTML = ENTORNO.map((e) => `
      <li class="rounded-2xl bg-white/[.06] p-6 ring-1 ring-white/10">
        <span class="flex h-12 w-12 items-center justify-center rounded-full bg-agua/30 text-white">${icono(e.icono, 'h-6 w-6')}</span>
        <h3 class="mt-5 font-serif text-xl font-semibold !text-white">${esc(e.titulo)}</h3>
        <p class="mt-2 text-[15px] leading-relaxed text-white/75">${esc(e.texto)}</p>
      </li>`).join('');

    $('#lista-ventajas').innerHTML = VENTAJAS.map((v) => `
      <li class="rounded-2xl bg-white p-6 shadow-sm">
        <span class="flex h-11 w-11 items-center justify-center rounded-full bg-salvia/15 text-salvia">${icono(v.icono, 'h-6 w-6')}</span>
        <h3 class="mt-4 font-serif text-xl font-semibold">${esc(v.titulo)}</h3>
        <p class="mt-1.5 text-[15px] text-tinta/75">${esc(v.texto)}</p>
      </li>`).join('');

    $('#lista-faq').innerHTML = FAQ.map((f) => `
      <details class="faq group">
        <summary class="flex cursor-pointer items-center justify-between gap-4 py-5 text-left font-semibold text-mar">
          <span class="text-[17px]">${esc(f.p)}</span>
          <span class="faq-icono flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-arena-2 transition">${icono('mas', 'h-4 w-4')}</span>
        </summary>
        <p class="pb-5 pr-10 text-[16px] leading-relaxed text-tinta/75">${esc(f.r)}</p>
      </details>`).join('');

    // Selector de la barra rápida y lista del footer
    $('#rapida-apartamento').insertAdjacentHTML('beforeend', APARTAMENTOS.map((a) => `<option value="${a.id}">${esc(a.nombre)}</option>`).join(''));
    $('#footer-apartamentos').innerHTML = APARTAMENTOS.map((a) => `<li><a class="hover:text-white" href="#${a.id}">${esc(a.nombre)}</a></li>`).join('');
  };

  /* ---------------------------------------------------------------
     7. FICHA DE APARTAMENTO
     --------------------------------------------------------------- */
  const servicioFila = (ic, texto, tipo = 'ok') => `
    <li class="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-mar/5">
      <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${tipo === 'no' ? 'bg-[#E9E4DE] text-[#6A5F55]' : 'bg-salvia/15 text-salvia'}">${icono(ic, 'h-5 w-5')}</span>
      <span class="pt-2 text-[15px] font-medium text-tinta">${texto}</span>
    </li>`;

  // Resalta en el texto los datos pendientes [entre corchetes]
  const conPendientes = (t) => esc(t).replace(/\[([^\]]+)\]/g, '<span class="rounded bg-arena-2 px-1.5 text-tinta/60">[$1]</span>');

  const pintarDetalle = (a) => {
    const otros = APARTAMENTOS.filter((x) => x.id !== a.id);
    const v = $('#vista-detalle');
    v.innerHTML = `
      <section class="banda !pt-8">
        <div class="contenedor">
          <a href="#apartamentos" class="btn-secundario">${icono('atras')} Volver a todos los apartamentos</a>

          <div class="mt-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p class="text-sm font-semibold text-agua">${a.edificio === 'burby' ? 'Complejo El Burby' : 'Villa Luisa Apartments'} · Somo</p>
              <h1 class="mt-1 text-4xl font-semibold md:text-5xl">${esc(a.nombre)}</h1>
            </div>
            <a href="#solicitud" class="btn-primario">Consultar disponibilidad</a>
          </div>
          <ul class="mt-5 flex flex-wrap gap-2">
            ${a.etiquetas.map((e) => `<li class="tag ${e.ok ? 'tag-ok' : ''} ${e.no ? 'tag-no' : ''}">${icono(e.icono, 'h-4 w-4')}${esc(e.t)}</li>`).join('')}
          </ul>

          <!-- Galería interactiva -->
          <div class="galeria mt-8" aria-roledescription="galería" aria-label="Fotos de ${esc(a.nombre)}">
            <div class="relative overflow-hidden rounded-3xl bg-arena-2">
              <div class="gal-principal">${foto(a.fotos[0], 'aspect-[4/3] md:aspect-[16/9] w-full', a.colores)}</div>
              <button class="gal-ant absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-mar shadow hover:bg-white" aria-label="Foto anterior">${icono('izq', 'h-6 w-6')}</button>
              <button class="gal-sig absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-mar shadow hover:bg-white" aria-label="Foto siguiente">${icono('der', 'h-6 w-6')}</button>
              <span class="gal-contador absolute bottom-3 right-3 rounded-full bg-mar/80 px-3 py-1 text-sm font-semibold text-white">1 / ${a.fotos.length}</span>
            </div>
            <div class="gal-minis mt-3 flex gap-3 overflow-x-auto pb-2" role="list">
              ${a.fotos.map((f, i) => `
                <button class="mini w-28 md:w-36" role="listitem" data-i="${i}" aria-current="${i === 0}" aria-label="Ver foto ${i + 1}: ${esc(f.alt)}">
                  ${f.src ? `<img src="${esc(f.src)}" alt="" loading="lazy" class="aspect-[4/3] w-full object-cover">`
                          : `<div class="ph aspect-[4/3] w-full" style="--ph1:${a.colores[0]};--ph2:${a.colores[1]};--ph3:${a.colores[2]}"></div>`}
                </button>`).join('')}
            </div>
          </div>

          <div class="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <!-- Descripción, distribución, servicios -->
            <div>
              <h2 class="text-3xl font-semibold">El apartamento</h2>
              <div class="mt-4 space-y-4 text-[17px] leading-relaxed text-tinta/80">${a.descripcion.map((p) => `<p>${esc(p)}</p>`).join('')}</div>

              <div class="mt-10 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 class="text-xl font-semibold">Distribución</h3>
                  <ul class="mt-3 space-y-2 text-[16px]">${a.distribucion.map((d) => `<li class="flex gap-2"><span class="mt-1 text-agua">${icono('cama', 'h-4 w-4')}</span><span>${conPendientes(d)}</span></li>`).join('')}</ul>
                </div>
                <div>
                  <h3 class="text-xl font-semibold">Zonas exteriores</h3>
                  <ul class="mt-3 space-y-2 text-[16px]">${a.exteriores.map((d) => `<li class="flex gap-2"><span class="mt-1 text-salvia">${icono(a.edificio === 'villa' && /piscina/i.test(d) ? 'piscina' : /jard|columpio/i.test(d) ? 'arbol' : 'sol', 'h-4 w-4')}</span><span>${esc(d)}</span></li>`).join('')}</ul>
                </div>
              </div>

              <h3 class="mt-10 text-xl font-semibold">Servicios y normas</h3>
              <ul class="mt-4 grid gap-3 sm:grid-cols-2">
                ${SERVICIOS_COMUNES.map((s) => servicioFila(s.icono, esc(s.texto))).join('')}
                ${servicioFila('parking', esc(a.parking))}
                ${a.mascotas
                  ? servicioFila('mascota', '<strong>Se admiten mascotas</strong> (pet-friendly)')
                  : servicioFila('sinmascota', '<strong>No se admiten mascotas</strong>', 'no')}
                ${a.edificio === 'villa' ? servicioFila('piscina', 'Acceso a piscina comunitaria') : servicioFila('arbol', 'Jardín común con columpios')}
                ${servicioFila('reloj', '<strong>Entrada</strong> a partir de las 16:00 h')}
                ${servicioFila('reloj', '<strong>Salida</strong> antes de las 11:00 h')}
              </ul>
            </div>

            <!-- Formulario de solicitud de reserva -->
            <aside id="solicitud" class="lg:sticky lg:top-24 lg:self-start">
              <form class="form-reserva rounded-3xl bg-white p-6 shadow-lg shadow-mar/5 ring-1 ring-mar/5 md:p-7" novalidate>
                <h2 class="text-2xl font-semibold">Solicitar reserva</h2>
                <p class="mt-1 text-sm text-tinta/70">${esc(a.nombre)} · Te respondemos con disponibilidad y precio.</p>
                <div class="mt-5 grid grid-cols-2 gap-3">
                  <label class="campo col-span-2">Nombre *<input name="nombre" class="input" autocomplete="name" required></label>
                  <label class="campo col-span-2">Email *<input name="email" type="email" class="input" autocomplete="email" required></label>
                  <label class="campo col-span-2">Teléfono *<input name="telefono" type="tel" class="input" autocomplete="tel" inputmode="tel" required></label>
                  <label class="campo">Entrada *<input name="entrada" type="date" class="input" required></label>
                  <label class="campo">Salida *<input name="salida" type="date" class="input" required></label>
                  <label class="campo">Adultos<input name="adultos" type="number" min="1" max="10" value="2" class="input" inputmode="numeric"></label>
                  <label class="campo">Niños<input name="ninos" type="number" min="0" max="10" value="0" class="input" inputmode="numeric"></label>
                  <label class="campo col-span-2">Mensaje<textarea name="mensaje" rows="3" class="input" placeholder="${a.mascotas ? 'Si vienes con mascota, cuéntanos cuál' : 'Hora aproximada de llegada, dudas…'}"></textarea></label>
                  <input type="text" name="_honey" class="hidden" tabindex="-1" autocomplete="off">
                  <label class="col-span-2 flex items-start gap-3 text-sm text-tinta/80">
                    <input type="checkbox" name="privacidad" class="mt-0.5 h-5 w-5 shrink-0 accent-mar" required>
                    <span>Acepto la <a href="#aviso-legal" class="underline">política de privacidad</a>. *</span>
                  </label>
                </div>
                <p class="mt-3 text-xs text-tinta/60">Entrada a partir de las 16:00 h · Salida antes de las 11:00 h</p>
                <p class="noches mt-3 text-sm font-semibold text-agua" aria-live="polite"></p>
                <div class="mt-4 grid gap-3">
                  <button type="submit" data-via="whatsapp" class="btn-whatsapp w-full">${icono('whatsapp', 'h-5 w-5')} Enviar por WhatsApp</button>
                  <button type="submit" data-via="correo" class="btn-secundario w-full">${icono('correo')} Enviar por correo</button>
                </div>
                <div class="estado-form mt-4" role="status" aria-live="polite"></div>
              </form>
              <p class="mt-4 text-center text-sm text-tinta/70">¿Prefieres llamar? <a class="dato-tel font-semibold text-mar underline" href="tel:+34606888231">606 888 231</a></p>
            </aside>
          </div>

          <!-- Otros apartamentos -->
          <div class="mt-20">
            <h2 class="text-3xl font-semibold">Otros apartamentos</h2>
            <div class="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">${otros.map(tarjeta).join('')}</div>
          </div>
        </div>
      </section>`;

    activarGaleria(v, a);
    activarFormReserva($('.form-reserva', v), a);
  };

  // Galería: miniaturas, flechas, teclado y deslizar con el dedo
  const activarGaleria = (v, a) => {
    let actual = 0;
    const principal = $('.gal-principal', v);
    const contador = $('.gal-contador', v);
    const minis = [...v.querySelectorAll('.mini')];
    const ir = (i) => {
      actual = (i + a.fotos.length) % a.fotos.length;
      principal.innerHTML = foto(a.fotos[actual], 'aspect-[4/3] md:aspect-[16/9] w-full', a.colores);
      contador.textContent = `${actual + 1} / ${a.fotos.length}`;
      minis.forEach((m, k) => m.setAttribute('aria-current', String(k === actual)));
      minis[actual].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    };
    minis.forEach((m) => m.addEventListener('click', () => ir(Number(m.dataset.i))));
    $('.gal-ant', v).addEventListener('click', () => ir(actual - 1));
    $('.gal-sig', v).addEventListener('click', () => ir(actual + 1));
    const galeria = $('.galeria', v);
    galeria.tabIndex = 0;
    galeria.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); ir(actual - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); ir(actual + 1); }
    });
    let x0 = null;
    principal.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    principal.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) ir(actual + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  };

  /* ---------------------------------------------------------------
     8. FORMULARIOS
     --------------------------------------------------------------- */
  // Fechas: no se puede elegir una fecha pasada y la salida va después de la entrada
  const enlazarFechas = (form, alCambiar) => {
    const ent = form.elements.entrada; const sal = form.elements.salida;
    ent.min = fechaHoy(); sal.min = fechaHoy();
    ent.addEventListener('change', () => {
      if (ent.value) {
        const [y, m, d] = ent.value.split('-').map(Number);
        const sig = new Date(y, m - 1, d + 1);
        sal.min = `${sig.getFullYear()}-${String(sig.getMonth() + 1).padStart(2, '0')}-${String(sig.getDate()).padStart(2, '0')}`;
        if (!sal.value || sal.value <= ent.value) sal.value = sal.min;
      }
      alCambiar?.();
    });
    sal.addEventListener('change', () => alCambiar?.());
  };

  const validarFechas = (ent, sal) => {
    if (!ent || !sal) return 'Indica las fechas de entrada y salida.';
    if (ent < fechaHoy()) return 'La fecha de entrada ya ha pasado.';
    if (noches(ent, sal) < 1) return 'La salida debe ser posterior a la entrada.';
    return '';
  };

  // Barra rápida del hero → WhatsApp
  const activarBarraRapida = () => {
    const f = $('#reservar');
    enlazarFechas(f);
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f));
      const error = $('.error-form', f);
      const msg = validarFechas(d.entrada, d.salida);
      if (msg) { error.textContent = msg; error.hidden = false; return; }
      error.hidden = true;
      const apto = APARTAMENTOS.find((a) => a.id === d.apartamento);
      abrirWhatsApp([
        'Hola, quiero consultar disponibilidad:',
        `• Apartamento: ${apto ? apto.nombre : 'cualquiera disponible'}`,
        `• Entrada: ${fechaES(d.entrada)}`,
        `• Salida: ${fechaES(d.salida)} (${noches(d.entrada, d.salida)} noches)`,
        `• Huéspedes: ${d.huespedes || '-'}`,
      ].join('\n'));
    });
  };

  // Comprueba campos obligatorios y marca los que fallan
  const validarCampos = (form, nombres) => {
    let primero = null;
    nombres.forEach((n) => {
      const el = form.elements[n];
      const val = el.type === 'checkbox' ? el.checked : el.value.trim();
      const mal = !val || (n === 'email' && !emailValido(el.value.trim())) || (n === 'telefono' && el.value.replace(/\D/g, '').length < 9);
      el.setAttribute('aria-invalid', String(Boolean(mal)));
      el.classList.toggle('!border-[#A4462F]', Boolean(mal));
      if (mal && !primero) primero = el;
    });
    primero?.focus();
    return !primero;
  };

  const errorEnvio = (err) => err.activacion
    ? 'El formulario está pendiente de activar: revisa el correo de <strong>FormSubmit</strong> en la bandeja del propietario y pulsa «Activate Form».'
    : `No se pudo enviar ahora mismo. Escríbenos por <a class="underline font-semibold" href="${urlWhatsApp()}" target="_blank" rel="noopener">WhatsApp</a> o llama al 606 888 231.`;

  // Formulario de la ficha: WhatsApp o correo, con resumen
  const activarFormReserva = (form, apto) => {
    const notaNoches = $('.noches', form);
    const estado = $('.estado-form', form);
    const actualizarNoches = () => {
      const n = noches(form.elements.entrada.value, form.elements.salida.value);
      notaNoches.textContent = n > 0 ? `${n} ${n === 1 ? 'noche' : 'noches'} · del ${fechaES(form.elements.entrada.value)} al ${fechaES(form.elements.salida.value)}` : '';
    };
    enlazarFechas(form, actualizarNoches);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const via = e.submitter?.dataset.via || 'whatsapp';
      if (!validarCampos(form, ['nombre', 'email', 'telefono', 'entrada', 'salida', 'privacidad'])) {
        mostrarEstado(estado, 'error', 'Revisa los campos marcados.');
        return;
      }
      const d = Object.fromEntries(new FormData(form));
      const errFechas = validarFechas(d.entrada, d.salida);
      if (errFechas) { mostrarEstado(estado, 'error', errFechas); return; }
      if (d._honey) return; // bot

      const n = noches(d.entrada, d.salida);
      const lineas = [
        `Apartamento: ${apto.nombre}`,
        `Entrada: ${fechaES(d.entrada)}`,
        `Salida: ${fechaES(d.salida)} (${n} ${n === 1 ? 'noche' : 'noches'})`,
        `Adultos: ${d.adultos || 0} · Niños: ${d.ninos || 0}`,
        `Nombre: ${d.nombre}`,
        `Teléfono: ${d.telefono}`,
        `Email: ${d.email}`,
        d.mensaje ? `Mensaje: ${d.mensaje}` : '',
      ].filter(Boolean);
      const resumen = `<p class="font-semibold">Resumen de tu solicitud</p><ul class="mt-2 space-y-0.5">${lineas.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>`;

      if (via === 'whatsapp') {
        abrirWhatsApp(`Hola, quiero solicitar una reserva:\n${lineas.map((l) => `• ${l}`).join('\n')}`);
        mostrarEstado(estado, 'info', `${resumen}<p class="mt-2">Se ha abierto WhatsApp con este mensaje. Si no se abrió, <a class="underline font-semibold" href="${urlWhatsApp('Hola, quiero solicitar una reserva:\n' + lineas.join('\n'))}" target="_blank" rel="noopener">pulsa aquí</a>.</p>`);
        return;
      }

      const boton = e.submitter; boton.disabled = true;
      mostrarEstado(estado, 'info', 'Enviando…');
      try {
        await enviarCorreo({
          _subject: `Solicitud de reserva · ${apto.nombre} · ${fechaES(d.entrada)}`,
          _replyto: d.email,
          Apartamento: apto.nombre,
          Nombre: d.nombre, Email: d.email, Telefono: d.telefono,
          Entrada: fechaES(d.entrada), Salida: fechaES(d.salida), Noches: n,
          Adultos: d.adultos, Ninos: d.ninos, Mensaje: d.mensaje || '-',
        });
        mostrarEstado(estado, 'ok', `${resumen}<p class="mt-2 font-semibold">¡Enviado! Te responderemos lo antes posible.</p>`);
        form.reset(); actualizarNoches();
      } catch (err) {
        mostrarEstado(estado, 'error', errorEnvio(err));
      } finally { boton.disabled = false; }
    });
  };

  // Formulario de contacto general → correo
  const activarFormContacto = () => {
    const form = $('#form-contacto');
    const estado = $('.estado-form', form);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validarCampos(form, ['nombre', 'telefono', 'email', 'motivo', 'privacidad'])) {
        mostrarEstado(estado, 'error', 'Revisa los campos marcados.');
        return;
      }
      const d = Object.fromEntries(new FormData(form));
      if (d._honey) return;
      const boton = $('button[type=submit]', form); boton.disabled = true;
      mostrarEstado(estado, 'info', 'Enviando…');
      try {
        await enviarCorreo({
          _subject: `Consulta web · ${d.motivo} · ${d.nombre}`,
          _replyto: d.email,
          Nombre: d.nombre, Telefono: d.telefono, Email: d.email, Motivo: d.motivo, Mensaje: d.mensaje || '-',
        });
        mostrarEstado(estado, 'ok', '¡Gracias! Hemos recibido tu consulta y te responderemos muy pronto.');
        form.reset();
      } catch (err) {
        mostrarEstado(estado, 'error', errorEnvio(err));
      } finally { boton.disabled = false; }
    });
  };

  /* ---------------------------------------------------------------
     9. NAVEGACIÓN (rutas con #)
     --------------------------------------------------------------- */
  const SECCIONES_INICIO = ['inicio', 'apartamentos', 'entorno', 'ventajas', 'faq', 'contacto', 'reservar'];
  const vistas = { inicio: $('#vista-inicio'), detalle: $('#vista-detalle'), legal: $('#vista-legal') };
  let vistaActual = 'inicio';

  const mostrarVista = (nombre) => {
    Object.entries(vistas).forEach(([k, el]) => { el.hidden = k !== nombre; });
    vistaActual = nombre;
  };

  const router = () => {
    const ruta = decodeURIComponent(location.hash.slice(1)) || 'inicio';
    cerrarMenu();
    const apto = APARTAMENTOS.find((a) => a.id === ruta);

    if (apto) {
      pintarDetalle(apto);
      mostrarVista('detalle');
      document.title = `${apto.nombre} · ${NEGOCIO.nombre}`;
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (ruta === 'aviso-legal') {
      mostrarVista('legal');
      document.title = `Aviso legal · ${NEGOCIO.nombre}`;
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (ruta === 'solicitud' && vistaActual === 'detalle') { // ancla dentro de la ficha
      $('#solicitud')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    // Página principal (y sus secciones)
    const venia = vistaActual !== 'inicio';
    mostrarVista('inicio');
    document.title = `${NEGOCIO.nombre} · Alquiler vacacional en Somo, Cantabria`;
    const destino = SECCIONES_INICIO.includes(ruta) ? document.getElementById(ruta) : null;
    if (!destino || ruta === 'inicio') { window.scrollTo({ top: 0, behavior: venia ? 'instant' : 'smooth' }); }
    else { requestAnimationFrame(() => destino.scrollIntoView({ behavior: venia ? 'instant' : 'smooth', block: ruta === 'reservar' ? 'center' : 'start' })); }
    if (ruta === 'reservar') setTimeout(() => $('#reservar input[name=entrada]').focus({ preventScroll: true }), venia ? 50 : 500);
  };

  // Al pulsar un enlace a la sección en la que ya estamos, vuelve a desplazar
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); router(); }
  });

  /* Menú móvil */
  const btnMenu = $('#btn-menu'); const menu = $('#menu-movil');
  const cerrarMenu = () => { menu.hidden = true; btnMenu.setAttribute('aria-expanded', 'false'); };
  btnMenu.addEventListener('click', () => {
    const abrir = menu.hidden;
    menu.hidden = !abrir; btnMenu.setAttribute('aria-expanded', String(abrir));
  });

  /* ---------------------------------------------------------------
     10. ARRANQUE
     --------------------------------------------------------------- */
  const iniciar = () => {
    // Datos de contacto y registro en todos los sitios donde aparecen
    document.querySelectorAll('.dato-wa, #wa-flotante').forEach((a) => { a.href = urlWhatsApp('Hola, quiero información sobre los apartamentos en Somo.'); });
    document.querySelectorAll('.registro-turismo').forEach((el) => { el.textContent = NEGOCIO.registroTurismo; });
    $('#anio').textContent = new Date().getFullYear();
    if (NEGOCIO.fotoHero) {
      $('#hero-media').innerHTML = `<img src="${esc(NEGOCIO.fotoHero)}" alt="" class="h-full w-full object-cover" fetchpriority="high">`;
    }

    pintarInicio();
    pintarIconos();
    activarBarraRapida();
    activarFormContacto();
    window.addEventListener('hashchange', router);
    router();
  };

  iniciar();
})();
