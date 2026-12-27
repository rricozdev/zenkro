import { ArrowRightIcon } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import ProjectsRail from "@/components/ProjectsRail/ProjectsRail";
import styles from "./Proyectos.module.css";

const title = "Proyectos | Zenkro";
const description =
  "Proyectos de diseño y desarrollo web de Zenkro: sitios corporativos, catálogos, tiendas y soluciones digitales hechas a medida.";
const ogImage = {
  url: "/og.webp",
  width: 1200,
  height: 630,
  type: "image/webp",
  alt: "Proyectos de Zenkro",
};

export const metadata = {
  title,
  description,
  alternates: { canonical: "/proyectos" },
  openGraph: {
    url: "/proyectos",
    title,
    description,
    locale: "es_ES",
    type: "website",
    siteName: "Zenkro",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ProyectosPage() {
  return (
    <>
      <Navbar />
      <main id="contenido" tabIndex={-1} className={styles.main}>
        <section className={styles.section} aria-labelledby="projects-title">
          <div className="container">
            <header className={styles.head}>
              <Reveal distance={14}>
                <h1 id="projects-title" className={styles.title}>
                  Nuestros Proyectos
                </h1>
              </Reveal>
              <Reveal delay={0.06} distance={12}>
                <p className={styles.lead}>
                  Sitios web y soluciones digitales que diseñamos y
                  desarrollamos para empresas que confiaron en Zenkro. Todos
                  están en línea y se usan a diario.
                </p>
              </Reveal>
            </header>

            <Reveal className={styles.railWrap} delay={0.1} distance={14}>
              <ProjectsRail />
            </Reveal>

            <Reveal className={styles.cta} distance={12}>
              <div>
                <p className={styles.ctaTitle}>
                  ¿Tienes un proyecto en mente?
                </p>
                <p className={styles.ctaText}>
                  Cuéntanos qué necesitas y lo aterrizamos juntos.
                </p>
              </div>
              <Button href="#contacto" variant="dark">
                Hablemos de tu proyecto
                <ArrowRightIcon aria-hidden="true" />
              </Button>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
