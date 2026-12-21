import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PixelVisual from "./PixelVisual";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <div id="contact" className="relative overflow-hidden">
      {/* Light pre-footer callout that dissolves seamlessly into the dark footer */}
      <section
        data-theme="light"
        className="bg-bg text-ink pt-20 sm:pt-28 pb-6 px-5 sm:px-8 text-center"
      >
        <div className="mx-auto max-w-[680px]">
          <p className="label text-ink-3 mb-4">
            Sydney, NSW · Always down to chat
          </p>
          <h2 className="font-voice text-[clamp(2.6rem,5.6vw,4.6rem)] leading-[1.0] tracking-[-0.03em] font-light text-ink">
            Say hello.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.6] text-ink-2">
            Production AI, ML evaluation, or an interesting problem worth
            solving.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="btn-dark"
            >
              <span>{PROFILE.contact.email}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/blog"
              className="link-quiet text-[14.5px] font-medium text-ink-2"
            >
              Read the blog
            </Link>
          </div>
        </div>
      </section>

      {/* Seamless animated halftone aurora wave: #f8f7f3 -> #06050d */}
      <div className="relative h-[220px] sm:h-[290px] bg-bg -mb-px">
        <PixelVisual
          scene="footer-aurora"
          label="Animated halftone aurora wave fading into the dark footer"
        />
      </div>

      {/* Sleek personal dark footer */}
      <footer
        data-theme="dark"
        className="bg-[#06050d] text-[#c8c3d8] pt-10 pb-10 px-5 sm:px-8"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="pb-8 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-3.5">
              <svg
                width="28"
                height="28"
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect
                  x="1.5"
                  y="1.5"
                  width="61"
                  height="61"
                  rx="14"
                  fill="#06050d"
                  stroke="rgba(255,255,255,0.22)"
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
              <div className="flex items-baseline gap-3">
                <span className="font-voice text-[22px] text-white leading-none">
                  {PROFILE.name}
                </span>
                <span className="font-voice italic text-[15px] text-white/55">
                  Inveniam viam.
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] font-medium">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="link-quiet-dark text-white"
              >
                Email
              </a>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noreferrer"
                className="link-quiet-dark text-white/75"
              >
                GitHub
              </a>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="link-quiet-dark text-white/75"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.contact.afterstrike}
                target="_blank"
                rel="noreferrer"
                className="link-quiet-dark text-white/75"
              >
                AfterStrike
              </a>
              <Link href="/blog" className="link-quiet-dark text-white/75">
                Blog
              </Link>
              <Link href="/rss.xml" className="link-quiet-dark text-white/75">
                RSS
              </Link>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11.5px] text-white/45">
            <span>© 2026 {PROFILE.name} · Sydney, NSW · UTS &apos;27</span>
            <span>Australian Government Baseline security clearance</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
