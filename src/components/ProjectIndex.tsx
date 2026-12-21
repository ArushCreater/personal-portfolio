"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AI & Agents",
  "ML & Data",
  "Cloud & Infra",
  "Open Source",
];

function StatusDot({ tone }: { tone: "live" | "progress" | "merged" | "shipped" }) {
  if (tone === "live") {
    return <span className="inline-block w-1.5 h-1.5 rounded-full bg-ember shrink-0" />;
  }
  if (tone === "progress") {
    return <span className="inline-block w-1.5 h-1.5 rounded-full border border-ink-3 shrink-0" />;
  }
  if (tone === "merged") {
    return <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#3458d4] shrink-0" />;
  }
  return <span className="inline-block w-1.5 h-1.5 rounded-full bg-ink/45 shrink-0" />;
}

export default function ProjectIndex() {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  const filtered =
    selected === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selected);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-7">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className="ff-chip"
            data-active={selected === category}
            onClick={() => setSelected(category)}
          >
            {category}
          </button>
        ))}
        <span className="ml-auto font-mono text-[11.5px] text-ink-3">
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        </span>
      </div>

      {/* Compact 2-column hairline card grid — zero bloat */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px border border-line bg-line">
        {filtered.map((project) => (
          <article
            key={project.slug}
            className="bg-bg p-6 flex flex-col justify-between gap-5 transition-colors hover:bg-raised"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">
                <span className="inline-flex items-center gap-2">
                  <StatusDot tone={project.statusTone} />
                  {project.status}
                </span>
                <span>{project.index}</span>
              </div>
              <h3 className="font-voice text-[23px] leading-[1.15] tracking-[-0.02em] text-ink">
                {project.caseStudyHref ? (
                  <Link
                    href={project.caseStudyHref}
                    className="hover:text-ember-deep transition-colors"
                  >
                    {project.title}
                  </Link>
                ) : (
                  project.title
                )}
              </h3>
              <p className="text-[14.2px] leading-[1.52] text-ink-2">
                {project.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-1.5">
                {project.tech.slice(0, 4).map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[10.5px] px-1.5 py-0.5 border border-line bg-raised text-ink-3 rounded-[2px]"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                {project.links.slice(0, 2).map((link) =>
                  link.external ? (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-0.5 text-[13px] font-medium text-ink link-quiet whitespace-nowrap"
                    >
                      <span>{link.label.replace(".vercel.app", "")}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-ink-3" />
                    </a>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center gap-0.5 text-[13px] font-medium text-ink link-quiet whitespace-nowrap"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-ink-3" />
                    </Link>
                  )
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
