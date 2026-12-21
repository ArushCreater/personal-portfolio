"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Journey", href: "/#journey" },
  { label: "Experience", href: "/#experience" },
  { label: "Work", href: "/#projects" },
  { label: "Blog", href: "/blog" },
];

function BrandMonogram({
  dark,
  compact,
}: {
  dark: boolean;
  compact?: boolean;
}) {
  return (
    <svg
      width={compact ? 20 : 23}
      height={compact ? 20 : 23}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0 transition-[transform,width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
    >
      <g transform="translate(32 32) scale(1.22) translate(-32 -30)">
        <path
          d="M14.5 48.5 H22.5 V46.6 L19.6 46.0 L30.7 16.5 L28.9 13.0 L15.9 46.0 L14.5 46.6 Z"
          fill={dark ? "#f8f7f3" : "#14151a"}
        />
        <path
          d="M28.9 13.0 H34.8 L48.2 46.0 L49.6 46.6 V48.5 H37.8 V46.6 L40.5 46.0 L30.9 21.0 Z"
          fill={dark ? "#f8f7f3" : "#14151a"}
        />
        <path
          d="M22.2 38.6 L40.8 33.4 L42.0 36.7 L21.0 42.1 Z"
          fill="#ff6b35"
        />
        <circle
          cx="31.9"
          cy="10.2"
          r="2.1"
          fill={dark ? "#ffd894" : "#d9572e"}
        />
      </g>
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [dark, setDark] = useState(pathname === "/");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const themed = Array.from(document.querySelectorAll<HTMLElement>("[data-theme]"));
    let ticking = false;

    const measure = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 48);

      const probeY = 42;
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

    const schedule = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  // Lock body scroll cleanly while the mobile sidebar is open & close on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-3.5 pointer-events-none">
        <div
          className={`mx-auto flex items-center justify-between pointer-events-auto island-nav transition-[max-width,height,padding,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            dark ? "island-nav-dark" : ""
          } ${scrolled ? "island-nav-scrolled" : ""} ${
            scrolled
              ? "max-w-[820px] h-[46px] sm:h-[48px] pl-3 pr-2 sm:pl-3.5 sm:pr-2"
              : "max-w-[1160px] h-[52px] sm:h-[58px] pl-3.5 pr-2 sm:pl-5 sm:pr-2.5"
          }`}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 sm:gap-2.5 shrink-0 group"
            onClick={() => setMobileOpen(false)}
          >
            <BrandMonogram dark={dark} compact={scrolled} />
            <span
              className={`font-voice font-medium tracking-[-0.02em] transition-[font-size] duration-300 ${
                scrolled
                  ? "text-[16px] sm:text-[16.5px]"
                  : "text-[17px] sm:text-[18.5px]"
              }`}
            >
              {PROFILE.name}
            </span>
            <span
              className={`hidden lg:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] whitespace-nowrap transition-[max-width,opacity,margin] duration-200 ease-out overflow-hidden ${
                dark ? "text-white/50" : "text-ink-3"
              } ${
                scrolled
                  ? "max-w-0 opacity-0 ml-0"
                  : "max-w-[90px] opacity-100 ml-1"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-ember shrink-0" />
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
                  className={`rounded-full font-medium transition-all duration-300 ${
                    scrolled ? "px-3 py-1 text-[13px]" : "px-3.5 py-1.5 text-[13.5px]"
                  } ${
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
              className={`ml-2 island-cta transition-all duration-300 ${
                scrolled ? "!h-[1.95rem] !px-3.5 !text-[12.5px]" : ""
              } ${
                dark
                  ? "bg-white text-[#0b0818] hover:bg-[#f2f0ea] shadow-[0_6px_18px_-8px_rgba(255,255,255,0.45)]"
                  : "bg-ink text-[#f8f7f3] hover:bg-[#272a34] shadow-[0_8px_18px_-10px_rgba(20,21,26,0.55)]"
              }`}
            >
              Contact
            </a>
          </nav>

          {/* Animated hamburger / close morph button on mobile */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden relative inline-flex flex-col items-center justify-center w-8 h-8 rounded-full border transition-colors ${
              dark
                ? "border-white/20 text-white hover:bg-white/10"
                : "border-line-strong text-ink hover:bg-sunken"
            }`}
          >
            <span
              className={`block w-3.5 h-[1.5px] bg-current rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mobileOpen ? "translate-y-[0.75px] rotate-45" : "-translate-y-[3px]"
              }`}
            />
            <span
              className={`block w-3.5 h-[1.5px] bg-current rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mobileOpen ? "-translate-y-[0.75px] -rotate-45" : "translate-y-[3px]"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile slide-over sidebar backdrop (always mounted for smooth exit) */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={`md:hidden fixed inset-0 z-[55] bg-[#06050d]/55 backdrop-blur-sm transition-opacity duration-300 ease-out ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Animated right-anchored mobile sidebar drawer */}
      <aside
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        className={`md:hidden fixed top-0 right-0 bottom-0 z-[60] w-[min(84vw,320px)] h-[100dvh] flex flex-col justify-between p-6 border-l backdrop-blur-2xl transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          dark
            ? "bg-[#090814]/96 border-white/12 text-white shadow-[-24px_0_60px_-20px_rgba(0,0,0,0.85)]"
            : "bg-[#f8f7f3]/98 border-line-strong text-ink shadow-[-24px_0_60px_-20px_rgba(20,21,26,0.22)]"
        } ${mobileOpen ? "translate-x-0" : "translate-x-full pointer-events-none"}`}
      >
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-current/10">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2.5"
            >
              <BrandMonogram dark={dark} compact />
              <span className="font-voice text-[18px] font-medium tracking-[-0.02em]">
                {PROFILE.name}
              </span>
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className={`w-8 h-8 rounded-full border inline-flex flex-col items-center justify-center transition-colors ${
                dark
                  ? "border-white/20 text-white hover:bg-white/10"
                  : "border-line-strong text-ink hover:bg-sunken"
              }`}
            >
              <span className="block w-3.5 h-[1.5px] bg-current rounded-full translate-y-[0.75px] rotate-45" />
              <span className="block w-3.5 h-[1.5px] bg-current rounded-full -translate-y-[0.75px] -rotate-45" />
            </button>
          </div>

          <nav className="mt-6 flex flex-col gap-1">
            {NAV_LINKS.map((item, idx) => {
              const active =
                item.href === "/blog" && pathname?.startsWith("/blog");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    transitionDelay: mobileOpen ? `${70 + idx * 50}ms` : "0ms",
                  }}
                  className={`flex items-center justify-between py-3 px-2 rounded-[4px] font-voice text-[26px] leading-tight tracking-[-0.02em] transition-[opacity,transform,background-color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 translate-x-5"
                  } ${
                    dark
                      ? active
                        ? "text-[#ffab85]"
                        : "text-white hover:bg-white/[0.06]"
                      : active
                      ? "text-ember-deep"
                      : "text-ink hover:bg-ink/[0.04]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      dark ? "text-white/35" : "text-ink-4"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div
          style={{ transitionDelay: mobileOpen ? "260ms" : "0ms" }}
          className={`space-y-5 pt-6 border-t border-current/10 transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
          }`}
        >
          <a
            href={`mailto:${PROFILE.contact.email}`}
            onClick={() => setMobileOpen(false)}
            className={`island-cta w-full !h-[2.75rem] ${
              dark
                ? "bg-white text-[#0b0818] hover:bg-[#f2f0ea]"
                : "bg-ink text-[#f8f7f3] hover:bg-[#272a34]"
            }`}
          >
            Contact
          </a>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.06em]">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-0.5 ${
                dark ? "text-white/65 hover:text-white" : "text-ink-2 hover:text-ink"
              }`}
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-0.5 ${
                dark ? "text-white/65 hover:text-white" : "text-ink-2 hover:text-ink"
              }`}
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href={PROFILE.contact.afterstrike}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-0.5 ${
                dark ? "text-white/65 hover:text-white" : "text-ink-2 hover:text-ink"
              }`}
            >
              <span>AfterStrike</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
          <p
            className={`font-mono text-[10.5px] ${
              dark ? "text-white/40" : "text-ink-3"
            }`}
          >
            Sydney, NSW · UTS &apos;27
          </p>
        </div>
      </aside>
    </>
  );
}
