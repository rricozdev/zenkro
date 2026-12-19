import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { formatPostDate } from "@/lib/blog";
import BlogCover from "./BlogCover";
import styles from "./Blog.module.css";

export default function PostCard({ post, index }) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className={styles.card}>
      <Link
        href={`/blog/${post.slug}`}
        className={styles.cardCoverLink}
        aria-label={`Leer ${post.title}`}
        tabIndex={-1}
      >
        <BlogCover
          post={post}
          sizes="(max-width: 760px) 100vw, 44vw"
          className={styles.cardCover}
        />
      </Link>

      <div className={styles.cardMeta}>
        <span className={styles.category}>{post.category}</span>
        <span className={styles.cardIndex}>{number}</span>
      </div>

      <h3 className={styles.cardTitle}>
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h3>

      <p className={styles.cardDescription}>{post.description}</p>

      <div className={styles.cardFooter}>
        <div className={styles.meta}>
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime} min</span>
        </div>
        <span className={styles.cardArrow} aria-hidden="true">
          <ArrowUpRightIcon />
        </span>
      </div>
    </article>
  );
}
