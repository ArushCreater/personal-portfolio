"use client";

import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { PostMeta } from "@/lib/posts";

interface BlogExplorerProps {
  posts: PostMeta[];
  tags: string[];
}

function formatDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00`);
  return date.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function BlogExplorer({ posts, tags }: BlogExplorerProps) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag =
        activeTag === "All" || post.tags.includes(activeTag);
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    });
  }, [posts, query, activeTag]);

  const featured =
    activeTag === "All" && !query.trim()
      ? posts.find((post) => post.featured) ?? posts[0]
      : null;

  return (
    <div className="space-y-12">
      {/* Search + Tag controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-ink-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search field notes by title, topic, or tag..."
            className="ff-input ff-input-search"
            aria-label="Search blog posts"
          />
        </div>
        <div className="md:col-span-7 flex flex-wrap items-center gap-2 md:justify-end">
          <button
            type="button"
            className="ff-chip"
            data-active={activeTag === "All"}
            onClick={() => setActiveTag("All")}
          >
            All ({posts.length})
          </button>
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              className="ff-chip"
              data-active={activeTag === tag}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Featured post */}
      {featured && (
        <Link
          href={`/blog/${featured.slug}`}
          className="group block border border-line bg-raised p-7 sm:p-10 transition-colors hover:border-line-strong"
        >
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.08em] text-ink-3 mb-4">
            <span className="inline-flex items-center gap-2 text-ember-deep">
              <span className="w-1.5 h-1.5 rounded-full bg-ember" />
              Featured note
            </span>
            <span>·</span>
            <span>{formatDate(featured.date)}</span>
            <span>·</span>
            <span>{featured.readingTime} min read</span>
          </div>
          <h2 className="font-voice text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.08] tracking-[-0.025em] text-ink group-hover:text-ember-deep transition-colors">
            {featured.title}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.65] text-ink-2 max-w-[680px]">
            {featured.summary}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {featured.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] px-2 py-0.5 border border-line bg-sunken/70 text-ink-2 rounded-[2px]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink">
              Read essay
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      )}

      {/* Chronological hairline index */}
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-line-strong">
          <span className="label text-ink-3">Index</span>
          <span className="font-mono text-[12px] text-ink-3">
            {filtered.length} {filtered.length === 1 ? "article" : "articles"}
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center border-b border-line">
            <p className="text-[15.5px] text-ink-2">
              No notes match that filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveTag("All");
              }}
              className="mt-4 link-quiet text-[14px] font-medium text-ink"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div>
            {filtered.map((post, idx) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-4 py-7 border-b border-line transition-colors hover:bg-sunken/40 px-2 -mx-2"
              >
                <div className="md:col-span-3 flex md:flex-col gap-3 md:gap-1 font-mono text-[12px] text-ink-3 pt-1">
                  <span>{formatDate(post.date)}</span>
                  <span className="text-ink-4">
                    {String(idx + 1).padStart(2, "0")} · {post.readingTime} min read
                  </span>
                </div>
                <div className="md:col-span-7 space-y-2">
                  <h3 className="font-voice text-[24px] sm:text-[26px] leading-[1.16] tracking-[-0.02em] text-ink group-hover:text-ember-deep transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-ink-2">
                    {post.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2 py-0.5 border border-line bg-raised text-ink-3 rounded-[2px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-2 flex md:justify-end items-start pt-1.5">
                  <span className="inline-flex items-center gap-1 text-[13.5px] font-medium text-ink-2 group-hover:text-ink">
                    Read
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
