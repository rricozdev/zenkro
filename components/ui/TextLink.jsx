import Link from "next/link";
import styles from "./TextLink.module.css";

export default function TextLink({
  href = "#contacto",
  children,
  tone = "ink",
  className = "",
  ...rest
}) {
  return (
    <Link
      href={href}
      className={`${styles.link} ${styles[tone]} ${className}`}
      {...rest}
    >
      <span>{children}</span>
    </Link>
  );
}
