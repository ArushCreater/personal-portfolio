"use client";

import { useEffect, useState } from "react";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function CopyLinkButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <button type="button" onClick={handleCopy} className="copy-link">
      <span aria-live="polite">{copied ? "Link copied" : "Copy link to this post"}</span>
    </button>
  );
}

export function CodeCopyHydrator() {
  useEffect(() => {
    const buttons = Array.from(
      document.querySelectorAll<HTMLButtonElement>("[data-code-copy]")
    );

    const handlers = buttons.map((btn) => {
      const onClick = async () => {
        const shell = btn.closest(".code-block-shell");
        const code = shell?.querySelector("pre code")?.textContent ?? "";
        try {
          await navigator.clipboard.writeText(code);
          const original = btn.textContent;
          btn.textContent = "Copied";
          window.setTimeout(() => {
            btn.textContent = original || "Copy";
          }, 1600);
        } catch {
          // Ignore clipboard errors
        }
      };
      btn.addEventListener("click", onClick);
      return { btn, onClick };
    });

    return () => {
      for (const { btn, onClick } of handlers) {
        btn.removeEventListener("click", onClick);
      }
    };
  }, []);

  return null;
}

export function TableOfContents({ headings }: { headings: TocHeading[] }) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;

    const updateActive = () => {
      let current = headings[0]?.id ?? "";
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top <= 150) {
          current = h.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <aside className="toc">
      <p>On this page</p>
      <ul className="space-y-2.5">
        {headings.map((heading) => {
          const isActive = heading.id === activeId;
          return (
            <li
              key={heading.id}
              className={heading.level === 3 ? "pl-3" : ""}
            >
              <a
                href={`#${heading.id}`}
                className={`block text-[13.5px] leading-snug transition-colors ${
                  isActive
                    ? "text-ink font-medium"
                    : "text-ink-3 hover:text-ink"
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
