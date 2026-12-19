import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PostCard from "@/components/blog/PostCard";
import { site } from "@/data/site";
import {
  formatPostDate,
  getPostBySlug,
  getPublishedPosts,
  getRelatedPosts,
  renderMarkdown,
} from "@/lib/blog";
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  buildOrganizationNode,
  buildWebSiteNode,
} from "@/lib/schema";
import styles from "./BlogPost.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const articleUrl = `/blog/${post.slug}`;
  const title = `${post.seoTitle || post.title} | Zenkro`;
  const ogImage = post.coverImage
    ? {
        url: post.coverImage,
        width: 1600,
        height: 900,
        alt: post.coverImageAlt,
      }
    : {
        url: "/bg.webp",
        width: 1672,
        height: 941,
        alt: "Zenkro",
      };

  return {
    title,
    description: post.description,
    authors: [{ name: post.author }],
    keywords: post.tags,
    alternates: { canonical: articleUrl },
    openGraph: {
      url: articleUrl,
      title,
      description: post.description,
      locale: "es_ES",
      type: "article",
      siteName: "Zenkro",
      publishedTime: post.date,
      modifiedTime: post.updatedAt || post.date,
      authors: [post.author],
      section: post.category,
      tags: post.tags,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

function buildStructuredData(post) {
  const siteUrl = site.url;
  const articleUrl = `${siteUrl}/blog/${post.slug}`;
  const blogUrl = `${siteUrl}/blog`;
  const imageUrl = post.coverImage
    ? `${siteUrl}${post.coverImage}`
    : `${siteUrl}/bg.webp`;

  const article = {
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updatedAt || post.date,
    inLanguage: "es",
    articleSection: post.category,
    keywords: post.tags.join(", "),
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    isPartOf: { "@id": WEBSITE_ID },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    image: [imageUrl],
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: blogUrl,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: articleUrl,
      },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      buildWebSiteNode(),
      article,
      breadcrumb,
    ],
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const html = await renderMarkdown(post.content);
  const relatedPosts = getRelatedPosts(post);
  const jsonLd = JSON.stringify(buildStructuredData(post)).replace(
    /</g,
    "\\u003c"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <Navbar />
      <main id="contenido" tabIndex={-1} className={styles.main}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Ruta de navegación">
            <ol>
              <li>
                <Link href="/">Inicio</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{post.title}</li>
            </ol>
          </nav>

          <article>
            <header className={styles.header}>
              <div className={styles.headerMeta}>
                <span className={styles.category}>{post.category}</span>
                <span className={styles.readingTime}>
                  {post.readingTime} min de lectura
                </span>
              </div>

              <h1 className={styles.title}>{post.title}</h1>
              <p className={styles.description}>{post.description}</p>

              <div className={styles.byline}>
                <div className={styles.bylineItem}>
                  <span className={styles.bylineLabel}>Autor</span>
                  <span className={styles.bylineValue}>{post.author}</span>
                </div>
                <div className={styles.bylineItem}>
                  <span className={styles.bylineLabel}>Publicado</span>
                  <time className={styles.bylineValue} dateTime={post.date}>
                    {formatPostDate(post.date)}
                  </time>
                </div>
                {post.updatedAt && (
                  <div className={styles.bylineItem}>
                    <span className={styles.bylineLabel}>Actualizado</span>
                    <time
                      className={styles.bylineValue}
                      dateTime={post.updatedAt}
                    >
                      {formatPostDate(post.updatedAt)}
                    </time>
                  </div>
                )}
              </div>
            </header>

            {post.coverImage && (
              <figure className={styles.cover}>
                <Image
                  src={post.coverImage}
                  alt={post.coverImageAlt}
                  width={1600}
                  height={900}
                  priority
                  sizes="(max-width: 1200px) 100vw, 1120px"
                  className={styles.coverImage}
                />
              </figure>
            )}

            <div className={styles.articleLayout}>
              <aside className={styles.aside} aria-label="Detalles del artículo">
                <div className={styles.asideBlock}>
                  <span className={styles.asideLabel}>Categoría</span>
                  <span className={styles.asideValue}>{post.category}</span>
                </div>

                {post.tags.length > 0 && (
                  <div className={styles.asideBlock}>
                    <span className={styles.asideLabel}>Temas</span>
                    <ul className={styles.tags}>
                      {post.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <Link href="/blog" className={styles.asideBack}>
                  <ArrowLeftIcon aria-hidden="true" />
                  Volver al blog
                </Link>
              </aside>

              <div
                className={styles.prose}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </div>
          </article>

          <div className={styles.articleFooter}>
            <Link href="/blog" className={styles.backLink}>
              <ArrowLeftIcon aria-hidden="true" />
              Todos los artículos
            </Link>
          </div>

          {relatedPosts.length > 0 && (
            <section
              className={styles.related}
              aria-labelledby="related-title"
            >
              <div className={styles.relatedHead}>
                <h2 id="related-title" className={styles.relatedTitle}>
                  Artículos relacionados
                </h2>
                <Link href="/blog" className={styles.relatedLink}>
                  Ver todos
                </Link>
              </div>
              <div className={styles.relatedGrid}>
                {relatedPosts.map((related, index) => (
                  <PostCard
                    key={related.slug}
                    post={related}
                    index={index}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
