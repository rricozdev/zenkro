export const site = {
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://zenkro.com.co",
  whatsapp: "573115201344",
};

export const navLinks = [
  { label: "Estudio", href: "#estudio" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Automatización", href: "/automatizacion" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "#contacto" },
];

export const values = [
  {
    title: "Más visibilidad",
    description:
      "Diseñamos sitios claros, rápidos y bien estructurados para que las personas correctas te encuentren y entiendan lo que haces.",
    cta: "Explora el diseño",
    href: "#servicios",
    tone: "ink",
  },
  {
    title: "Enfoque en conversión",
    description:
      "Cada sección tiene una intención: guiar al visitante, resolver sus dudas y llevarlo al siguiente paso sin fricción.",
    cta: "Explora el desarrollo",
    href: "#servicios",
    tone: "amber",
  },
  {
    title: "Hecho para rendir",
    description:
      "Cuidamos el detalle técnico, la accesibilidad y el rendimiento para que tu web funcione hoy y siga funcionando mañana.",
    cta: "Explora el rendimiento",
    href: "#servicios",
    tone: "sky",
  },
];

export const services = [
  {
    slug: "diseno-web",
    icon: "monitor",
    title: "Diseño web",
    description:
      "Creamos sitios a medida que reflejan tu marca y hacen fácil lo que tu visitante necesita. Nada de plantillas ni soluciones prefabricadas.",
    cta: "Hablemos de esto",
  },
  {
    slug: "desarrollo",
    icon: "code",
    title: "Desarrollo a medida",
    description:
      "Construimos con tecnologías actuales: rápido, accesible y preparado para crecer contigo. Cada detalle responde a un propósito.",
    cta: "Hablemos de esto",
  },
  {
    slug: "ecommerce",
    icon: "cart",
    title: "Comercio electrónico",
    description:
      "Tiendas digitales pensadas para vender: catálogo claro, compra sencilla y una experiencia que cuida cada paso del proceso.",
    cta: "Hablemos de esto",
  },
  {
    slug: "identidad",
    icon: "pen",
    title: "Identidad digital",
    description:
      "Definimos la voz, la paleta y el sistema visual que hacen reconocible tu negocio en todos los canales digitales, desde las redes hasta la web.",
    cta: "Hablemos de esto",
  },
  {
    slug: "seo",
    icon: "chart",
    title: "SEO y rendimiento",
    description:
      "Optimizamos estructura, velocidad y contenido para que tu web sea fácil de encontrar, de usar y de mantener en el tiempo.",
    cta: "Hablemos de esto",
  },
];

export const projects = [
  {
    id: "envases-bh",
    title: "Envases BH",
    category: "Sitio corporativo",
    description:
      "Fabricante de envases PET en México. Un sitio con catálogo de productos, servicios y proyectos a medida.",
    url: "https://www.envasesbh.mx/",
    domain: "envasesbh.mx",
    image: "/proyectos/envases_bh-v2.webp",
    imageAlt:
      "Portada del sitio de Envases BH con envases PET y su menú de navegación",
  },
  {
    id: "envases-la-merced",
    title: "Envases La Merced",
    category: "Catálogo y sucursales",
    description:
      "Distribuidor de envases PET al mayoreo. Catálogo de botellas, frascos y tapas, información de sucursales y contacto.",
    url: "https://www.envaseslamerced.mx/",
    domain: "envaseslamerced.mx",
    image: "/proyectos/envases_la_merced-v2.webp",
    imageAlt:
      "Portada del sitio de Envases La Merced con botellas PET y su menú de navegación",
  },
  {
    id: "experiencias-gadol",
    title: "Experiencias Gadol Rentas",
    category: "Eventos y renta",
    description:
      "Renta de equipo y mobiliario para eventos en CDMX y Área Metropolitana: carpas, mesas, sillas y equipo de cocina.",
    url: "https://experienciasgadolrentas.com.mx/",
    domain: "experienciasgadolrentas.com.mx",
    image: "/proyectos/experiencias_gadol-v2.webp",
    imageAlt:
      "Portada del sitio de Experiencias Gadol Rentas con una carpa iluminada para eventos",
  },
];
