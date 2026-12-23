export const CURRENCY = "COP";
export const TAX_NOTE =
  "Los precios no incluyen impuestos; se confirman en la cotización.";
export const EXTRAS_NOTE =
  "Hosting, dominio y consumo de API se cotizan aparte.";

export const catalog = [
  {
    id: "landing-estatica",
    name: "Landing estática",
    description:
      "Página única enfocada en presentar una oferta y convertir visitantes en contactos.",
    priceRange: { min: 1200000, max: 2500000, currency: CURRENCY },
    timeline: "1-2 semanas",
    aliases: ["landing", "página de aterrizaje", "pagina de aterrizaje"],
  },
  {
    id: "web-corporativa",
    name: "Web corporativa estática",
    description:
      "Sitio informativo para presentar la empresa, sus servicios y canales de contacto.",
    priceRange: { min: 2500000, max: 5000000, currency: CURRENCY },
    timeline: "2-4 semanas",
    aliases: ["web corporativa", "sitio corporativo", "web informativa"],
  },
  {
    id: "tienda-backend",
    name: "Tienda o web con backend",
    description:
      "Comercio electrónico o aplicación web con lógica de servidor, usuarios o gestión de datos.",
    priceRange: { min: 6000000, max: 14000000, currency: CURRENCY },
    timeline: "5-10 semanas",
    aliases: ["tienda", "ecommerce", "e-commerce", "backend", "web con backend"],
  },
  {
    id: "chatbot-ia",
    name: "Chatbot asesor con IA",
    description:
      "Asistente conversacional entrenado con la información del negocio para atender y calificar clientes.",
    priceRange: { min: 2500000, max: 6000000, currency: CURRENCY },
    timeline: "2-4 semanas",
    aliases: ["chatbot", "bot", "asesor ia", "chatbot con ia"],
  },
  {
    id: "automatizacion",
    name: "Automatización a medida",
    description:
      "Integración de procesos y herramientas para reducir trabajo manual y conectar sistemas.",
    priceRange: { min: 4000000, max: 12000000, currency: CURRENCY },
    timeline: "3-8 semanas",
    aliases: ["automatizacion", "automatización", "integracion", "integración"],
  },
  {
    id: "mantenimiento-web",
    name: "Mantenimiento web",
    description:
      "Actualizaciones, copias de seguridad, correcciones y cuidado continuo del sitio.",
    priceRange: null,
    timeline: null,
    aliases: ["mantenimiento", "mantenimiento web", "soporte web"],
    quoteNote:
      "El mantenimiento web se cotiza según el alcance. Escríbenos por WhatsApp para revisarlo.",
  },
  {
    id: "soporte-tecnico",
    name: "Soporte técnico",
    description:
      "Acompañamiento y resolución de incidencias técnicas sobre sitios y sistemas existentes.",
    priceRange: null,
    timeline: null,
    aliases: ["soporte", "soporte técnico", "soporte tecnico", "soporte tecnico"],
    quoteNote:
      "El soporte técnico se cotiza según el alcance. Escríbenos por WhatsApp para revisarlo.",
  },
];

function normalize(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function findService(query) {
  const needle = normalize(query);
  if (!needle) return null;

  return (
    catalog.find((service) => service.id === needle) ||
    catalog.find((service) => normalize(service.name) === needle) ||
    catalog.find((service) =>
      (service.aliases || []).some((alias) => normalize(alias) === needle)
    ) ||
    catalog.find(
      (service) =>
        normalize(service.name).includes(needle) ||
        needle.includes(normalize(service.name)) ||
        (service.aliases || []).some((alias) => {
          const normalizedAlias = normalize(alias);
          return (
            normalizedAlias.includes(needle) ||
            needle.includes(normalizedAlias)
          );
        })
    ) ||
    null
  );
}

export function formatCop(amount) {
  return `$${new Intl.NumberFormat("es-CO").format(amount)} COP`;
}

export function estimateService(query) {
  const service = findService(query);

  if (!service) {
    return {
      ok: false,
      error:
        "Servicio no encontrado en el catálogo. Pregunta si se refiere a uno de los servicios disponibles o deriva a WhatsApp para un caso especial.",
      availableServices: catalog.map((item) => ({
        id: item.id,
        name: item.name,
      })),
    };
  }

  if (!service.priceRange || !service.timeline) {
    return {
      ok: true,
      service: service.id,
      name: service.name,
      quotationRequired: true,
      message: service.quoteNote,
      taxNote: TAX_NOTE,
      extrasNote: EXTRAS_NOTE,
    };
  }

  return {
    ok: true,
    service: service.id,
    name: service.name,
    range: `${formatCop(service.priceRange.min)} a ${formatCop(
      service.priceRange.max
    )}`,
    min: service.priceRange.min,
    max: service.priceRange.max,
    currency: service.priceRange.currency,
    timeline: service.timeline,
    condition: "Rango sujeto a diagnóstico.",
    taxNote: TAX_NOTE,
    extrasNote: EXTRAS_NOTE,
  };
}
