import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { renderMarkdown, type RenderedHeading } from "./markdown";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  eyebrow: string;
  featured: boolean;
  draft: boolean;
  readingTime: number;
}

export interface Post extends PostMeta {
  html: string;
  headings: RenderedHeading[];
}

function listPostFiles(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter(
      (file) =>
        (file.endsWith(".mdx") || file.endsWith(".md")) && !file.startsWith("_")
    );
}

function estimateReadingTime(content: string): number {
  const words = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`~\[\]()]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

function parseMeta(fileName: string): PostMeta {
  const slug = fileName.replace(/\.(mdx|md)$/, "");
  const fullPath = path.join(POSTS_DIR, fileName);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: typeof data.title === "string" ? data.title : slug,
    date:
      typeof data.date === "string"
        ? data.date
        : data.date instanceof Date
        ? data.date.toISOString().slice(0, 10)
        : "2026-01-01",
    summary: typeof data.summary === "string" ? data.summary : "",
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    eyebrow:
      typeof data.eyebrow === "string" ? data.eyebrow : "FIELD NOTE",
    featured: Boolean(data.featured),
    draft: Boolean(data.draft),
    readingTime: estimateReadingTime(content),
  };
}

export function getAllPosts(includeDrafts = false): PostMeta[] {
  return listPostFiles()
    .map(parseMeta)
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getAllTags(): string[] {
  const counts = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tag]) => tag);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const candidates = [`${slug}.mdx`, `${slug}.md`];
  const fileName = candidates.find((name) =>
    fs.existsSync(path.join(POSTS_DIR, name))
  );
  if (!fileName) return null;

  const fullPath = path.join(POSTS_DIR, fileName);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const { html, headings } = await renderMarkdown(content);

  return {
    slug,
    title: typeof data.title === "string" ? data.title : slug,
    date:
      typeof data.date === "string"
        ? data.date
        : data.date instanceof Date
        ? data.date.toISOString().slice(0, 10)
        : "2026-01-01",
    summary: typeof data.summary === "string" ? data.summary : "",
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    eyebrow:
      typeof data.eyebrow === "string" ? data.eyebrow : "FIELD NOTE",
    featured: Boolean(data.featured),
    draft: Boolean(data.draft),
    readingTime: estimateReadingTime(content),
    html,
    headings,
  };
}

export function getAdjacentPosts(slug: string): {
  prev: PostMeta | null;
  next: PostMeta | null;
} {
  const posts = getAllPosts();
  const idx = posts.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: posts[idx + 1] ?? null,
    next: posts[idx - 1] ?? null,
  };
}
