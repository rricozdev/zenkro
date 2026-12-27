import { ArrowUpRightIcon } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/data/site";
import styles from "./Contact.module.css";

const whatsappUrl = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
      "Hola, vengo desde la web de Zenkro y quiero conversar sobre un proyecto."
    )}`
  : "";

export default function Contact() {
  return (
    <section
      className={styles.section}
      id="contacto"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <Reveal className={styles.meta} distance={8}>
          <p className={styles.eyebrow}>Contacto</p>
          <p className={styles.studio}>Zenkro / Estudio independiente de software</p>
        </Reveal>

        <div className={styles.grid}>
          <Reveal distance={14}>
            <h2 id="contact-title" className={styles.title}>
              Hay problemas que merecen mejores soluciones.
            </h2>
          </Reveal>

          <Reveal className={styles.aside} delay={0.08} distance={12}>
            <p className={styles.text}>
              Cuéntanos qué necesita tu negocio. Analizamos el problema,
              definimos el alcance y construimos la solución adecuada.
            </p>

            <div className={styles.actions}>
              <Button href="/contacto" variant="amber">
                Hablemos de tu proyecto
                <ArrowUpRightIcon aria-hidden="true" />
              </Button>

              {whatsappUrl && (
                <a
                  className={styles.whatsapp}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp aria-hidden="true" />
                  Escribir por WhatsApp
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
