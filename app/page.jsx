import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import StudioBand from "@/components/sections/StudioBand";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import { services, site } from "@/data/site";

function buildStructuredData() {
  const siteUrl = site.url;
  const socialLinks = [
    "https://www.facebook.com/profile.php?id=61591289406893",
    "https://www.linkedin.com/in/ricardo-ricoz/",
  ];

  const organization = {
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#organization`,
    name: "Zenkro",
    url: siteUrl,
    description:
      "Estudio de diseño y desarrollo web. Creamos sitios a medida, tiendas online e identidades digitales que convierten visitas en clientes.",
    image: `${siteUrl}/bg.webp`,
    logo: `${siteUrl}/logo.png`,
    telephone: `+${site.whatsapp}`,
    sameAs: socialLinks,
    knowsAbout: services.map((service) => service.title),
  };

  const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: "Zenkro",
    inLanguage: "es",
    publisher: { "@id": organization["@id"] },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organization, website],
  };
}

export default function Home() {
  const jsonLd = JSON.stringify(buildStructuredData()).replace(
    /</g,
    "\\u003c"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <Navbar />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <StudioBand />
        <Services />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
