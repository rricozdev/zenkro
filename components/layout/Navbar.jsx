"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiMenu } from "react-icons/fi";
import { navLinks } from "@/data/site";
import { LogoLink } from "@/components/brand/Logo";
import Button from "@/components/ui/Button";
import SlotText from "@/components/ui/SlotText";
import LandingLink from "./LandingLink";
import MobileMenu from "./MobileMenu";
import styles from "./Navbar.module.css";

const landingLinks = navLinks.filter((link) => link.href.startsWith("#"));

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState(
    isHome ? navLinks[0].href : "/blog"
  );
  const menuButtonRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const isSolid = isScrolled || !isHome;

  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isHome) {
      setActiveHref(pathname.startsWith("/blog") ? "/blog" : pathname);
      return undefined;
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);

      const marker = window.innerHeight * 0.35;
      let current = navLinks[0].href;

      landingLinks.forEach((link) => {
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
  }, [isHome, pathname]);

  return (
    <>
      <header className={`${styles.header} ${isSolid ? styles.scrolled : ""}`}>
        <motion.div
          className={`container ${styles.inner}`}
          initial={reduceMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.brand}>
            <LogoLink href={isHome ? "#inicio" : "/"} light={!isSolid} />
          </div>

          <nav className={styles.desktopNav} aria-label="Navegación principal">
            <ul className={styles.navList}>
              {navLinks.map((link) => {
                const isBlogLink = link.href === "/blog";
                const isActive = isBlogLink
                  ? pathname.startsWith("/blog")
                  : isHome && activeHref === link.href;

                return (
                  <li key={link.href}>
                    <LandingLink
                      className={`${styles.navLink} ${
                        isActive ? styles.navLinkActive : ""
                      }`}
                      href={link.href}
                      aria-current={
                        isActive
                          ? isBlogLink
                            ? "page"
                            : "location"
                          : undefined
                      }
                    >
                      <SlotText text={link.label} />
                    </LandingLink>
                  </li>
                );
              })}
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

          <div className={styles.cta}>
            <Button
              href="#contacto"
              variant={isSolid ? "dark" : "amber"}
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
            activeHref={isHome ? activeHref : "/blog"}
          />
        )}
      </AnimatePresence>
    </>
  );
}
