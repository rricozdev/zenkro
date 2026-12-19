"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { navLinks } from "@/data/site";
import Logo from "@/components/brand/Logo";
import SlotText from "@/components/ui/SlotText";
import LandingLink from "./LandingLink";
import styles from "./MobileMenu.module.css";

export default function MobileMenu({ onClose, returnFocus, activeHref }) {
  const panelRef = useRef(null);
  const restoreFocusRef = useRef(true);
  const reduceMotion = useReducedMotion();

  const handleNavigate = () => {
    restoreFocusRef.current = false;
    onClose();
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusable = () => {
      const panelFocusable = Array.from(
        panelRef.current?.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) || []
      );
      const toggleButton = returnFocus?.current;
      return toggleButton ? [...panelFocusable, toggleButton] : panelFocusable;
    };

    getFocusable()[0]?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (restoreFocusRef.current) {
        returnFocus?.current?.focus({ preventScroll: true });
      }
    };
  }, [onClose, returnFocus]);

  return (
    <motion.div
      id="mobile-menu"
      ref={panelRef}
      className={styles.overlay}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación"
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -18 }}
      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -18 }}
      transition={
        reduceMotion
          ? { duration: 0.01 }
          : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
      }
    >
      <div className={styles.top}>
        <LandingLink href="/" aria-label="Zenkro, volver al inicio" onClick={handleNavigate}>
          <Logo />
        </LandingLink>
      </div>

      <nav className={styles.nav} aria-label="Navegación móvil">
        <ul>
          {navLinks.map((link, index) => (
            <motion.li
              key={link.href}
              className={styles.item}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{
                duration: reduceMotion ? 0.01 : 0.34,
                delay: reduceMotion ? 0 : index * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <LandingLink
                href={link.href}
                className={`${styles.link} ${
                  activeHref === link.href ? styles.linkActive : ""
                }`}
                aria-current={
                  activeHref === link.href
                    ? link.href === "/blog"
                      ? "page"
                      : "location"
                    : undefined
                }
                onClick={handleNavigate}
              >
                <SlotText text={link.label} />
              </LandingLink>
            </motion.li>
          ))}
        </ul>
      </nav>

      <div className={styles.bottom}>
        <p className={styles.note}>Diseño y desarrollo web con criterio técnico y atención al detalle.</p>
        <LandingLink href="#contacto" className={styles.contact} onClick={handleNavigate}>
          Hablemos de tu proyecto
        </LandingLink>
      </div>
    </motion.div>
  );
}
