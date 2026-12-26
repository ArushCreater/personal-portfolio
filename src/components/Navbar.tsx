"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { PALETTES } from "@/field/palettes";
import type { SceneName } from "@/field/shaders";
import { PROFILE } from "@/data/portfolio";

/** Plain words over the page, taking their colour from whatever section is underneath. */
// Pages with a pixel field name the scene they open on. When Vercel re-renders it in the background, usePathname can't be trusted to say which page this is.
export default function Navbar({ over }: { over?: SceneName }) {
  const pathname = usePathname();
  const [dark, setDark] = useState(over ? PALETTES[over].dark : false);
  const [bg, setBg] = useState(over ? PALETTES[over].bg : "");

  useEffect(() => {
    const themed = Array.from(document.querySelectorAll<HTMLElement>("[data-theme]"));
    let queued = false;
    const measure = () => {
      queued = false;
      const under = themed.find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 34 && r.bottom > 34;
      });
      setDark(under?.dataset.theme === "dark");
      setBg(under?.style.getPropertyValue("--scene-bg") ?? "");
    };
    const schedule = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return (
    <header className="nav" data-dark={dark} data-solid={!over} style={{ "--nav-bg": bg || undefined } as CSSProperties}>
      <Link href="/" className="nav-name">
        {PROFILE.name}
      </Link>
      <nav aria-label="Main">
        <Link href="/#work">Work</Link>
        <Link href="/blog" aria-current={pathname?.startsWith("/blog") ? "page" : undefined}>
          Writing
        </Link>
        <a href={`mailto:${PROFILE.contact.email}`}>Email</a>
      </nav>
    </header>
  );
}
