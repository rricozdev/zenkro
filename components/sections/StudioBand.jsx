import { ArrowRightIcon } from "lucide-react";
import Logo from "@/components/brand/Logo";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import styles from "./StudioBand.module.css";

const disciplines = ["Diseño", "Desarrollo", "Tiendas", "Contenido"];

export default function StudioBand() {
  return (
    <section
      className={styles.section}
      id="estudio"
      aria-labelledby="studio-title"
    >
      <div className="container">
        <Reveal className={styles.panel} distance={14}>
          <div className={styles.brandSide}>
            <div className={styles.lockup}>
              <Logo large light />
            </div>

            <p className={styles.statement}>
              Un estudio independiente para marcas que quieren crecer en lo
              digital sin perder su carácter.
            </p>

            <ul
              className={styles.disciplines}
              aria-label="Disciplinas del estudio"
            >
              {disciplines.map((label) => (
                <li key={label} className={styles.discipline}>
                  <span className={styles.label}>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.info}>
            <div className={styles.infoBody}>
              <p className={styles.eyebrow}>El estudio</p>
              <h2 id="studio-title" className={styles.title}>
                Diseño y código, sin atajos.
              </h2>
              <p className={styles.text}>
                Trabajamos de cerca contigo para construir una presencia
                digital coherente, rápida y fácil de mantener. Del primer
                boceto al último detalle.
              </p>
            </div>
            <div className={styles.infoAction}>
              <Button href="#servicios" className={styles.infoButton}>
                Nuestro enfoque
                <ArrowRightIcon aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
