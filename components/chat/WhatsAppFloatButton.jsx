import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/data/site";
import styles from "./ChatWidget.module.css";

const WHATSAPP_URL = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Hola, vengo desde la web de Zenkro y quiero cotizar un proyecto."
)}`;

export default function WhatsAppFloatButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.whatsappFloat}
      aria-label="Escríbenos por WhatsApp"
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
}
