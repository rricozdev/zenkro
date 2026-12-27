import { site } from "@/data/site";
import { getPublishedPosts } from "@/lib/blog";

export default function sitemap() {
  const posts = getPublishedPosts();
  const latestPostDate = posts[0]?.updatedAt || posts[0]?.date;

  const blogEntries = posts.map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: post.updatedAt || post.date,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    {
      url: `${site.url}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/nosotros`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${site.url}/proyectos`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/contacto`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/automatizacion`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/blog`,
      ...(latestPostDate ? { lastModified: latestPostDate } : {}),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...blogEntries,
  ];
}
