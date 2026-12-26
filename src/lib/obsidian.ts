// Turns Obsidian's own syntax into plain markdown, leaving code alone.

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9\s-]/g, "").trim().replace(/[\s-]+/g, "-");

const base = (p: string) => p.split("/").pop()!.trim();
export const mediaUrl = (name: string) => `/blog-media/${encodeURIComponent(name)}`;

export interface Converted {
  body: string;
  images: string[];
}

export function fromObsidian(source: string, titleToSlug: Map<string, string>): Converted {
  const images: string[] = [];
  const image = (target: string, alt: string) => {
    let name = base(target);
    try { name = decodeURIComponent(name); } catch { /* a literal % in the file name */ }
    if (!/\.(png|jpe?g|gif|webp|avif)$/i.test(name)) return "";
    images.push(name);
    return `![${alt}](${mediaUrl(name)})`;
  };

  const convert = (text: string) =>
    text
      .replace(/!\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]*))?\]\]/g, (_, target: string, label?: string) =>
        image(target, label && !/^\d+(x\d+)?$/.test(label) ? label : "")
      )
      .replace(/!\[([^\]]*)\]\((?!https?:|\/|data:)<?([^)>]+)>?\)/g, (_, alt: string, target: string) => image(target, alt))
      // Links to other published posts work. Links to private notes become plain words.
      .replace(/\[\[([^\]|#]*)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, (_, target: string, label?: string) => {
        const slug = titleToSlug.get(base(target).toLowerCase());
        const words = label ?? base(target);
        return slug ? `[${words}](/blog/${slug})` : words;
      })
      .replace(/==([^=\n]+)==/g, "**$1**")
      .replace(/^(>\s*)\[!\w+\][+-]?[ \t]*(.*)$/gm, (_, q: string, title: string) => (title ? `${q}**${title}**\n>` : q));

  // Comments are private notes to self, and can span paragraphs. Code is kept exactly as written.
  const code: string[] = [];
  const held = source.replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[^\n]*$|(`+)(?!`)[^\n]*?[^`\n]\2(?!`)/gm, (m) => {
    code.push(m);
    return `\u0000${code.length - 1}\u0000`;
  });
  const body = convert(held.replace(/%%[\s\S]*?(%%|$)/g, "")).replace(/\u0000(\d+)\u0000/g, (_, i: string) => code[+i]);
  return { body, images };
}
