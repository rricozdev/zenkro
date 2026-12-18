import { ExternalLinkIcon } from "lucide-react";
import { values } from "@/data/site";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import styles from "./ValueCards.module.css";

export default function ValueCards() {
  return (
    <div className={`container ${styles.grid}`}>
      {values.map((value, index) => (
        <Reveal
          key={value.title}
          delay={index * 0.07}
          className={`${styles.card} ${styles[value.tone]}`}
        >
          <div className={styles.body}>
            <h2 className={styles.title}>{value.title}</h2>
            <p className={styles.text}>{value.description}</p>
          </div>
          <Button
            href={value.href}
            variant="secondary"
            className={styles.link}
          >
            {value.cta}
            <ExternalLinkIcon aria-hidden="true" />
          </Button>
        </Reveal>
      ))}
    </div>
  );
}
