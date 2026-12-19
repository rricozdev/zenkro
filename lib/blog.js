import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const WORDS_PER_MINUTE = 200;

function readPostFiles() {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  return fs
    .readdirSync(BLOG_DIR)
    .filter((fileName) => /\.(md|mdx)$/.test(fileName));
}

function toDateString(value) {
  if (!value) return undefined;

  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;

  return date.toISOString();
}

function calculateReadingTime(content) {
  const words = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`~\-[\]()]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

function normalizeTags(tags) {
  if (Array.isArray(tags)) {
    return tags.map((tag) => String(tag).trim()).filter(Boolean);
  }

  if (typeof tags === "string") {
    return tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }

  return [];
}

function parsePostFile(fileName) {
  const filePath = path.join(BLOG_DIR, fileName);
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const fileSlug = fileName.replace(/\.(md|mdx)$/, "");
  const slug = String(data.slug || fileSlug).trim();
  const title = String(data.title || "").trim();
  const description = String(data.description || "").trim();
  const date = toDateString(data.date);

  if (!slug || !title || !description || !date) {
    throw new Error(
      `El artículo "${fileName}" requiere title, description y date válidos.`
    );
  }

  const author = String(data.author || "Equipo Zenkro").trim();
  const category = String(data.category || "Tecnología para empresas").trim();
  const updatedAt = toDateString(data.updatedAt);

  return {
    slug,
    title,
    description,
    date,
    updatedAt,
    author,
    category,
    tags: normalizeTags(data.tags),
    coverImage: data.coverImage ? String(data.coverImage) : undefined,
    coverImageAlt: data.coverImageAlt
      ? String(data.coverImageAlt)
      : `${title} — portada del artículo`,
    published: data.published !== false,
    readingTime: calculateReadingTime(content),
    content,
  };
}

function sortPosts(posts) {
  return [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getAllPosts({ includeUnpublished = false } = {}) {
  return sortPosts(
    readPostFiles()
      .map(parsePostFile)
      .filter((post) => includeUnpublished || post.published)
  );
}

export function getPublishedPosts() {
  return getAllPosts();
}

export function getPostBySlug(slug) {
  return (
    getPublishedPosts().find((post) => post.slug === String(slug)) || null
  );
}

export function getRelatedPosts(post, limit = 2) {
  if (!post) return [];

  const postTags = new Set(post.tags.map((tag) => tag.toLowerCase()));

  return getPublishedPosts()
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => {
      const sharedTags = candidate.tags.filter((tag) =>
        postTags.has(tag.toLowerCase())
      ).length;
      const sameCategory = candidate.category === post.category ? 1 : 0;

      return {
        post: candidate,
        score: sharedTags * 2 + sameCategory,
      };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ post: candidate }) => candidate);
}

export async function renderMarkdown(content) {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeHighlight, { detect: false })
    .use(rehypeStringify)
    .process(content);

  return String(file);
}

export function formatPostDate(dateString) {
  return new Intl.DateTimeFormat("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(dateString));
}
