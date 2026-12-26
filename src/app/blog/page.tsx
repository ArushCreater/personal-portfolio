import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PixelField from "@/components/PixelField";
import BlogExplorer from "@/components/BlogExplorer";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog | Writing & Notes",
  description:
    "Notes by Arushdeep Singh on production AI, ML evaluation, home-lab hardware, and building AfterStrike.",
};

export const revalidate = 60;

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  return (
    <>
      <PixelField />
      <Navbar over="letter" />
      <main className="home">
        <BlogExplorer posts={posts} />
      </main>
      <Footer />
    </>
  );
}
