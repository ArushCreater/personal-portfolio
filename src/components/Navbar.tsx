"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { PROFILE } from "@/data/portfolio";

/** Plain words over the page, taking their colour from whatever section is underneath. */
export default function Navbar() {
  const pathname = usePathname();
  const [dark, setDark] = useState(pathname === "/");
  const [bg, setBg] = useState(pathname === "/" ? "#0b0c10" : "");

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
    <header className="nav" data-dark={dark} data-solid={pathname !== "/"} style={{ "--nav-bg": bg || undefined } as CSSProperties}>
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
