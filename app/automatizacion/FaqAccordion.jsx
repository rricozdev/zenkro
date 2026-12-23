"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import styles from "./Automatizacion.module.css";

export default function FaqAccordion({ items }) {
  const [openItems, setOpenItems] = useState(() => new Set());

  const toggleItem = (index) => {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <div className={styles.faqList}>
      {items.map((faq, index) => {
        const isOpen = openItems.has(index);
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <Reveal
            key={faq.question}
            className={styles.faqEntry}
            delay={index * 0.04}
            distance={10}
          >
            <div
              className={`${styles.faqItem} ${
                isOpen ? styles.faqItemOpen : ""
              }`}
            >
              <h3 className={styles.faqHeading}>
                <button
                  type="button"
                  id={buttonId}
                  className={styles.faqQuestion}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(index)}
                >
                  <span>{faq.question}</span>
                  <span className={styles.faqIcon} aria-hidden="true" />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={styles.faqPanel}
              >
                <div className={styles.faqPanelInner}>
                  <p className={styles.faqAnswer}>{faq.answer}</p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
