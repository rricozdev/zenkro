import { ExternalLinkIcon } from "lucide-react";
import { services } from "@/data/site";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <section
      className={styles.section}
      id="servicios"
      aria-labelledby="services-title"
    >
      <div className={`container ${styles.layout}`}>
        <Reveal className={styles.intro} distance={12}>
          <p className={styles.eyebrow}>Servicios</p>
          <h2 id="services-title" className={styles.title}>
            Descubre qué hacemos
          </h2>
          <p className={styles.text}>
            Nos ocupamos del diseño, del desarrollo y de todo lo que hay
            entre medias para que tú puedas ocuparte de tu negocio.
          </p>
          <Button
            href="#contacto"
            variant="secondary"
            className={styles.introLink}
          >
            Cuéntanos tu proyecto
            <ExternalLinkIcon aria-hidden="true" />
          </Button>
        </Reveal>

        <div className={styles.list}>
          {services.map((service, index) => (
            <Reveal
              key={service.title}
              id={service.slug}
              className={styles.item}
              delay={0.03 * index}
              distance={10}
            >
              <div className={styles.itemBody}>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardText}>{service.description}</p>
              </div>
              <Button
                href="#contacto"
                variant="secondary"
                className={styles.cardLink}
                aria-label={`${service.cta}: ${service.title}`}
              >
                {service.cta}
                <ExternalLinkIcon aria-hidden="true" />
              </Button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
