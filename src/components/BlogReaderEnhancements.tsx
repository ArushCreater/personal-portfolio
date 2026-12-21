"use client";

import { Check, Link2 } from "lucide-react";
import { useEffect, useState } from "react";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.max(0, Math.min(100, (window.scrollY / total) * 100)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-ember transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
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
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.06em] px-2.5 py-1 border border-line rounded-[2px] bg-raised text-ink-2 hover:text-ink hover:border-line-strong transition-colors cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-ember" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Link2 className="w-3.5 h-3.5" />
          <span>Copy link</span>
        </>
      )}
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
    <aside className="hidden lg:block sticky top-24 self-start border-l border-line pl-5">
      <p className="label text-ink-3 mb-4">On this page</p>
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
