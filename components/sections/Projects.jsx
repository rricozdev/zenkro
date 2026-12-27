import ProjectsCarousel from "@/components/ProjectsCarousel/ProjectsCarousel";
import { projects } from "@/data/projects";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section className={styles.section} id="proyectos" aria-label="Proyectos">
      <ProjectsCarousel
        description="EMPRESAS QUE HAN CONFIADO EN ZENKRO"
        items={projects}
      />
    </section>
  );
}
