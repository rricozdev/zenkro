"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiMenu } from "react-icons/fi";
import { navLinks } from "@/data/site";
import { LogoLink } from "@/components/brand/Logo";
import Button from "@/components/ui/Button";
import SlotText from "@/components/ui/SlotText";
import MobileMenu from "./MobileMenu";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState(navLinks[0].href);
  const menuButtonRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);

      const marker = window.innerHeight * 0.35;
      let current = navLinks[0].href;

      navLinks.forEach((link) => {
        const section = document.querySelector(link.href);
        if (section && section.getBoundingClientRect().top <= marker) {
          current = link.href;
        }
      });

      setActiveHref(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
        <motion.div
          className={`container ${styles.inner}`}
          initial={reduceMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <nav className={styles.desktopNav} aria-label="Navegación principal">
            <ul className={styles.navList}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    className={`${styles.navLink} ${
                      activeHref === link.href ? styles.navLinkActive : ""
                    }`}
                    href={link.href}
                    aria-current={
                      activeHref === link.href ? "location" : undefined
                    }
                  >
                    <SlotText text={link.label} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-label="Abrir menú de navegación"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen(true)}
          >
            <FiMenu aria-hidden="true" />
          </button>

          <div className={styles.brand}>
            <LogoLink light={!isScrolled} />
          </div>

          <div className={styles.cta}>
            <Button
              href="#contacto"
              variant={isScrolled ? "dark" : "amber"}
              className={styles.navCta}
            >
              Hablemos
            </Button>
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <MobileMenu
            key="mobile-menu"
            onClose={closeMenu}
            returnFocus={menuButtonRef}
            activeHref={activeHref}
          />
        )}
      </AnimatePresence>
    </>
  );
}
