"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { sceneVars } from "@/field/palettes";
import type { PostMeta } from "@/lib/posts";
import { showGlyph } from "./PixelField";

const SEARCH_FROM = 8; // a search box over a handful of posts is just clutter

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });

/** Every post, newest first. Pointing at one redraws the pixels as its drawing. */
export default function BlogExplorer({ posts }: { posts: PostMeta[] }) {
  const [query, setQuery] = useState("");
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => !q || [p.title, p.summary, ...p.tags].some((t) => t.toLowerCase().includes(q)));
  }, [posts, query]);

  return (
    <section
      aria-label="Writing"
      data-scene="letter"
      data-glyph={posts[0]?.drawing}
      data-theme="dark"
      className="writing"
      style={sceneVars("letter")}
    >
      <h1>Writing</h1>
      <div className="writing-stage"><div data-stage /></div>
      <div className="writing-list">
        {posts.length >= SEARCH_FROM && (
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts"
            aria-label="Search posts"
          />
        )}
        <ul>
          {shown.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/blog/${p.slug}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && showGlyph(p.drawing)}
                onFocus={() => showGlyph(p.drawing)}
              >
                <h2>{p.title}</h2>
                <p>{p.summary}</p>
                <p className="post-meta">
                  <time dateTime={p.date}>{formatDate(p.date)}</time>, {p.readingTime} minute read
                </p>
              </Link>
            </li>
          ))}
        </ul>
        {shown.length === 0 && <p>{posts.length ? `Nothing matches “${query}”.` : "Nothing published yet."}</p>}
      </div>
    </section>
  );
}
