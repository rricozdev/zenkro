"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/components/animation/gsap";
import styles from "./Reveal.module.css";

export default function Reveal({
  children,
  delay = 0,
  distance = 18,
  className = "",
  as = "div",
  id,
}) {
  const ref = useRef(null);
  const Tag = as;

  useGSAP(
    () => {
      const element = ref.current;

      if (!element) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: distance },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            delay,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [delay, distance] }
  );

  return (
    <Tag
      ref={ref}
      className={`${styles.reveal} ${className}`}
      id={id}
    >
      {children}
    </Tag>
  );
}
