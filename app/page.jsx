import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import StudioBand from "@/components/sections/StudioBand";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Testimonials from "@/components/testimonials/Testimonials";
import Contact from "@/components/sections/Contact";
import {
  buildOrganizationNode,
  buildWebSiteNode,
} from "@/lib/schema";

export const metadata = {
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
  },
};

function buildStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [buildOrganizationNode(), buildWebSiteNode()],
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
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
