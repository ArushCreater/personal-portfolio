import { GetObjectCommand, ListObjectsV2Command, S3Client } from "@aws-sdk/client-s3";
import { awsCredentialsProvider } from "@vercel/oidc-aws-credentials-provider";
import { unstable_cache } from "next/cache";

// Posts written in Obsidian and synced to S3. Only markdown under Blogs/ is ever read as a post:
// the rest of the vault is private.

const BUCKET = process.env.BLOG_BUCKET;
const POSTS = "Blogs/";
const ATTACHMENTS = "Images/"; // where Obsidian puts pasted pictures
const IMAGE = /\.(png|jpe?g|gif|webp|avif)$/i;

export interface VaultNote {
  path: string; // relative to Blogs/
  modified: string; // YYYY-MM-DD
  raw: string;
}

let client: S3Client | null = null;
const s3 = () => {
  // On Vercel the site swaps its own identity for a short-lived, read-only AWS role, so there is
  // no key to leak. Locally it uses whatever the AWS CLI is signed in as.
  const roleArn = process.env.BLOG_ROLE_ARN;
  return (client ??= new S3Client({
    region: process.env.BLOG_REGION ?? "ap-southeast-2",
    ...(roleArn && process.env.VERCEL ? { credentials: awsCredentialsProvider({ roleArn }) } : {}),
  }));
};

async function read(): Promise<{ notes: VaultNote[]; images: string[] }> {
  const found: { key: string; modified: string }[] = [];
  let token: string | undefined;
  do {
    const page = await s3().send(new ListObjectsV2Command({ Bucket: BUCKET, Prefix: POSTS, ContinuationToken: token }));
    for (const o of page.Contents ?? [])
      if (o.Key) found.push({ key: o.Key, modified: (o.LastModified ?? new Date()).toISOString().slice(0, 10) });
    token = page.NextContinuationToken;
  } while (token);

  // A leading underscore, or a folder called Drafts, keeps a note off the site.
  const visible = found.filter(({ key }) => {
    const parts = key.slice(POSTS.length).split("/");
    return !parts.some((p) => /^[_.]/.test(p) || /^drafts?$/i.test(p));
  });
  const notes = await Promise.all(
    visible
      .filter(({ key }) => /\.mdx?$/i.test(key))
      .map(async ({ key, modified }) => {
        const res = await s3().send(new GetObjectCommand({ Bucket: BUCKET, Key: key }));
        return { path: key.slice(POSTS.length), modified, raw: (await res.Body?.transformToString("utf-8")) ?? "" };
      })
  );
  return { notes, images: visible.map((v) => v.key).filter((k) => IMAGE.test(k)) };
}

const cached = unstable_cache(read, ["vault", BUCKET ?? ""], { revalidate: 60 });

export async function readVault() {
  if (!BUCKET) return { notes: [], images: [] };
  try {
    return await cached();
  } catch (e) {
    // Building without S3 is fine. On the live site, failing here keeps the last good page up.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw e;
    console.warn("Blog bucket unreadable during build:", e instanceof Error ? e.message : e);
    return { notes: [], images: [] };
  }
}

export const isImage = (name: string) => IMAGE.test(name);

export async function readImage(name: string) {
  const { images } = await readVault();
  const Key = images.find((k) => k.split("/").pop() === name) ?? ATTACHMENTS + name;
  const res = await s3().send(new GetObjectCommand({ Bucket: BUCKET, Key }));
  return res.Body?.transformToByteArray();
}
