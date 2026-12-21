"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Journey", href: "/#journey" },
  { label: "Experience", href: "/#experience" },
  { label: "Work", href: "/#projects" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [dark, setDark] = useState(pathname === "/");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const check = () => {
      const probeY = 42;
      const themed = document.querySelectorAll<HTMLElement>("[data-theme]");
      if (themed.length === 0) {
        setDark(false);
        return;
      }
      let isDark = false;
      for (const el of themed) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          isDark = el.dataset.theme === "dark";
          break;
        }
      }
      setDark(isDark);
    };

    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-3.5 pointer-events-none">
      <div
        className={`mx-auto max-w-[1100px] h-[54px] pl-3.5 pr-2.5 sm:pl-4 sm:pr-2.5 flex items-center justify-between pointer-events-auto island-nav ${
          dark ? "island-nav-dark" : ""
        }`}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 shrink-0 group"
          onClick={() => setMobileOpen(false)}
        >
          {/* Custom sculptural 'A' monogram mark matching site favicon */}
          <svg
            width="26"
            height="26"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className="shrink-0 transition-transform duration-200 group-hover:scale-105"
          >
            <rect
              x="1.5"
              y="1.5"
              width="61"
              height="61"
              rx="14"
              fill={dark ? "#06050d" : "#14151a"}
              stroke={dark ? "rgba(255,255,255,0.22)" : "rgba(20,21,26,0.18)"}
              strokeWidth="2"
            />
            <path
              d="M14.5 48.5 H22.5 V46.6 L19.6 46.0 L30.7 16.5 L28.9 13.0 L15.9 46.0 L14.5 46.6 Z"
              fill="#f8f7f3"
            />
            <path
              d="M28.9 13.0 H34.8 L48.2 46.0 L49.6 46.6 V48.5 H37.8 V46.6 L40.5 46.0 L30.9 21.0 Z"
              fill="#f8f7f3"
            />
            <path
              d="M22.2 38.6 L40.8 33.4 L42.0 36.7 L21.0 42.1 Z"
              fill="#ff6b35"
            />
            <circle cx="31.9" cy="10.2" r="2.2" fill="#ffd894" />
          </svg>
          <span className="font-voice text-[18px] font-medium tracking-[-0.02em]">
            {PROFILE.name}
          </span>
          <span
            className={`hidden lg:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] pl-1 ${
              dark ? "text-white/50" : "text-ink-3"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-ember" />
            Sydney
          </span>
        </Link>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/blog" && pathname?.startsWith("/blog");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-full text-[13.5px] font-medium transition-all ${
                  dark
                    ? active
                      ? "bg-white/12 text-white"
                      : "text-white/75 hover:text-white hover:bg-white/[0.08]"
                    : active
                    ? "bg-ink/[0.07] text-ink"
                    : "text-ink-2 hover:text-ink hover:bg-ink/[0.05]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={`mailto:${PROFILE.contact.email}`}
            className={`ml-2 island-cta ${
              dark
                ? "bg-white text-[#0b0818] hover:bg-[#f2f0ea] shadow-[0_6px_18px_-8px_rgba(255,255,255,0.45)]"
                : "bg-ink text-[#f8f7f3] hover:bg-[#272a34] shadow-[0_8px_18px_-10px_rgba(20,21,26,0.55)]"
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors ${
            dark
              ? "border-white/20 text-white hover:bg-white/10"
              : "border-line-strong text-ink hover:bg-sunken"
          }`}
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          className={`md:hidden mx-auto mt-2 max-w-[1100px] p-3 rounded-[22px] pointer-events-auto border backdrop-blur-xl ${
            dark
              ? "bg-[#0d0b18]/92 border-white/15 text-white shadow-2xl"
              : "bg-[#f8f7f3]/95 border-line-strong text-ink shadow-xl"
          }`}
        >
          <nav className="flex flex-col gap-0.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-2.5 rounded-full text-[14.5px] font-medium transition-colors ${
                  dark ? "hover:bg-white/10" : "hover:bg-ink/[0.05]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`mailto:${PROFILE.contact.email}`}
              onClick={() => setMobileOpen(false)}
              className={`mt-2 island-cta w-full ${
                dark ? "bg-white text-[#0b0818]" : "bg-ink text-[#f8f7f3]"
              }`}
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
