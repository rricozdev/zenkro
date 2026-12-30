import Image from "next/image";
import Button from "@/components/ui/Button";
import { projects } from "@/data/projects";
import styles from "./ProjectsRail.module.css";

export default function ProjectsRail() {
  return (
    <div className={styles.root}>
      <ol className={styles.list} aria-label="Nuestros Proyectos">
        {projects.map((project, index) => (
          <li
            key={project.id}
            className={`${styles.case} ${index % 2 === 1 ? styles.flip : ""}`}
          >
            <div className={styles.card}>
              <figure className={styles.figure}>
                <div className={styles.window}>
                  <div className={styles.bar}>
                    <span className={styles.dots} aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </span>
                    <span className={styles.url}>{project.domain}</span>
                  </div>
                  <div className={styles.screen}>
                    <Image
                      src={project.screenshot || project.src}
                      alt={project.imageAlt || project.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 55vw"
                      draggable="false"
                      className={styles.image}
                      style={{
                        "--scroll-time": `${project.scrollTime ?? 5}s`,
                      }}
                    />
                  </div>
                </div>

                {project.mobileScreenshot ? (
                  <div className={styles.phone}>
                    <div className={styles.phoneScreen}>
                      <Image
                        src={project.mobileScreenshot}
                        alt={`Vista móvil del sitio de ${project.title}`}
                        fill
                        sizes="(max-width: 900px) 26vw, 170px"
                        draggable="false"
                        className={styles.phoneImage}
                        style={{
                          "--scroll-time": `${
                            project.mobileScrollTime ?? project.scrollTime ?? 5
                          }s`,
                        }}
                      />
                    </div>
                  </div>
                ) : null}
              </figure>

              <div className={styles.info}>
                <p className={styles.category}>{project.category}</p>
                <h2 className={styles.cardTitle}>{project.title}</h2>
                <p className={styles.cardText}>{project.description}</p>
                <Button
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                  className={styles.cardLink}
                >
                  Visitar el sitio
                  <span className="visuallyHidden">: {project.domain}</span>
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
