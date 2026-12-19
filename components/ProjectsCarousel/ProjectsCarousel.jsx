"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./ProjectsCarousel.module.css";

export default function ProjectsCarousel({
  title,
  items,
  eyebrow,
  description,
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }

    const updateControls = () => {
      setCanScrollPrev(emblaApi.canScrollPrev());
      setCanScrollNext(emblaApi.canScrollNext());
    };

    updateControls();
    emblaApi.on("select", updateControls);
    emblaApi.on("reInit", updateControls);

    return () => {
      emblaApi.off("select", updateControls);
      emblaApi.off("reInit", updateControls);
    };
  }, [emblaApi]);

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
        <h2 className={styles.title}>{title}</h2>
        {description ? (
          <p className={styles.description}>{description}</p>
        ) : null}
      </header>

      <div className={styles.viewport} ref={emblaRef}>
        <div className={styles.container}>
          {items.map((item) => (
            <div className={styles.slide} key={item.id}>
              <a
                className={styles.card}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visitar el sitio de ${item.title} (se abre en una nueva pestaña)`}
              >
                <div className={styles.frame}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.src.width}
                    height={item.src.height}
                    sizes="(max-width: 640px) 250px, 300px"
                    className={styles.image}
                  />
                </div>

                <div className={styles.cardFooter}>
                  <p className={styles.category}>{item.category}</p>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={`${styles.control} maskBtnReveal`}
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!canScrollPrev}
          aria-label="Ver proyectos anteriores"
        >
          <ArrowLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          className={`${styles.control} maskBtnReveal`}
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canScrollNext}
          aria-label="Ver más proyectos"
        >
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
