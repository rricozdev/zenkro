"use client";

import { useRef } from "react";
import { getImageProps } from "next/image";
import Button from "@/components/ui/Button";
import { gsap, useGSAP } from "@/components/animation/gsap";
import ValueCards from "./ValueCards";
import styles from "./Hero.module.css";

export default function Hero() {
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);
  const heroAlt = "Cohete digital despegando sobre una red de datos azul";
  const commonImageProps = { alt: heroAlt, sizes: "100vw", quality: 90 };
  const {
    props: { srcSet: desktopSrcSet, ...desktopImageProps },
  } = getImageProps({
    ...commonImageProps,
    src: "/bg-2.webp",
    width: 1344,
    height: 756,
  });
  const {
    props: { srcSet: mobileSrcSet },
  } = getImageProps({
    ...commonImageProps,
    src: "/bg-mobile.webp",
    width: 756,
    height: 1344,
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        timeline
          .fromTo(
            mediaRef.current,
            { autoAlpha: 0, clipPath: "inset(0% 0% 100% 0%)" },
            {
              autoAlpha: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.05,
              ease: "power4.inOut",
            },
            0
          )
          .fromTo(
            "[data-hero-line-mask]",
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.01, stagger: 0.06 },
            0.1
          )
          .fromTo(
            "[data-hero-line]",
            { yPercent: 112 },
            {
              yPercent: 0,
              duration: 0.95,
              stagger: 0.09,
              ease: "power4.out",
            },
            0.12
          )
          .fromTo(
            "[data-hero-item]",
            { autoAlpha: 0, y: 14 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.09,
            },
            0.3
          );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          [mediaRef.current, "[data-hero-item]"],
          { clearProps: "all" }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className={styles.hero}
      id="inicio"
      aria-labelledby="hero-title"
    >
      <div className={styles.stage}>
        <div ref={mediaRef} className={styles.background} data-gsap-hidden>
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet={mobileSrcSet}
              sizes="100vw"
            />
            <source
              media="(min-width: 768px)"
              srcSet={desktopSrcSet}
              sizes="100vw"
            />
            <img
              {...desktopImageProps}
              alt={heroAlt}
              className={styles.image}
            />
          </picture>
        </div>

        <div className={`container ${styles.grid}`}>
          <div className={styles.copy}>
            <p className={styles.eyebrow} data-hero-item data-gsap-hidden>
              Estudio de diseño y desarrollo web
            </p>

            <h1 id="hero-title" className={styles.title}>
              <span className={styles.line} data-hero-line-mask data-gsap-hidden>
                <span className={styles.lineInner} data-hero-line>
                  Tu web tiene
                </span>
              </span>
              <span className={styles.line} data-hero-line-mask data-gsap-hidden>
                <span className={styles.lineInner} data-hero-line>
                  un trabajo <span className={styles.accent}>que hacer</span>.
                </span>
              </span>
            </h1>

            <p className={styles.lead} data-hero-item data-gsap-hidden>
              Diseñamos y desarrollamos experiencias digitales que convierten
              visitas en clientes y hacen crecer tu negocio.
            </p>

            <div className={styles.actions} data-hero-item data-gsap-hidden>
              <Button
                href="#servicios"
                variant="amber"
                uppercase
                className={styles.cta}
              >
                Empieza tu proyecto
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.cards}>
        <ValueCards />
      </div>
    </section>
  );
}
