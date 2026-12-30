import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FeaturedPost from "@/components/blog/FeaturedPost";
import PostCard from "@/components/blog/PostCard";
import BlogCarousel from "@/components/blog/BlogCarousel";
import Reveal from "@/components/ui/Reveal";
import { blogCategories } from "@/data/blog";
import { site } from "@/data/site";
import { formatPostDate, getPublishedPosts } from "@/lib/blog";
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  buildOrganizationNode,
  buildWebSiteNode,
} from "@/lib/schema";
import styles from "./BlogIndex.module.css";

const title = "Blog de Zenkro | Ingeniería de software, IA y tecnología";
const description =
  "Artículos sobre ingeniería de software, inteligencia artificial y transformación digital, con criterio técnico y orientación práctica para empresas.";
const ogImage = {
  url: "/og.webp",
  width: 1200,
  height: 630,
  type: "image/webp",
  alt: "Blog de Zenkro",
};

export const metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: {
    url: "/blog",
    title,
    description,
    locale: "es_ES",
    type: "website",
    siteName: "Zenkro",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

function buildStructuredData(posts) {
  const siteUrl = site.url;
  const blogUrl = `${siteUrl}/blog`;

  const blog = {
    "@type": "Blog",
    "@id": `${blogUrl}#blog`,
    name: "Blog de Zenkro",
    description,
    url: blogUrl,
    inLanguage: "es",
    publisher: { "@id": ORGANIZATION_ID },
    isPartOf: { "@id": WEBSITE_ID },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
      url: `${blogUrl}/${post.slug}`,
      author: { "@id": ORGANIZATION_ID },
      publisher: { "@id": ORGANIZATION_ID },
    })),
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
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      buildWebSiteNode(),
      blog,
      breadcrumb,
    ],
  };
}

export default function BlogPage() {
  const posts = getPublishedPosts();
  const [featured, ...rest] = posts;
  const jsonLd = JSON.stringify(buildStructuredData(posts)).replace(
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
        <header className={styles.hero}>
          <div className={`container ${styles.inner}`}>
            <Reveal className={styles.heroTop} distance={8}>
              <p className={styles.kicker}>Zenkro / Cuaderno de trabajo</p>
              <p className={styles.kickerMeta}>
                Software · IA · Operación digital
              </p>
            </Reveal>

            <Reveal className={styles.heroGrid} delay={0.05} distance={14}>
              <h1 className={styles.title}>Blog</h1>
              <div className={styles.heroIntro}>
                <p>
                  Publicamos sobre ingeniería de software, inteligencia
                  artificial, tecnología y transformación digital. Criterios,
                  límites y decisiones para llevar a la operación de una
                  empresa, sin titulares vacíos.
                </p>
              </div>
            </Reveal>

            <Reveal className={styles.categories} delay={0.1} distance={10}>
              <h2 className={styles.categoriesTitle}>Categorías</h2>
              <div className={styles.marquee}>
                <div className={styles.marqueeTrack}>
                  {[false, true].map((duplicate) => (
                    <ul
                      key={duplicate ? "duplicate" : "original"}
                      className={styles.categoryList}
                      aria-hidden={duplicate ? "true" : undefined}
                    >
                      {blogCategories.map((category, index) => (
                        <li key={category.slug} className={styles.categoryItem}>
                          <span className={styles.categoryIndex}>
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {category.name}
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </header>

        {posts.length === 0 ? (
          <section className={styles.empty} aria-labelledby="empty-title">
            <div className={`container ${styles.inner}`}>
              <h2 id="empty-title" className={styles.emptyTitle}>
                Todavía estamos escribiendo.
              </h2>
              <p className={styles.emptyText}>
                Pronto publicaremos notas sobre ingeniería, automatización e
                inteligencia artificial aplicada.
              </p>
            </div>
          </section>
        ) : (
          <>
            <section
              className={styles.featuredSection}
              aria-labelledby="featured-title"
            >
              <div className={`container ${styles.inner}`}>
                <Reveal className={styles.sectionHead} distance={10}>
                  <h2 id="featured-title" className={styles.sectionTitle}>
                    01 / Destacado
                  </h2>
                  <p className={styles.sectionNote}>Lectura principal</p>
                </Reveal>
                <Reveal delay={0.06} distance={16}>
                  <FeaturedPost post={featured} />
                </Reveal>
              </div>
            </section>

            <section
              className={styles.listing}
              aria-labelledby="publicaciones-title"
            >
              <div className={`container ${styles.inner}`}>
                <div className={styles.listingLayout}>
                  <div className={styles.listingMain}>
                    <Reveal className={styles.sectionHead} distance={10}>
                      <h2
                        id="publicaciones-title"
                        className={styles.sectionTitle}
                      >
                        02 / Publicaciones
                      </h2>
                      <p className={styles.sectionNote}>
                        {posts.length}{" "}
                        {posts.length === 1 ? "artículo" : "artículos"}
                      </p>
                    </Reveal>
                    {rest.length > 0 && (
                      <Reveal delay={0.06} distance={14}>
                        <BlogCarousel
                          label="Publicaciones del blog"
                          slides={rest.map((post, index) => ({
                            key: post.slug,
                            node: (
                              <PostCard
                                post={{
                                  slug: post.slug,
                                  title: post.title,
                                  description: post.description,
                                  category: post.category,
                                  coverImage: post.coverImage,
                                  coverImageAlt: post.coverImageAlt,
                                  date: post.date,
                                  readingTime: post.readingTime,
                                }}
                                index={index + 1}
                              />
                            ),
                          }))}
                        />
                      </Reveal>
                    )}
                  </div>

                  <aside
                    className={styles.indexAside}
                    aria-labelledby="indice-title"
                  >
                    <Reveal delay={0.08} distance={12}>
                      <div className={styles.indexHead}>
                        <h2 id="indice-title" className={styles.sectionTitle}>
                          Índice de artículos
                        </h2>
                        <p className={styles.sectionNote}>
                          {posts.length}{" "}
                          {posts.length === 1 ? "artículo" : "artículos"}
                        </p>
                      </div>
                      <ol className={styles.indexList}>
                        {posts.map((post, index) => (
                          <li key={post.slug} className={styles.indexItem}>
                            <span className={styles.indexNumber}>
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <div className={styles.indexBody}>
                              <Link
                                href={`/blog/${post.slug}`}
                                className={styles.indexTitle}
                              >
                                {post.title}
                              </Link>
                              <p className={styles.indexMeta}>
                                <time dateTime={post.date}>
                                  {formatPostDate(post.date)}
                                </time>
                                <span aria-hidden="true"> · </span>
                                {post.readingTime} min
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </Reveal>
                  </aside>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
