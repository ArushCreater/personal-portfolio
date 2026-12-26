import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  CodeCopyHydrator,
  CopyLinkButton,
  TableOfContents,
} from "@/components/BlogReaderEnhancements";
import PixelField from "@/components/PixelField";
import { sceneVars } from "@/field/palettes";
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

export const revalidate = 60;

export async function generateStaticParams() {
  return (await getAllPosts()).map((post) => ({ slug: post.slug }));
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

  const { prev, next } = await getAdjacentPosts(slug);

  return (
    <>
      <PixelField />
      <CodeCopyHydrator />
      <Navbar over="letter" />
      <main className="home">
        <header
          data-scene="letter"
          data-glyph={post.drawing}
          data-theme="dark"
          className="post-top"
          style={sceneVars("letter")}
        >
          <div data-stage className="post-stage" />
          <div className="post-head">
            <h1>{post.title}</h1>
            <p>{post.summary}</p>
            <p className="post-meta">
              <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readingTime} minute read
            </p>
          </div>
        </header>

        <section data-scene="dust" data-theme="light" className="post-body" style={sceneVars("dust")}>
          <article className="blog-prose" dangerouslySetInnerHTML={{ __html: post.html }} />
          <TableOfContents headings={post.headings} />
          <div className="post-end">
            <CopyLinkButton />
            {(next || prev) && (
              <nav aria-label="More posts">
                <h2>Keep reading</h2>
                <ul className="posts">
                  {[next, prev].filter((p) => p !== null).map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`}>
                        <span>{p.title}</span>
                        <time dateTime={p.date}>{formatDate(p.date)}</time>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
