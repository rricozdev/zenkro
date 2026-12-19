"use client";

import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./BlogCarousel.module.css";

export default function BlogCarousel({ slides, label = "Publicaciones" }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    slidesToScroll: 1,
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [scrollSnaps, setScrollSnaps] = useState([]);
  const [selectedSnap, setSelectedSnap] = useState(0);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }

    const updateControls = () => {
      setCanScrollPrev(emblaApi.canScrollPrev());
      setCanScrollNext(emblaApi.canScrollNext());
      setScrollSnaps(emblaApi.scrollSnapList());
      setSelectedSnap(emblaApi.selectedScrollSnap());
    };

    updateControls();
    emblaApi.on("select", updateControls);
    emblaApi.on("reInit", updateControls);

    return () => {
      emblaApi.off("select", updateControls);
      emblaApi.off("reInit", updateControls);
    };
  }, [emblaApi]);

  const hasControls = scrollSnaps.length > 1;

  return (
    <div className={styles.root}>
      <div
        className={styles.viewport}
        ref={emblaRef}
        role="region"
        aria-label={label}
      >
        <div className={styles.container}>
          {slides.map((slide) => (
            <div className={styles.slide} key={slide.key}>
              {slide.node}
            </div>
          ))}
        </div>
      </div>

      {hasControls && (
        <div className={styles.controls}>
          <div className={styles.dots} aria-label="Seleccionar página">
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                type="button"
                className={styles.dot}
                onClick={() => emblaApi?.scrollTo(index)}
                aria-label={`Ir a la página ${index + 1}`}
                aria-current={selectedSnap === index ? "true" : undefined}
              />
            ))}
          </div>

          <div className={styles.arrows}>
            <button
              type="button"
              className={styles.control}
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canScrollPrev}
              aria-label="Ver artículos anteriores"
            >
              <ArrowLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className={styles.control}
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canScrollNext}
              aria-label="Ver más artículos"
            >
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
