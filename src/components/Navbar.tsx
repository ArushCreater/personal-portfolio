"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { PROFILE } from "@/data/portfolio";

/** Plain words over the page, taking their colour from whatever section is underneath. */
// The homepage says so itself: when Vercel re-renders it in the background, usePathname isn't "/".
export default function Navbar({ home = false }: { home?: boolean }) {
  const pathname = usePathname();
  const [dark, setDark] = useState(home);
  const [bg, setBg] = useState(home ? "#0b0c10" : "");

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
    <header className="nav" data-dark={dark} data-solid={!home} style={{ "--nav-bg": bg || undefined } as CSSProperties}>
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
