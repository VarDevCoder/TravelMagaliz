/**
 * data.js — Fuente única de verdad del contenido del sitio (principio DRY).
 *
 * Para personalizar el sitio normalmente SOLO necesitas editar este archivo:
 *   - Cambiar textos, precios, imágenes y destinos aquí.
 *   - Las plantillas de js/render.js se encargan de pintarlo en el HTML.
 *
 * Imágenes: se usan URLs de Unsplash (gratuitas, hotlinking permitido).
 * Para reemplazar una imagen, cambia la propiedad `img` por otra URL o por
 * una ruta local (ej. "assets/mi-foto.jpg").
 */

export const destinos = [
  {
    pais: "Perú",
    titulo: "Machu Picchu & Cusco",
    descripcion:
      "Recorre el Valle Sagrado, Cusco colonial y la ciudadela inca de Machu Picchu con guías expertos.",
    precioDesde: 1290,
    duracion: "7 días",
    img: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80",
    etiqueta: "Más vendido",
  },
  {
    pais: "México",
    titulo: "Cancún & Riviera Maya",
    descripcion:
      "Playas de arena blanca, cenotes turquesa y las ruinas mayas de Tulum y Chichén Itzá.",
    precioDesde: 980,
    duracion: "6 días",
    img: "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=800&q=80",
    etiqueta: "Todo incluido",
  },
  {
    pais: "Argentina",
    titulo: "Patagonia & El Calafate",
    descripcion:
      "El glaciar Perito Moreno, montañas de El Chaltén y paisajes que quitan el aliento.",
    precioDesde: 1650,
    duracion: "8 días",
    img: "https://images.unsplash.com/photo-1577373482643-5c7ccf8f0ac9?auto=format&fit=crop&w=800&q=80",
    etiqueta: "Naturaleza",
  },
  {
    pais: "Colombia",
    titulo: "Cartagena de Indias",
    descripcion:
      "Calles coloridas, murallas históricas, islas del Rosario y la mejor gastronomía caribeña.",
    precioDesde: 870,
    duracion: "5 días",
    img: "https://images.unsplash.com/photo-1583531352515-8884af319dc1?auto=format&fit=crop&w=800&q=80",
    etiqueta: "Escapada",
  },
  {
    pais: "Brasil",
    titulo: "Río de Janeiro",
    descripcion:
      "El Cristo Redentor, Pan de Azúcar, Copacabana e Ipanema. La ciudad maravillosa te espera.",
    precioDesde: 1150,
    duracion: "6 días",
    img: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80",
    etiqueta: "Ciudad & playa",
  },
  {
    pais: "Costa Rica",
    titulo: "Naturaleza & Aventura",
    descripcion:
      "Volcán Arenal, bosques nubosos de Monteverde y playas del Pacífico. Pura vida.",
    precioDesde: 1380,
    duracion: "7 días",
    img: "https://images.unsplash.com/photo-1518259102261-b40117eabbc9?auto=format&fit=crop&w=800&q=80",
    etiqueta: "Ecoturismo",
  },
  {
    pais: "Brasil",
    titulo: "Río de Noche & Carnaval",
    descripcion:
      "Samba en Lapa, fiestas en Copacabana y la energía nocturna de la ciudad maravillosa.",
    precioDesde: 1390,
    duracion: "6 días",
    img: "https://images.unsplash.com/photo-1699570638045-7d3e736db619?auto=format&fit=crop&w=800&q=80",
    etiqueta: "Vida nocturna",
  },
  {
    pais: "Colombia",
    titulo: "Medellín de Rumba",
    descripcion:
      "La mejor vida nocturna de Latinoamérica: discotecas de El Poblado, rooftops y fiesta hasta el amanecer.",
    precioDesde: 920,
    duracion: "5 días",
    img: "https://images.unsplash.com/photo-1709131518045-0aa4d3b90e7c?auto=format&fit=crop&w=800&q=80",
    etiqueta: "Fiesta",
  },
];

