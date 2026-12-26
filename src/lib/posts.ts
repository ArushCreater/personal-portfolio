import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import { GLYPHS } from "@/field/formations";
import { renderMarkdown, type RenderedHeading } from "./markdown";
import { fromObsidian, slugify } from "./obsidian";
import { readVault } from "./vault";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  featured: boolean;
  draft: boolean;
  readingTime: number;
  /** What the pixels draw: a named drawing, or "letter:X" for a framed initial */
  drawing: string;
}

export interface Post extends PostMeta {
  html: string;
  headings: RenderedHeading[];
}

interface Source extends PostMeta {
  body: string;
  images: string[];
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

/** First real paragraph as plain words, for posts without a summary. */
function firstParagraph(body: string): string {
  const text = body
    .replace(/```[\s\S]*?```/g, "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .find((p) => p && !/^([#>|!-]|\d+\.|\* )/.test(p));
  if (!text) return "";
  const plain = text.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "").replace(/\s+/g, " ");
  return plain.length <= 200 ? plain : `${plain.slice(0, 200).replace(/\s+\S*$/, "")}…`;
}

const asDate = (v: unknown, fallback: string) => {
  const s = v instanceof Date ? v.toISOString() : typeof v === "string" ? v.trim() : "";
  return /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(0, 10) : fallback;
};

const asTags = (v: unknown) =>
  (Array.isArray(v) ? v : typeof v === "string" ? v.split(/[,\s]+/) : [])
    .map((t) => String(t).replace(/^#/, "").trim())
    .filter(Boolean);

interface Raw {
  file: string;
  raw: string;
  modified: string;
}

function parse({ file, raw, modified }: Raw, links: Map<string, string>): Source | null {
  const name = path.basename(file).replace(/\.mdx?$/i, "");
  try {
    // The empty options stop gray-matter caching, which would hide a parse error the second time.
    const { data, content } = matter(raw, {});
    const { body, images } = fromObsidian(content, links);
    const title = typeof data.title === "string" && data.title.trim() ? data.title.trim() : name;
    // Obsidian notes often repeat their title as the first heading
    const lead = body.trimStart().match(/^# +(.+)\n?/);
    const text = lead && slugify(lead[1]) === slugify(title) ? body.trimStart().slice(lead[0].length) : body;
    return {
      slug: slugify(name),
      title,
      date: asDate(data.date, modified),
      summary: typeof data.summary === "string" && data.summary ? data.summary : firstParagraph(text),
      tags: asTags(data.tags),
      featured: data.featured === true,
      draft: Boolean(data.draft) && data.draft !== "false",
      readingTime: estimateReadingTime(text),
      drawing:
        typeof data.drawing === "string" && Object.hasOwn(GLYPHS, data.drawing)
          ? data.drawing
          : `letter:${(slugify(title)[0] ?? "a").toUpperCase()}`,
      body: text,
      images,
    };
  } catch (e) {
    // Bad frontmatter could be hiding "draft: true", so the note stays off the site.
    console.warn(`Skipping ${file}:`, e instanceof Error ? e.message : e);
    return null;
  }
}

/** Published posts from this repo and from the Obsidian vault. A vault note wins over a repo post of the same name. */
const getSources = cache(async (): Promise<Source[]> => {
  const local: Raw[] = fs.existsSync(POSTS_DIR)
    ? fs
        .readdirSync(POSTS_DIR)
        .filter((f) => /\.mdx?$/.test(f) && !f.startsWith("_"))
        .map((file) => ({ file, raw: fs.readFileSync(path.join(POSTS_DIR, file), "utf8"), modified: "2026-01-01" }))
    : [];
  const { notes } = await readVault();
  const all = [...local, ...notes.map((n) => ({ file: n.path, raw: n.raw, modified: n.modified }))];

  const collect = (links: Map<string, string>) => {
    const bySlug = new Map<string, Source>();
    for (const r of all) {
      const post = parse(r, links);
      if (post?.slug) bySlug.set(post.slug, post);
    }
    return [...bySlug.values()].filter((p) => !p.draft);
  };
  // Two passes: links can only point at posts we already know are public.
  const links = new Map(collect(new Map()).flatMap((p) => [[p.title.toLowerCase(), p.slug], [p.slug, p.slug]]));
  for (const r of all) {
    const name = path.basename(r.file).replace(/\.mdx?$/i, "").toLowerCase();
    const slug = links.get(slugify(name));
    if (slug) links.set(name, slug);
  }
  return collect(links).sort((a, b) => b.date.localeCompare(a.date));
});

const toMeta = ({ body: _b, images: _i, ...meta }: Source): PostMeta => meta;

export async function getAllPosts(): Promise<PostMeta[]> {
  return (await getSources()).map(toMeta);
}

/** Whether a published post shows this picture. Nothing else in the vault may be served. */
export async function isPublishedImage(name: string): Promise<boolean> {
  return (await getSources()).some((p) => p.images.includes(name));
}

export async function getAllTags(): Promise<string[]> {
  const counts = new Map<string, number>();
  for (const post of await getAllPosts()) for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tag]) => tag);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const source = (await getSources()).find((p) => p.slug === slug);
  if (!source) return null;
  return { ...toMeta(source), ...(await renderMarkdown(source.body)) };
}

export async function getAdjacentPosts(slug: string): Promise<{ prev: PostMeta | null; next: PostMeta | null }> {
  const posts = await getAllPosts();
  const idx = posts.findIndex((p) => p.slug === slug);
  return idx === -1 ? { prev: null, next: null } : { prev: posts[idx + 1] ?? null, next: posts[idx - 1] ?? null };
}
