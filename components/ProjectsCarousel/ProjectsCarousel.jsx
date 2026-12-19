import Image from "next/image";
import styles from "./ProjectsCarousel.module.css";

export default function ProjectsCarousel({ title, items, eyebrow, description }) {
  const hasHeading = Boolean(eyebrow || title);

  return (
    <div className={styles.root}>
      <header
        className={`${styles.header} ${
          hasHeading ? "" : styles.headerCentered
        }`}
      >
        {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
        {title ? <h2 className={styles.title}>{title}</h2> : null}
        {description ? (
          <p className={styles.description}>{description}</p>
        ) : null}
      </header>

      <div className={styles.viewport}>
        <div className={styles.track}>
          {[false, true].map((duplicate) => (
            <div
              key={duplicate ? "duplicate" : "original"}
              className={styles.group}
              aria-hidden={duplicate ? "true" : undefined}
            >
              {items.map((item) => (
                <div
                  className={styles.logo}
                  key={`${duplicate}-${item.id}`}
                  style={{ "--logo-scale": item.logoScale ?? 1 }}
                >
                  <Image
                    src={item.src}
                    alt={duplicate ? "" : item.alt}
                    width={item.src.width}
                    height={item.src.height}
                    sizes="(max-width: 640px) 240px, 320px"
                    className={styles.image}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
