import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  CodeCopyHydrator,
  CopyLinkButton,
  ReadingProgressBar,
  TableOfContents,
} from "@/components/BlogReaderEnhancements";
import { PROFILE } from "@/data/portfolio";
import { getAdjacentPosts, getAllPosts, getPostBySlug } from "@/lib/posts";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function formatDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00`);
  return date.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const { prev, next } = getAdjacentPosts(slug);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <ReadingProgressBar />
      <CodeCopyHydrator />
      <Navbar />

      <main
        data-theme="light"
        className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-24 sm:pt-28 pb-20"
      >
        {/* Article header */}
        <header className="pb-12 border-b border-line">
          <div className="max-w-[780px]">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.06em] text-ink-3 hover:text-ink transition-colors mb-8"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All posts</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.08em] text-ink-3 mb-4">
              <span className="text-ember-deep">{post.eyebrow}</span>
              <span>·</span>
              <span>{formatDate(post.date)}</span>
              <span>·</span>
              <span>{post.readingTime} min read</span>
            </div>

            <h1 className="page-title text-ink">{post.title}</h1>

            <p className="mt-5 text-[18px] leading-[1.6] text-ink-2 max-w-[680px]">
              {post.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] px-2 py-0.5 rounded-[2px] border border-line bg-raised text-ink-2"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <CopyLinkButton />
            </div>
          </div>
        </header>

        {/* Article body + sticky ToC */}
        <div className="pt-12 sm:pt-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <article
              className="lg:col-span-8 max-w-[700px] blog-prose"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />
            <div className="lg:col-span-4">
              <TableOfContents headings={post.headings} />
            </div>
          </div>

          {/* Author card */}
          <div className="mt-16 pt-10 border-t border-line max-w-[700px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="label text-ink-3 mb-1">Written by</p>
                <p className="text-[17px] font-medium text-ink">
                  {PROFILE.name}
                </p>
                <p className="text-[14px] text-ink-2 mt-0.5">
                  AI Engineer · ASIC · Bower Labs · AfterStrike (side project)
                </p>
              </div>
              <Link
                href="/#journey"
                className="link-quiet text-[14px] font-medium text-ink shrink-0"
              >
                Read my journey
              </Link>
            </div>
          </div>

          {/* Prev / Next navigation */}
          {(prev || next) && (
            <nav
              aria-label="Adjacent posts"
              className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-px border border-line bg-line"
            >
              <div className="bg-bg p-6">
                {prev ? (
                  <Link href={`/blog/${prev.slug}`} className="group block">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">
                      <ArrowLeft className="w-3 h-3" />
                      Older post
                    </span>
                    <p className="mt-2 font-voice text-[21px] leading-snug text-ink group-hover:text-ember-deep transition-colors">
                      {prev.title}
                    </p>
                  </Link>
                ) : (
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-4">
                    End of archive
                  </span>
                )}
              </div>
              <div className="bg-bg p-6 sm:text-right">
                {next ? (
                  <Link href={`/blog/${next.slug}`} className="group block">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">
                      Newer post
                      <ArrowRight className="w-3 h-3" />
                    </span>
                    <p className="mt-2 font-voice text-[21px] leading-snug text-ink group-hover:text-ember-deep transition-colors">
                      {next.title}
                    </p>
                  </Link>
                ) : (
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-4">
                    Latest post
                  </span>
                )}
              </div>
            </nav>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
