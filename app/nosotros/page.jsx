import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import About from "@/components/sections/About";
import styles from "./Nosotros.module.css";

const title = "Nosotros | Zenkro";
const description =
  "Zenkro es un estudio independiente de diseño y desarrollo de software con base en Colombia. Conoce nuestra filosofía, metodología y capacidades técnicas.";
const ogImage = {
  url: "/og.webp",
  width: 1200,
  height: 630,
  type: "image/webp",
  alt: "Nosotros — Zenkro, estudio de software en Colombia",
};

export const metadata = {
  title,
  description,
  alternates: { canonical: "/nosotros" },
  openGraph: {
    url: "/nosotros",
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

export default function NosotrosPage() {
  return (
    <>
      <Navbar />
      <main id="contenido" tabIndex={-1} className={styles.main}>
        <About />
      </main>
      <Footer />
    </>
  );
}
