import Link from "next/link";
import { site } from "@/data/site";
import styles from "./Privacidad.module.css";

const whatsappUrl = `https://wa.me/${site.whatsapp}`;

export const metadata = {
  title: "Política de tratamiento de datos | Zenkro",
  description:
    "Cómo Zenkro trata los datos que compartes voluntariamente con el asesor virtual.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/privacidad" },
};

export default function PrivacidadPage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <p className={styles.eyebrow}>Zenkro</p>
        <h1 className={styles.title}>Política de tratamiento de datos</h1>

        <p className={styles.text}>
          Esta política explica cómo se usan los datos que compartes
          voluntariamente con el asesor virtual de Zenkro.
        </p>

        <h2 className={styles.heading}>Datos que se recogen</h2>
        <p className={styles.text}>
          Solo los que tú decides escribir para que te contactemos: nombre,
          medio de contacto (teléfono, WhatsApp o correo) y un resumen de tu
          necesidad.
        </p>

        <h2 className={styles.heading}>Finalidad</h2>
        <p className={styles.text}>
          Usar esos datos únicamente para responder tu solicitud, preparar una
          cotización y coordinar el siguiente paso comercial. No se venden ni se
          comparten con terceros distintos de las herramientas técnicas
          necesarias para recibir el aviso.
        </p>

        <h2 className={styles.heading}>Autorización</h2>
        <p className={styles.text}>
          El envío de tus datos solo ocurre si pulsas el botón «Autorizo enviar
          mis datos» en el chat. Puedes conversar sin autorizar y sin que se
          envíe información a Zenkro.
        </p>

        <h2 className={styles.heading}>Conservación y derechos</h2>
        <p className={styles.text}>
          Puedes solicitar en cualquier momento el acceso, la corrección o la
          eliminación de tus datos escribiendo a nuestro WhatsApp.
        </p>

        <h2 className={styles.heading}>No compartas datos sensibles</h2>
        <p className={styles.text}>
          No escribas contraseñas, datos de medios de pago, documentos de
          identidad ni otra información sensible en el chat.
        </p>

        <p className={styles.text}>
          Contacto:{" "}
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp +57 311 520 1344
          </a>
        </p>

        <Link className={styles.back} href="/">
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
