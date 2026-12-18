import Link from "next/link";
import Logo from "@/components/brand/Logo";
import styles from "./not-found.module.css";

export const metadata = {
  title: "Página no encontrada — Zenkro",
  description: "La página que buscas no existe o ha cambiado de dirección.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className={styles.page} id="contenido" tabIndex={-1}>
      <div className={styles.inner}>
        <Logo large />
        <p className={styles.code}>Error 404</p>
        <h1 className={styles.title}>Esta página no existe.</h1>
        <p className={styles.text}>
          Puede que el enlace haya cambiado o que la dirección esté mal
          escrita. Vuelve al inicio para seguir explorando.
        </p>
        <Link href="/" className={`${styles.link} maskBtn`}>
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
