import { isPublishedImage } from "@/lib/posts";
import { isImage, readImage } from "@/lib/vault";

const TYPES: Record<string, string> = {
  png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", avif: "image/avif",
};

/** Pictures used by published posts. The bucket stays private, so anything else is a 404. */
export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const raw = (await params).name;
  let name = raw;
  try { name = decodeURIComponent(raw); } catch { /* already decoded */ }
  if (!isImage(name) || name.includes("/") || !(await isPublishedImage(name))) return new Response("Not found", { status: 404 });
  try {
    const bytes = await readImage(name);
    if (!bytes) return new Response("Not found", { status: 404 });
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": TYPES[name.split(".").pop()!.toLowerCase()],
        "Cache-Control": "public, max-age=300, s-maxage=3600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (e) {
    console.warn(`Image ${name}:`, e instanceof Error ? e.name : e);
    return new Response("Not found", { status: 404 });
  }
}
