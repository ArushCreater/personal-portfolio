"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { PROJECTS } from "@/data/portfolio";
import { showGlyph } from "./PixelField";

/** The project list. Pointing at a row redraws the pixels as that project, choosing it opens the detail. */
export default function WorkList() {
  const [open, setOpen] = useState(PROJECTS[0].slug);

  // Rows above may fold shut, so hold the chosen row still while they do.
  const pick = (slug: string, row: HTMLElement) => {
    if (slug === open) return;
    setOpen(slug);
    showGlyph(slug);
    const top = row.getBoundingClientRect().top;
    const until = performance.now() + 520;
    const hold = () => {
      const drift = row.getBoundingClientRect().top - top;
      if (Math.abs(drift) >= 1) window.scrollBy({ top: drift, behavior: "instant" });
      if (performance.now() < until) requestAnimationFrame(hold);
    };
    requestAnimationFrame(hold);
  };

  return (
    <ul className="work" onPointerLeave={() => showGlyph(open)}>
      {PROJECTS.map((p) => (
        <li key={p.slug} data-open={open === p.slug} onPointerEnter={(e) => e.pointerType === "mouse" && showGlyph(p.slug)}>
          <h3>
            <button
              type="button"
              aria-expanded={open === p.slug}
              aria-controls={`work-${p.slug}`}
              onClick={(e) => pick(p.slug, e.currentTarget)}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && showGlyph(p.slug)}
            >
              <span>{p.title}</span>
              <span className="work-status">{p.status}</span>
            </button>
          </h3>
          <div id={`work-${p.slug}`} className="work-body" inert={open !== p.slug}>
            <div>
              <div className="work-slot" data-slot={p.slug} />
              <p>{p.description}</p>
              {p.links.length > 0 && (
                <p className="links">
                  {p.links.map((l) =>
                    l.external ? (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                        {l.label}
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    ) : (
                      <Link key={l.href} href={l.href}>
                        {l.label}
                      </Link>
                    )
                  )}
                </p>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
