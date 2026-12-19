import { services, site } from "@/data/site";

export const ORGANIZATION_ID = `${site.url}/#organization`;
export const WEBSITE_ID = `${site.url}/#website`;

const INSTITUTIONAL_SOCIAL_LINKS = [
  "https://www.facebook.com/profile.php?id=61591289406893",
];

export function buildOrganizationNode() {
  return {
    "@type": "ProfessionalService",
    "@id": ORGANIZATION_ID,
    name: "Zenkro",
    url: site.url,
    description:
      "Estudio de diseño y desarrollo web. Creamos sitios a medida, tiendas online e identidades digitales que convierten visitas en clientes.",
    image: `${site.url}/bg.webp`,
    logo: `${site.url}/logo.png`,
    telephone: `+${site.whatsapp}`,
    sameAs: INSTITUTIONAL_SOCIAL_LINKS,
    knowsAbout: services.map((service) => service.title),
  };
}

export function buildWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: site.url,
    name: "Zenkro",
    inLanguage: "es",
    publisher: { "@id": ORGANIZATION_ID },
  };
}
