import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { formatPostDate } from "@/lib/blog";
import BlogCover from "./BlogCover";
import styles from "./Blog.module.css";

export default function FeaturedPost({ post }) {
  return (
    <article className={styles.featured}>
      <Link
        href={`/blog/${post.slug}`}
        className={styles.featuredCoverLink}
        aria-label={`Leer ${post.title}`}
        tabIndex={-1}
      >
        <BlogCover
          post={post}
          priority
          sizes="(max-width: 900px) 100vw, 58vw"
          className={styles.featuredCover}
        />
      </Link>

      <div className={styles.featuredBody}>
        <div className={styles.featuredMeta}>
          <span className={styles.category}>{post.category}</span>
          <span className={styles.metaDot} aria-hidden="true" />
          <span className={styles.featuredNumber}>01</span>
        </div>

        <h2 className={styles.featuredTitle}>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>

        <p className={styles.featuredDescription}>{post.description}</p>

        <div className={styles.featuredFooter}>
          <div className={styles.meta}>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime} min de lectura</span>
          </div>

          <Link
            href={`/blog/${post.slug}`}
            className={styles.readLink}
            aria-label={`Leer artículo: ${post.title}`}
          >
            Leer artículo
            <ArrowUpRightIcon aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
