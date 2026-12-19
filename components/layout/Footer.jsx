import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import Logo from "@/components/brand/Logo";
import { navLinks, services, site } from "@/data/site";
import styles from "./Footer.module.css";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61591289406893",
    Icon: FaFacebookF,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ricardo-ricoz/",
    Icon: FaLinkedinIn,
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/${site.whatsapp}`,
    Icon: FaWhatsapp,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link
              href="#inicio"
              className={styles.logoLink}
              aria-label="Zenkro, volver al inicio"
            >
              <Logo light large />
            </Link>
            <p className={styles.brandText}>
              Estudio de diseño y desarrollo web. Construimos experiencias
              digitales claras, rápidas y hechas para durar.
            </p>
          </div>

          <nav className={styles.column} aria-label="Explorar">
            <h3 className={styles.columnTitle}>Explorar</h3>
            <ul className={styles.links}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.column} aria-label="Servicios">
            <h3 className={styles.columnTitle}>Servicios</h3>
            <ul className={styles.links}>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`#${service.slug}`} className={styles.link}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.column} aria-label="Contacto">
            <h3 className={styles.columnTitle}>Contacto</h3>
            <ul className={styles.links}>
              <li>
                <a href="mailto:contacto@zenkro.com.co" className={styles.link}>
                  contacto@zenkro.com.co
                </a>
              </li>
              <li>
                <Link href="#contacto" className={styles.link}>
                  Cuéntanos tu proyecto
                </Link>
              </li>
              <li>
                <Link href="#inicio" className={styles.backToTop}>
                  Volver arriba
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className={styles.bottom}>
          <p>© {year} Zenkro. Todos los derechos reservados.</p>
          <div className={styles.socials} aria-label="Redes sociales">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                className={`${styles.socialLink} maskBtnReveal`}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className={styles.credit}>Diseñado y desarrollado por Zenkro.</p>
        </div>
      </div>
    </footer>
  );
}
