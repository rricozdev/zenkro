import ProjectsCarousel from "@/components/ProjectsCarousel/ProjectsCarousel";
import { projects } from "@/data/projects";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section className={styles.section} id="proyectos" aria-label="Proyectos">
      <ProjectsCarousel
        title="Proyectos"
        eyebrow="Clientes"
        description="Marcas que confían en Zenkro. Explora sus sitios para conocer cada proyecto."
        items={projects}
      />

      <div className="container">
        <Reveal className={styles.more} distance={16}>
          <Button href="#contacto" variant="amber">
            Cuéntanos tu idea
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
