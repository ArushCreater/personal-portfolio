import type { Metadata } from "next";
import Link from "next/link";
import { Rss } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogExplorer from "@/components/BlogExplorer";
import { getAllPosts, getAllTags } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog | Writing & Notes",
  description:
    "Notes by Arushdeep Singh on production AI, ML evaluation, home-lab hardware, and building AfterStrike.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Navbar />

      <main
        data-theme="light"
        className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-24 sm:pt-28 pb-20"
      >
        <header className="pb-12 border-b border-line flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <p className="label text-ember-deep">Blog</p>
            <h1 className="page-title text-ink">Writing</h1>
            <p className="text-[16.5px] leading-[1.62] text-ink-2 max-w-[580px]">
              Notes on production AI, machine learning evaluation, home-lab
              hardware, and what I’m learning while building AfterStrike.
            </p>
          </div>
          <Link
            href="/rss.xml"
            className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.06em] px-3 py-2 border border-line-strong rounded-[2px] text-ink-2 hover:text-ink hover:border-ink transition-colors self-start md:self-auto"
          >
            <Rss className="w-3.5 h-3.5" />
            <span>RSS Feed</span>
          </Link>
        </header>

        <div className="pt-12">
          <BlogExplorer posts={posts} tags={tags} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
