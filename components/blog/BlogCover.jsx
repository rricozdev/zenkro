import Image from "next/image";
import styles from "./Blog.module.css";

export default function BlogCover({
  post,
  priority = false,
  sizes = "(max-width: 900px) 100vw, 50vw",
  className = "",
}) {
  if (post.coverImage) {
    return (
      <div className={`${styles.cover} ${className}`}>
        <Image
          src={post.coverImage}
          alt={post.coverImageAlt}
          width={1600}
          height={900}
          sizes={sizes}
          priority={priority}
          className={styles.coverImage}
        />
      </div>
    );
  }

  return (
    <div
      className={`${styles.cover} ${styles.coverFallback} ${className}`}
      aria-hidden="true"
    >
      <span className={styles.fallbackLabel}>{post.category}</span>
      <span className={styles.fallbackMark}>Z</span>
    </div>
  );
}
