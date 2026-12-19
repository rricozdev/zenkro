import Link from "next/link";
import { GoRocket } from "react-icons/go";
import styles from "./Logo.module.css";

export default function Logo({
  light = false,
  large = false,
  className = "",
}) {
  return (
    <span
      className={`${styles.logo} ${light ? styles.light : ""} ${
        large ? styles.large : ""
      } ${className}`}
    >
      <GoRocket className={styles.mark} aria-hidden="true" />
      <span className={styles.word} aria-hidden="true">
        ZENKR<span className={styles.accent}>O</span>
      </span>
      <span className="visuallyHidden">Zenkro</span>
    </span>
  );
}

export function LogoLink({
  href = "/",
  light = false,
  large = false,
  className = "",
}) {
  return (
    <Link
      href={href}
      className={`${styles.logoLink} ${light ? styles.light : ""} ${className}`}
      aria-label="Zenkro, volver al inicio"
    >
      <Logo light={light} large={large} />
    </Link>
  );
}
