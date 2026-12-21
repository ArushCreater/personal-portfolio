import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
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
    .use(rehypeShikiShell)
    .use(rehypeStringify)
    .process(source);

  return {
    html: String(file),
    headings,
  };
}
