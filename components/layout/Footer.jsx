import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import {
  ArrowUpIcon,
  ChartNoAxesColumnIcon,
  Code2Icon,
  LayersIcon,
  MailIcon,
  MessageCircleIcon,
  MonitorIcon,
  PenToolIcon,
  ShoppingCartIcon,
} from "lucide-react";
import Logo from "@/components/brand/Logo";
import { navLinks, services, site } from "@/data/site";
import LandingLink from "./LandingLink";
import styles from "./Footer.module.css";

const serviceIcons = {
  monitor: MonitorIcon,
  code: Code2Icon,
  cart: ShoppingCartIcon,
  pen: PenToolIcon,
  chart: ChartNoAxesColumnIcon,
};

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
            <LandingLink
              href="#inicio"
              className={styles.logoLink}
              aria-label="Zenkro, volver al inicio"
            >
              <Logo light large />
            </LandingLink>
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
                  <LandingLink href={link.href} className={styles.link}>
                    {link.label}
                  </LandingLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.column} aria-label="Servicios">
            <h3 className={styles.columnTitle}>
              <LayersIcon className={styles.titleIcon} aria-hidden="true" />
              Servicios
            </h3>
            <ul className={styles.links}>
              {services.map((service) => {
                const Icon = serviceIcons[service.icon] || LayersIcon;

                return (
                  <li key={service.slug}>
                    <LandingLink
                      href={`#${service.slug}`}
                      className={styles.link}
                    >
                      <Icon className={styles.linkIcon} aria-hidden="true" />
                      {service.title}
                    </LandingLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <nav className={styles.column} aria-label="Contacto">
            <h3 className={styles.columnTitle}>
              <MailIcon className={styles.titleIcon} aria-hidden="true" />
              Contacto
            </h3>
            <ul className={styles.links}>
              <li>
                <a href="mailto:contacto@zenkro.com.co" className={styles.link}>
                  <MailIcon className={styles.linkIcon} aria-hidden="true" />
                  contacto@zenkro.com.co
                </a>
              </li>
              <li>
                <LandingLink href="#contacto" className={styles.link}>
                  <MessageCircleIcon
                    className={styles.linkIcon}
                    aria-hidden="true"
                  />
                  Cuéntanos tu proyecto
                </LandingLink>
              </li>
              <li>
                <LandingLink href="#inicio" className={styles.backToTop}>
                  <ArrowUpIcon
                    className={styles.linkIcon}
                    aria-hidden="true"
                  />
                  Volver arriba
                </LandingLink>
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
