import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import { SKIP, visit } from "unist-util-visit";
import { toString } from "hast-util-to-string";
import { createHighlighter, type Highlighter } from "shiki";
import type { Element, Root, RootContent } from "hast";

let highlighterPromise: Promise<Highlighter> | null = null;

const SUPPORTED_LANGS = [
  "python",
  "typescript",
  "tsx",
  "javascript",
  "jsx",
  "bash",
  "shell",
  "json",
  "yaml",
  "sql",
  "markdown",
  "text",
  "diff",
];

function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ["github-dark-default"],
      langs: SUPPORTED_LANGS,
    });
  }
  return highlighterPromise;
}

function rehypeShikiShell() {
  return async (tree: Root) => {
    const highlighter = await getHighlighter();
    const replacements: Array<{
      parent: { children: RootContent[] };
      index: number;
      node: Element;
    }> = [];

    visit(tree, "element", (node, index, parent) => {
      if (
        node.tagName !== "pre" ||
        typeof index !== "number" ||
        !parent ||
        !("children" in parent)
      ) {
        return;
      }

      const codeEl = node.children.find(
        (child): child is Element =>
          child.type === "element" && child.tagName === "code"
      );
      if (!codeEl) return;

      const classList = Array.isArray(codeEl.properties?.className)
        ? codeEl.properties.className.map(String)
        : [];
      const langClass = classList.find((c) => c.startsWith("language-"));
      const rawLang = (langClass?.replace("language-", "") || "text").toLowerCase();
      const lang = SUPPORTED_LANGS.includes(rawLang) ? rawLang : "text";
      const codeText = toString(codeEl).replace(/\n$/, "");

      const highlightedHast = highlighter.codeToHast(codeText, {
        lang,
        theme: "github-dark-default",
      });

      const preNode = highlightedHast.children.find(
        (c): c is Element => c.type === "element" && c.tagName === "pre"
      );

      if (!preNode) return;

      const shell: Element = {
        type: "element",
        tagName: "div",
        properties: { className: ["code-block-shell"] },
        children: [
          {
            type: "element",
            tagName: "div",
            properties: { className: ["code-block-bar"] },
            children: [
              {
                type: "element",
                tagName: "span",
                properties: {},
                children: [{ type: "text", value: rawLang }],
              },
              {
                type: "element",
                tagName: "button",
                properties: {
                  type: "button",
                  className: ["code-copy-btn"],
                  "data-code-copy": "true",
                },
                children: [{ type: "text", value: "Copy" }],
              },
            ],
          },
          preNode,
        ],
      };

      replacements.push({
        parent: parent as { children: RootContent[] },
        index,
        node: shell,
      });
    });

    for (const item of replacements) {
      item.parent.children[item.index] = item.node;
    }
  };
}

const el = (tagName: string, className: string, children: Element["children"] | string, style?: string): Element => ({
  type: "element",
  tagName,
  properties: { ...(className && { className: [className] }), ...(style && { style }) },
  children: typeof children === "string" ? [{ type: "text", value: children }] : children,
});

/**
 * A ```tally block draws counts as rows of squares, one square per thing counted:
 *   # Heading
 *   Row name | Series 3/12 | Other series 5/12
 *   > Caption
 */
function tally(source: string): Element {
  const series: string[] = [];
  const out: Element[] = [];
  for (const line of source.split("\n").map((l) => l.trim()).filter(Boolean)) {
    if (line.startsWith("# ")) out.push(el("p", "tally-title", line.slice(2)));
    else if (line.startsWith("> ")) out.push(el("figcaption", "", line.slice(2)));
    else {
      const [name, ...cells] = line.split("|").map((c) => c.trim());
      const rows = cells.flatMap((cell) => {
        const m = cell.match(/^(.+?)\s+(\d+)\/(\d+)$/);
        if (!m) return [];
        const [, label, count, of] = m;
        if (!series.includes(label)) series.push(label);
        return [
          el("li", `tally-${series.indexOf(label) + 1}`, [
            el("span", "", label),
            el("i", "", [], `--k:${count};--n:${of}`),
            el("b", "", `${count} of ${of}`),
          ]),
        ];
      });
      out.push(el("div", "tally-row", [el("p", "", name), el("ul", "", rows)]));
    }
  }
  return el("figure", "tally", out);
}

/** Tallies, and tables that scroll sideways on their own when they don't fit. */
function rehypeFigures() {
  return (tree: Root) => {
    visit(tree, "element", (node, index, parent) => {
      if (typeof index !== "number" || !parent) return;
      if (node.tagName === "pre") {
        const code = node.children[0];
        if (code?.type === "element" && String(code.properties.className).includes("language-tally"))
          parent.children[index] = tally(toString(code));
      } else if (node.tagName === "table") {
        let columns = 0;
        let longest = 0;
        visit(node, "element", (cell) => {
          if (cell.tagName === "th") columns++;
          if (cell.tagName === "td") longest = Math.max(longest, toString(cell).length);
        });
        const wrap = el("div", "table-scroll", [node]);
        wrap.properties.tabIndex = 0;
        if (columns > 4) wrap.properties.dataFit = "figures";
        else if (longest > 120) wrap.properties.dataFit = "prose";
        parent.children[index] = wrap;
        return SKIP;
      }
    });
  };
}

export interface RenderedHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export async function renderMarkdown(source: string): Promise<{
  html: string;
  headings: RenderedHeading[];
}> {
  const headings: RenderedHeading[] = [];

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: false })
    .use(rehypeSlug)
    .use(() => (tree: Root) => {
      visit(tree, "element", (node) => {
        if (node.tagName === "h2" || node.tagName === "h3") {
          const id =
            typeof node.properties?.id === "string" ? node.properties.id : "";
          const text = toString(node).trim();
          if (id && text) {
            headings.push({
              id,
              text,
              level: node.tagName === "h2" ? 2 : 3,
            });
          }
        }
      });
    })
    .use(rehypeFigures)
    .use(rehypeShikiShell)
    .use(rehypeStringify)
    .process(source);

  return {
    html: String(file),
    headings,
  };
}
