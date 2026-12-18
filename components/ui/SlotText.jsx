import styles from "./SlotText.module.css";

export default function SlotText({ text, className = "" }) {
  return (
    <span className={`${styles.slot} ${className}`}>
      {Array.from(text).map((char, index) => (
        <span
          key={`${char}-${index}`}
          className={styles.char}
          style={{ "--i": index }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}