export const paquetes = [
  {
    nombre: "Tesoros de los Andes",
    ruta: "Lima · Cusco · Valle Sagrado · Machu Picchu",
    precioDesde: 1490,
    duracion: "9 días / 8 noches",
    incluye: [
      "Vuelos internos Lima–Cusco",
      "Hoteles 4★ con desayuno",
      "Tren panorámico a Machu Picchu",
      "Excursiones con guía en español",
      "Traslados y asistencia 24/7",
    ],
    img: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=900&q=80",
    destacado: true,
  },
  {
    nombre: "Ruta del Sur",
    ruta: "Buenos Aires · Bariloche · El Calafate",
    precioDesde: 1990,
    duracion: "10 días / 9 noches",
    incluye: [
      "Vuelos de cabotaje incluidos",
      "Hoteles seleccionados con desayuno",
      "Navegación al glaciar Perito Moreno",
      "City tour en Buenos Aires",
      "Traslados y asistencia 24/7",
    ],
    img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80",
    destacado: false,
  },
  {
    nombre: "Caribe Colombiano",
    ruta: "Cartagena · Islas del Rosario · Barú",
    precioDesde: 990,
    duracion: "6 días / 5 noches",
    incluye: [
      "Hotel boutique en ciudad amurallada",
      "Tour por islas del Rosario en lancha",
      "City tour histórico con guía",
      "Day pass a playa de Barú",
      "Traslados y asistencia 24/7",
    ],
    img: "https://images.unsplash.com/photo-1690571100303-cb86f92b9b01?auto=format&fit=crop&w=900&q=80",
    destacado: false,
  },
  {
    nombre: "Río en Carnaval",
    ruta: "Río de Janeiro · Lapa · Copacabana",
    precioDesde: 1390,
    duracion: "6 días / 5 noches",
    incluye: [
      "Hotel frente a Copacabana",
      "Tour de fiestas en Lapa con anfitrión",
      "Entrada a sambódromo / baile (según fecha)",
      "City tour Cristo Redentor y Pan de Azúcar",
      "Traslados y asistencia 24/7",
    ],
    img: "https://images.unsplash.com/photo-1699570638045-7d3e736db619?auto=format&fit=crop&w=900&q=80",
    destacado: false,
  },
  {
    nombre: "Medellín de Rumba",
    ruta: "Medellín · El Poblado · Guatapé",
    precioDesde: 920,
    duracion: "5 días / 4 noches",
    incluye: [
      "Hotel en zona rosa de El Poblado",
      "Tour de vida nocturna y discotecas",
      "Excursión a Guatapé y la Piedra del Peñol",
      "City tour Comuna 13 con guía local",
      "Traslados y asistencia 24/7",
    ],
    img: "https://images.unsplash.com/photo-1709131518045-0aa4d3b90e7c?auto=format&fit=crop&w=900&q=80",
    destacado: false,
  },
];

// Los íconos son SVG inline (sin emojis) para una estética profesional y consistente.
// Cada cadena se inyecta dentro de <span class="benefit__icon"> en render.js.
const SVG = (paths) =>
  `<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;

export const beneficios = [
  {
    icono: SVG('<circle cx="12" cy="12" r="9"></circle><polygon points="16 8 13.5 13.5 8 16 10.5 10.5 16 8"></polygon>'),
    titulo: "Expertos locales",
    texto: "Asesores que conocen cada destino de primera mano y arman tu viaje a tu medida.",
  },
  {
    icono: SVG('<rect x="2" y="5" width="20" height="14" rx="2"></rect><path d="M2 10h20"></path>'),
    titulo: "Precios honestos",
    texto: "Cotizaciones claras, sin cargos ocultos y con opciones de financiación en cuotas.",
  },
  {
    icono: SVG('<path d="M12 2a9 9 0 0 0-9 9c0 7 9 11 9 11s9-4 9-11a9 9 0 0 0-9-9z"></path><path d="M9 11l2 2 4-4"></path>'),
    titulo: "Asistencia 24/7",
    texto: "Te acompañamos antes, durante y después del viaje, ante cualquier imprevisto.",
  },
  {
    icono: SVG('<path d="M20 6 9 17l-5-5"></path>'),
    titulo: "Agencia habilitada",
    texto: "Operamos con proveedores verificados y seguros de viaje incluidos en cada paquete.",
  },
];

export const testimonios = [
  {
    nombre: "Lucía Fernández",
    viaje: "Viajó a Machu Picchu",
    texto:
      "Todo perfectamente organizado. El guía en Cusco fue excelente y nunca tuvimos que preocuparnos por nada. ¡Repetiremos!",
    avatar: "https://i.pravatar.cc/120?img=47",
    estrellas: 5,
  },
  {
    nombre: "Diego Ramírez",
    viaje: "Viajó a Patagonia",
    texto:
      "El glaciar Perito Moreno fue el viaje de mi vida. La atención de América Viva antes y durante el viaje fue impecable.",
    avatar: "https://i.pravatar.cc/120?img=12",
    estrellas: 5,
  },
  {
    nombre: "Camila Torres",
    viaje: "Viajó a Cartagena",
    texto:
      "Reservamos a último momento y consiguieron todo. Hotel increíble y el tour por las islas fue espectacular. 100% recomendable.",
    avatar: "https://i.pravatar.cc/120?img=32",
    estrellas: 5,
  },
];
