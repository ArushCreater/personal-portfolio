import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PixelVisual from "@/components/PixelVisual";
import { AFTERSTRIKE_CASE_STUDY, PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "AfterStrike & Firebreak | Case Study",
  description:
    "Forecasting where lightning has started fires, before anyone sees smoke. 6,957 lightning-caused fires and 16 years of weather, lightning and dryness data.",
};

export default function AfterStrikeCaseStudyPage() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <Navbar />

      <main
        data-theme="light"
        className="mx-auto max-w-[1280px] px-5 sm:px-8 pt-24 sm:pt-28 pb-20"
      >
        <Link
          href="/#journey"
          className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.06em] text-ink-3 hover:text-ink transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to journey</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-16 border-b border-line">
          <div className="lg:col-span-5 space-y-5">
            <p className="label text-ember-deep flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-ember" />
              <span>Live · Oct 2026</span>
            </p>
            <h1 className="page-title text-ink">
              {AFTERSTRIKE_CASE_STUDY.title}
            </h1>
            <p className="text-[17.5px] leading-[1.55] text-ink-2">
              {AFTERSTRIKE_CASE_STUDY.tagline}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <a
                href={PROFILE.contact.firebreak}
                target="_blank"
                rel="noreferrer"
                className="btn-dark"
              >
                <span>Open Firebreak</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.contact.afterstrike}
                target="_blank"
                rel="noreferrer"
                className="link-quiet text-[14px] font-medium text-ink"
              >
                afterstrike.com.au
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 aspect-[4/3] bg-[#06050d] border border-line-strong overflow-hidden">
            <PixelVisual
              scene="australia-hd"
              label="AfterStrike ignition halftone map of Australia"
            />
          </div>
        </div>

        {/* Problem */}
        <section className="py-14 border-b border-line grid grid-cols-1 lg:grid-cols-12 gap-6">
          <p className="lg:col-span-3 label text-ink-3">01 · Problem</p>
          <p className="lg:col-span-9 font-voice text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.32] text-ink">
            {AFTERSTRIKE_CASE_STUDY.problem}
          </p>
        </section>

        {/* 4 Systems */}
        <section className="py-14 border-b border-line">
          <p className="label text-ink-3 mb-7">02 · Four systems</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px border border-line bg-line">
            {AFTERSTRIKE_CASE_STUDY.systems.map((sys) => (
              <div key={sys.name} className="bg-raised p-6 space-y-2">
                <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-3">
                  <span>{sys.index}</span>
                  <span className="text-ember-deep">{sys.status}</span>
                </div>
                <h2 className="font-voice text-[24px] text-ink">{sys.name}</h2>
                <p className="text-[13.8px] leading-[1.55] text-ink-2">
                  {sys.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Proof Chart */}
        <section className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="label text-ink-3">03 · Back-test</p>
            <h2 className="section-title text-ink">Unseen storms.</h2>
            <p className="text-[14.5px] leading-[1.6] text-ink-2">
              {AFTERSTRIKE_CASE_STUDY.data}
            </p>
            <div className="pt-2">
              <Link
                href="/blog/forecasting-lightning-ignitions-with-firebreak"
                className="link-quiet text-[14px] font-medium text-ink"
              >
                Read technical note →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 border border-line bg-raised p-7 space-y-7">
            {AFTERSTRIKE_CASE_STUDY.bars.map((bar) => (
              <div key={bar.label} className="space-y-2">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-[15px] font-medium text-ink">{bar.label}</p>
                    <p className="text-[12.5px] text-ink-3">{bar.detail}</p>
                  </div>
                  <span
                    className={`font-mono text-[18px] font-medium shrink-0 ${
                      bar.accent ? "text-ember-deep" : "text-ink-2"
                    }`}
                  >
                    {bar.display}
                  </span>
                </div>
                <div className="relative h-3 w-full bg-sunken overflow-hidden">
                  <div
                    className={`absolute top-0 bottom-0 ${
                      bar.accent ? "bg-ember/25" : "bg-ink/15"
                    }`}
                    style={{ left: "0%", width: `${bar.max}%` }}
                  />
                  <div
                    className={`absolute top-0 bottom-0 ${
                      bar.accent ? "bg-ember" : "bg-ink-3"
                    }`}
                    style={{
                      left: bar.min !== bar.max ? `${bar.min}%` : "0%",
                      width:
                        bar.min !== bar.max
                          ? `${bar.max - bar.min}%`
                          : `${bar.max}%`,
                    }}
                  />
                </div>
              </div>
            ))}

            <div className="pt-4 border-t border-line grid grid-cols-3 gap-4 font-mono text-[12px]">
              <div>
                <p className="text-ink-3 uppercase text-[10.5px]">AU fires</p>
                <p className="text-ink text-[18px] mt-0.5">6,957</p>
              </div>
              <div>
                <p className="text-ink-3 uppercase text-[10.5px]">NA fires</p>
                <p className="text-ink text-[18px] mt-0.5">50,293</p>
              </div>
              <div>
                <p className="text-ink-3 uppercase text-[10.5px]">vs FIRMS</p>
                <p className="text-ember-deep text-[18px] mt-0.5">~3.4 hrs</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
