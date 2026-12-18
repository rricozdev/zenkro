"use client";

import { useEffect, useRef, useState } from "react";
import { FiArrowUp } from "react-icons/fi";
import { gsap } from "@/components/animation/gsap";
import { getLenis } from "@/components/animation/lenis";
import styles from "./ScrollToTop.module.css";

const SCROLL_DURATION = 0.9;

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const tweenRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 480);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      tweenRef.current?.kill();
    };
  }, []);

  const scrollToTop = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const lenis = getLenis();

    if (lenis) {
      tweenRef.current?.kill();
      lenis.scrollTo(0, {
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      return;
    }

    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";

    tweenRef.current?.kill();
    tweenRef.current = gsap.to(window, {
      scrollTo: 0,
      duration: SCROLL_DURATION,
      ease: "power2.inOut",
      overwrite: true,
      onComplete: () => {
        root.style.scrollBehavior = previousBehavior;
      },
      onInterrupt: () => {
        root.style.scrollBehavior = previousBehavior;
      },
    });
  };

  return (
    <button
      type="button"
      className={`${styles.button} maskBtn ${isVisible ? styles.visible : ""}`}
      onClick={scrollToTop}
      aria-label="Volver arriba"
      tabIndex={isVisible ? 0 : -1}
    >
      <FiArrowUp aria-hidden="true" />
    </button>
  );
}
