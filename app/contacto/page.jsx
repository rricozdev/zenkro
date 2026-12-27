import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactForm from "./ContactForm";
import styles from "./Contacto.module.css";

const title = "Contacto | Zenkro";
const description =
  "Cuéntanos qué necesitas construir, mejorar o automatizar. Conversemos sobre tu proyecto de diseño, desarrollo web, software a medida o automatización.";
const ogImage = {
  url: "/og.webp",
  width: 1200,
  height: 630,
  type: "image/webp",
  alt: "Contacto de Zenkro",
};

export const metadata = {
  title,
  description,
  alternates: { canonical: "/contacto" },
  openGraph: {
    url: "/contacto",
    title,
    description,
    locale: "es_ES",
    type: "website",
    siteName: "Zenkro",
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  robots: { index: true, follow: true },
};

const steps = [
  ["Leemos tu mensaje", "Entendemos tu contexto antes de responder."],
  ["Analizamos la necesidad", "Definimos alcance, riesgos y prioridades."],
  ["Conversamos", "Resolvemos dudas y alineamos expectativas."],
  ["Recibes una propuesta", "Con alcance, tiempos y condiciones claras."],
];

export default function ContactoPage() {
  return (
    <>
      <Navbar />
      <main id="contenido" tabIndex={-1} className={styles.main}>
        <header className={styles.intro}>
          <h1 className={styles.title}>Hablemos de tu proyecto.</h1>
          <p className={styles.lead}>
            Cuéntanos qué necesitas construir, mejorar o automatizar. Cada
            mensaje lo lee una persona del estudio.
          </p>
        </header>

        <section
          className={styles.formArea}
          id="formulario"
          aria-labelledby="form-title"
        >
          <div className={styles.formInner}>
            <h2 id="form-title" className={styles.formTitle}>
              ¿Qué necesitas?
            </h2>
            <p className={styles.formNote}>Los campos con * son obligatorios.</p>
            <ContactForm />
          </div>
        </section>

        <section className={styles.process} aria-labelledby="process-title">
          <h2 id="process-title" className={styles.processTitle}>
            Qué pasa después
          </h2>
          <ol className={styles.steps}>
            {steps.map(([name, text]) => (
              <li key={name} className={styles.step}>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <Footer />
    </>
  );
}
