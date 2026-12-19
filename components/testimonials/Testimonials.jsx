"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    id: "roberto-rodriguez",
    name: "Roberto Rodríguez",
    role: "CTO · Fundación Lulo",
    quote:
      "“Nos escucharon atentamente a la hora de perfeccionar la marca y el diseño.”",
    service: "Imagen de marca y fotografía de eventos",
  },
  {
    id: "jaime-rueda",
    name: "Jaime Rueda",
    role: "CEO · DAPPRO",
    quote: "“Nos impresionó su enfoque colaborativo.”",
    service: "Imagen de marca y redes sociales",
  },
  {
    id: "juanita-oviedo",
    name: "Juanita Oviedo",
    role: "CMO · BlackTuna",
    quote:
      "“Fueron rápidos, muy profesionales y minuciosos en su trabajo.”",
    service: "Desarrollo web a medida",
  },
];

const stats = [
  { label: "años", value: "10", suffix: "+" },
  { label: "proyectos", value: "500", suffix: "+" },
  { label: "satisfacción", value: "98", suffix: "%" },
  { label: "clientes", value: "200", suffix: "+" },
];

export default function Testimonials() {
  const trackRef = useRef(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const getScrollStep = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;

    const slide = track.querySelector("[data-testimonial-slide]");
    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;

    return slide ? slide.offsetWidth + gap : track.clientWidth;
  }, []);

  const updateControls = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    const step = getScrollStep();

    setCanScrollPrev(track.scrollLeft > 1);
    setCanScrollNext(track.scrollLeft < maxScroll - 1);
    setActiveIndex(
      step > 0
        ? Math.min(
            testimonials.length - 1,
            Math.max(0, Math.round(track.scrollLeft / step))
          )
        : 0
    );
  }, [getScrollStep]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateControls();
    track.addEventListener("scroll", updateControls, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateControls)
        : null;
    resizeObserver?.observe(track);
    window.addEventListener("resize", updateControls);

    return () => {
      track.removeEventListener("scroll", updateControls);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateControls);
    };
  }, [updateControls]);

  const scrollBySlide = useCallback(
    (direction) => {
      const track = trackRef.current;
      if (!track) return;

      const step = getScrollStep();
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      track.scrollBy({
        left: direction * step,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    },
    [getScrollStep]
  );

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollBySlide(-1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollBySlide(1);
    }
  };

  return (
    <section
      className={styles.section}
      id="testimonios"
      aria-labelledby="testimonials-title"
    >
      <div className="container">
        <header className={styles.header}>
          <p className={styles.eyebrow}>02 / Testimonios</p>
          <h2 id="testimonials-title" className={styles.title}>
            Lo que dicen <span>nuestros clientes</span>
          </h2>
        </header>

        <dl className={styles.stats} aria-label="Resultados de Zenkro">
          {stats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <dt className={styles.statLabel}>{stat.label}</dt>
              <dd className={styles.statValue}>
                {stat.value}
                <span>{stat.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div
          className={styles.viewport}
          role="region"
          aria-roledescription="carrusel"
          aria-label="Testimonios de clientes"
        >
          <ul
            ref={trackRef}
            className={styles.track}
            tabIndex={0}
            aria-label="Desplazar testimonios"
            onKeyDown={handleKeyDown}
          >
            {testimonials.map((testimonial) => (
              <li
                key={testimonial.id}
                className={styles.slide}
                data-testimonial-slide
              >
                <article className={styles.card}>
                  <div className={styles.author}>
                    <p className={styles.name}>{testimonial.name}</p>
                    <p className={styles.role}>{testimonial.role}</p>
                  </div>

                  <blockquote className={styles.quote}>
                    {testimonial.quote}
                  </blockquote>

                  <span className={styles.spacer} aria-hidden="true" />
                  <span className={styles.divider} aria-hidden="true" />

                  <p className={styles.service}>{testimonial.service}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.controls}>
          <span className={styles.dots} aria-hidden="true">
            {testimonials.map((testimonial, index) => (
              <span
                key={testimonial.id}
                className={index === activeIndex ? styles.dotActive : styles.dot}
              />
            ))}
          </span>

          <div className={styles.buttons}>
            <button
              type="button"
              className={styles.control}
              onClick={() => scrollBySlide(-1)}
              disabled={!canScrollPrev}
              aria-label="Testimonio anterior"
            >
              <ArrowLeft aria-hidden="true" />
              <span>Anterior</span>
            </button>
            <button
              type="button"
              className={styles.control}
              onClick={() => scrollBySlide(1)}
              disabled={!canScrollNext}
              aria-label="Testimonio siguiente"
            >
              <span>Siguiente</span>
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
