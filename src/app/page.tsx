import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PixelVisual from "@/components/PixelVisual";
import ProjectIndex from "@/components/ProjectIndex";
import { PROFILE, SKILLS, TOP_MARKS } from "@/data/portfolio";
import { getAllPosts } from "@/lib/posts";

function formatShortDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00`);
  return date.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function HomePage() {
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Navbar />

      <main>
        {/* HERO — Full-bleed 3D ridge & solar corona + Inveniam viam. */}
        <section
          data-theme="dark"
          className="relative min-h-[94vh] flex flex-col justify-between bg-[#06050d] text-white overflow-hidden"
        >
          <div className="absolute inset-0">
            <PixelVisual scene="hero-viam" label="3D terrain ridge illuminated by solar corona" />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#06050d]/35 via-transparent to-[#06050d]/65 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#06050d]/72 via-[#06050d]/22 to-transparent pointer-events-none"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 pt-36 sm:pt-44 pb-10">
            <p className="label text-white/65">
              Arushdeep Singh · Sydney, NSW
            </p>
            <h1 className="hero-display text-white mt-5">
              Inveniam viam.
            </h1>
            <p className="mt-6 text-[clamp(1.08rem,1.5vw,1.3rem)] leading-[1.52] text-[#ddd9ea] max-w-[540px]">
              AI engineer in Sydney. Building production AI at{" "}
              <strong className="text-white font-medium">ASIC</strong>, evals at{" "}
              <strong className="text-white font-medium">Bower Labs</strong>, and{" "}
              <strong className="text-white font-medium">AfterStrike</strong>.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a href="#journey" className="btn-light">
                <span>The journey</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-white/85 link-quiet-dark"
              >
                <span>Writing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="relative z-10 bg-gradient-to-t from-[#06050d] via-[#06050d]/80 to-transparent pt-10">
            <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 pb-8 pt-6 border-t border-white/12 grid grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-[11.5px] uppercase tracking-[0.07em] text-white/75">
              <div>
                <span className="text-white font-medium">120+ staff</span> · AI platform
              </div>
              <div>
                <span className="text-white font-medium">A$76k/yr</span> · AWS savings
              </div>
              <div>
                <span className="text-white font-medium">69–72%</span> · fire capture
              </div>
              <div>
                <span className="text-white font-medium">86.92 WAM</span> · UTS &apos;27
              </div>
            </div>
          </div>
        </section>

        {/* THE JOURNEY — Visual-dominant 3D dot-matrix spreads + ultra-scannable copy */}
        <section
          id="journey"
          data-theme="dark"
          className="bg-[#06050d] text-white border-t border-white/10"
        >
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 pt-20 pb-8 flex items-end justify-between gap-4 border-b border-white/10">
            <div>
              <p className="label text-[#ffab85]">2023 → 2027</p>
              <h2 className="mt-2 spread-title text-white">The Journey</h2>
            </div>
            <p className="font-mono text-[12px] text-white/50 hidden sm:block">
              5 chapters
            </p>
          </div>

          {/* 01 · 2023 — Rotating 3D Earth */}
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-16 sm:py-24 border-b border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 aspect-[16/10] bg-[#06050d] border border-white/10 overflow-hidden">
                <PixelVisual scene="globe-currents" label="Rotating 3D halftone globe with ocean current arcs" />
              </div>
              <div className="lg:col-span-5 space-y-5">
                <p className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#ffab85]">
                  01 · 2023
                </p>
                <h3 className="spread-title text-white">
                  Ask the right question.
                </h3>
                <p className="text-[16px] leading-[1.6] text-[#c8c3d8]">
                  <em className="font-voice text-white">The Hitchhiker&apos;s Guide</em>{" "}
                  stuck with me: an answer is useless if you miss the question.
                </p>
                <ul className="space-y-2.5 text-[14.5px] text-[#c8c3d8] border-t border-white/10 pt-5">
                  <li>
                    <strong className="text-white font-medium">AI4Oceans</strong> — led AI ocean-cleanup project (Max Potential &apos;23).
                  </li>
                  <li>
                    <strong className="text-white font-medium">UN Youth Australia</strong> — high school civic &amp; policy programs.
                  </li>
                  <li>
                    <strong className="text-white font-medium">The habit</strong> — define the need, build simply, test properly.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 02 · 2025 — 3D Neural Wave */}
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-16 sm:py-24 border-b border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-5 lg:order-1 order-2">
                <p className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#a592ff]">
                  02 · 2025 – Present
                </p>
                <h3 className="spread-title text-white">
                  UTS &amp; Federal Cloud.
                </h3>
                <p className="text-[16px] leading-[1.6] text-[#c8c3d8]">
                  IDeA Industry Cadet (~25/yr in NSW) shipping production AI and cloud inside <strong className="text-white font-medium">ASIC</strong>.
                </p>
                <ul className="space-y-2.5 text-[14.5px] text-[#c8c3d8] border-t border-white/10 pt-5">
                  <li>
                    <strong className="text-white font-medium">120+ staff</strong> — sole backend designer for internal AI coding platform, cleared for federal cyber &amp; AI governance.
                  </li>
                  <li>
                    <strong className="text-white font-medium">A$76k/yr saved</strong> — automated AWS resource tagging for per-team cost attribution.
                  </li>
                  <li>
                    <strong className="text-white font-medium">Production stack</strong> — MCP/RAG assistants &amp; observability, K8s dev envs, emergency SMS, post-quantum TLS 1.3.
                  </li>
                  <li>
                    <strong className="text-white font-medium">Weekly to CTO</strong> — executive demos alongside 86.92 WAM, Dean&apos;s List 2026.
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-7 lg:order-2 order-1 aspect-[16/10] bg-[#06050d] border border-white/10 overflow-hidden">
                <PixelVisual scene="neural-wave" label="3D perspective wave mesh with signal pulses" />
              </div>
            </div>
          </div>

          {/* 03 · 2026 — High-Res Australia Fire Map */}
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-16 sm:py-24 border-b border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 aspect-[16/10] bg-[#06050d] border border-white/10 overflow-hidden">
                <PixelVisual scene="australia-hd" label="High-density halftone Australia map with ignition clusters" />
              </div>
              <div className="lg:col-span-5 space-y-5">
                <p className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#ffab85]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff7a45]" />
                  03 · Live · Oct 2026
                </p>
                <h3 className="spread-title text-white">
                  AfterStrike &amp; Firebreak.
                </h3>
                <p className="text-[16px] leading-[1.6] text-[#c8c3d8]">
                  A 9:30 am watch list ranking where overnight lightning likely started fires.
                </p>
                <ul className="space-y-2.5 text-[14.5px] text-[#c8c3d8] border-t border-white/10 pt-5">
                  <li>
                    <strong className="text-white font-medium">69–72% captured</strong> — in top 10% of flagged cells (NSW/TAS/WA) vs 29–54% rule of thumb; <strong className="text-white font-medium">62%</strong> on 50,293 NA fires.
                  </li>
                  <li>
                    <strong className="text-white font-medium">~3.4 hrs earlier</strong> — Himawari-9 sightings ahead of NASA FIRMS.
                  </li>
                  <li>
                    <strong className="text-white font-medium">Self-trained ML</strong> — 6,957 fires &amp; 16 yrs ECMWF, WWLLN and SILO data.
                  </li>
                </ul>
                <div className="pt-2 flex flex-wrap items-center gap-5 text-[14px] font-medium">
                  <Link href="/projects/afterstrike" className="btn-light">
                    <span>Case study</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={PROFILE.contact.firebreak}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 link-quiet-dark text-white/85"
                  >
                    <span>Open Firebreak</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 04 · 2026 — Rotating 3D Torus Tensor Core */}
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-16 sm:py-24 border-b border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-5 lg:order-1 order-2">
                <p className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#ffab85]">
                  04 · 2026
                </p>
                <h3 className="spread-title text-white">
                  Metal, OSS &amp; Concrete.
                </h3>
                <p className="text-[16px] leading-[1.6] text-[#c8c3d8]">
                  Keeping software grounded in hardware, upstream code, and real-world builds.
                </p>
                <ul className="space-y-2.5 text-[14.5px] text-[#c8c3d8] border-t border-white/10 pt-5">
                  <li>
                    <strong className="text-white font-medium">24B on 10 GB VRAM</strong> — quantisation + CPU offload on RTX 3080, Proxmox, pfSense, Home Assistant &amp; Rekognition cameras.
                  </li>
                  <li>
                    <strong className="text-white font-medium">Merged into AWS</strong> — TypeScript feature in <code className="font-mono text-[12.5px] text-white">awslabs/nx-plugin-for-aws</code> (Aug 2026).
                  </li>
                  <li>
                    <strong className="text-white font-medium">Baaz Homes Australia</strong> — ops, trades &amp; financials across two residential builds.
                  </li>
                </ul>
                <div className="pt-2 flex flex-wrap items-center gap-5 text-[14px] font-medium">
                  <a
                    href="https://github.com/awslabs/nx-plugin-for-aws/pull/997"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 link-quiet-dark text-white"
                  >
                    <span>View PR #997</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/blog/running-a-24b-llm-on-a-10gb-rtx-3080"
                    className="link-quiet-dark text-white/75"
                  >
                    Home-lab note →
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7 lg:order-2 order-1 aspect-[16/10] bg-[#06050d] border border-white/10 overflow-hidden">
                <PixelVisual scene="tensor-torus" label="Rotating 3D halftone torus tensor core" />
              </div>
            </div>
          </div>

          {/* 05 · Now -> 2027 — 3D Orbital Sensor Dome */}
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-16 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 aspect-[16/10] bg-[#06050d] border border-white/10 overflow-hidden">
                <PixelVisual scene="orbital-dome" label="3D tilted radar sensor dome with sweeping beam" />
              </div>
              <div className="lg:col-span-5 space-y-5">
                <p className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#a592ff]">
                  <span className="w-1.5 h-1.5 rounded-full border border-[#ffab85]" />
                  05 · Now → Jun 2027
                </p>
                <h3 className="spread-title text-white">
                  Evals, Agents &amp; Next.
                </h3>
                <p className="text-[16px] leading-[1.6] text-[#c8c3d8]">
                  Building guardrails and benchmarks for systems that act in the real world.
                </p>
                <ul className="space-y-2.5 text-[14.5px] text-[#c8c3d8] border-t border-white/10 pt-5">
                  <li>
                    <strong className="text-white font-medium">Bower Labs</strong> — AI Engineering Intern (CSIRO Generation STEM); agentic &amp; VLM evals for research lab video.
                  </li>
                  <li>
                    <strong className="text-white font-medium">Abeyance &amp; Cue</strong> — Slack/MCP agent approval proxy + iMessage group-chat AI.
                  </li>
                  <li>
                    <strong className="text-white font-medium">Drone-detector evals</strong> — N×N cross-dataset matrix optimizing recall at fixed FPR over mAP.
                  </li>
                </ul>
                <div className="pt-2 flex flex-wrap items-center gap-5 text-[14px] font-medium">
                  <a
                    href="https://abeyance-iota.vercel.app"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 link-quiet-dark text-white"
                  >
                    <span>Abeyance</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://cue-orcin-seven.vercel.app"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 link-quiet-dark text-white/80"
                  >
                    <span>Cue</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/blog/evaluating-ai-systems-where-false-alarms-matter"
                    className="link-quiet-dark text-white/75"
                  >
                    Eval note →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LIGHT EDITORIAL INDEX — Experience, Work, Stack, Writing */}
        <div data-theme="light" className="bg-bg text-ink">
          {/* Work Experience — Crystal-clear, scannable roles */}
          <section
            id="experience"
            className="mx-auto max-w-[1280px] px-5 sm:px-8 pt-20 pb-16 border-b border-line scroll-mt-20"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="label text-ember-deep">Where I work</p>
                <h2 className="mt-2 section-title text-ink">Experience</h2>
              </div>
              <p className="font-mono text-[11.5px] text-ink-3">
                4 active roles · Sydney, NSW
              </p>
            </div>

            <div className="border-t border-line-strong divide-y divide-line">
              {/* ASIC */}
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 py-8">
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.07em] text-ink-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-ember" />
                    <span>Mar 2025 – Present · Sydney</span>
                  </div>
                  <h3 className="font-voice text-[25px] leading-[1.15] tracking-[-0.02em] text-ink">
                    ASIC
                  </h3>
                  <p className="text-[14px] font-medium text-ink-2">
                    AI Developer, IT Cadet · Cloud Operations
                  </p>
                  <p className="font-mono text-[11px] text-ink-3 pt-0.5">
                    UTS IDeA Industry Cadetship
                  </p>
                </div>
                <div className="lg:col-span-8 space-y-4">
                  <ul className="space-y-2 text-[14.5px] leading-[1.58] text-ink-2">
                    <li>
                      <strong className="text-ink font-medium">Internal AI coding platform:</strong> sole backend designer, end to end — now rolling out to <strong className="text-ink font-medium">120+ staff</strong> with CI/CD security, cyber review, and federal AI governance approval.
                    </li>
                    <li>
                      <strong className="text-ink font-medium">AI assistants &amp; observability:</strong> internal MCP/RAG assistants and an observability dashboard aggregating metrics, logs, and alerts.
                    </li>
                    <li>
                      <strong className="text-ink font-medium">Cloud &amp; security:</strong> automated AWS tagging saving <strong className="text-ink font-medium">~A$76,000/yr</strong>, ephemeral Kubernetes dev envs, production emergency SMS, and post-quantum TLS 1.3 rollout.
                    </li>
                    <li>
                      <strong className="text-ink font-medium">Executive reporting:</strong> present weekly to the CTO and Senior Executive Leaders; run stakeholder AI demos.
                    </li>
                  </ul>
                  <div className="flex flex-wrap gap-1.5">
                    {["Python", "AWS", "Bedrock", "EKS", "Terraform", "MCP", "Azure", "Next.js"].map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10.5px] px-2 py-0.5 border border-line bg-raised text-ink-3 rounded-[2px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              {/* Bower Labs */}
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 py-8">
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.07em] text-ink-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-ember" />
                    <span>Dec 2026 – Present · Sydney</span>
                  </div>
                  <h3 className="font-voice text-[25px] leading-[1.15] tracking-[-0.02em] text-ink">
                    Bower Labs
                  </h3>
                  <p className="text-[14px] font-medium text-ink-2">
                    AI Engineering Intern (part-time)
                  </p>
                  <p className="font-mono text-[11px] text-ink-3 pt-0.5">
                    via CSIRO Generation STEM
                  </p>
                </div>
                <div className="lg:col-span-8 space-y-4">
                  <ul className="space-y-2 text-[14.5px] leading-[1.58] text-ink-2">
                    <li>
                      <strong className="text-ink font-medium">Agentic evals &amp; harness:</strong> pre-seed startup (founders from Microsoft, Atlassian, Google) turning lab bench video into trustworthy research records.
                    </li>
                    <li>
                      <strong className="text-ink font-medium">Vision-language models:</strong> frame sampling, prompt design, output-schema design, and open-weight model trials on consented lab footage.
                    </li>
                  </ul>
                  <div className="flex flex-wrap gap-1.5">
                    {["Python", "Google Cloud", "VLMs", "Open-weight LLMs", "Evals"].map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10.5px] px-2 py-0.5 border border-line bg-raised text-ink-3 rounded-[2px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              {/* AfterStrike */}
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 py-8">
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.07em] text-ink-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-ember" />
                    <span>2026 – Present · Live</span>
                  </div>
                  <h3 className="font-voice text-[25px] leading-[1.15] tracking-[-0.02em] text-ink">
                    <a
                      href={PROFILE.contact.afterstrike}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-ember-deep transition-colors inline-flex items-center gap-1"
                    >
                      <span>AfterStrike</span>
                      <ArrowUpRight className="w-4 h-4 text-ink-3" />
                    </a>
                  </h3>
                  <p className="text-[14px] font-medium text-ink-2">
                    Side project
                  </p>
                </div>
                <div className="lg:col-span-8 space-y-4">
                  <ul className="space-y-2 text-[14.5px] leading-[1.58] text-ink-2">
                    <li>
                      <strong className="text-ink font-medium">Firebreak console:</strong> live since Oct 2026 — delivers a ranked 9:30 am list of overnight lightning ignitions for fire agencies, forestry, power networks, and insurers.
                    </li>
                    <li>
                      <strong className="text-ink font-medium">End-to-end ML:</strong> trained every model myself on 6,957 fires and 16 years of ECMWF, WWLLN, and SILO data (<strong className="text-ink font-medium">69–72%</strong> top-10% capture; ~3.4 hrs ahead of NASA FIRMS).
                    </li>
                  </ul>
                  <div className="flex items-center gap-4 text-[13.5px] font-medium">
                    <Link href="/projects/afterstrike" className="link-quiet text-ink">
                      Case study →
                    </Link>
                    <a
                      href={PROFILE.contact.firebreak}
                      target="_blank"
                      rel="noreferrer"
                      className="link-quiet text-ink-2 inline-flex items-center gap-0.5"
                    >
                      <span>Firebreak</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>

              {/* Baaz Homes */}
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 py-8">
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.07em] text-ink-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-ember" />
                    <span>2026 – Present · Sydney</span>
                  </div>
                  <h3 className="font-voice text-[25px] leading-[1.15] tracking-[-0.02em] text-ink">
                    Baaz Homes Australia
                  </h3>
                  <p className="text-[14px] font-medium text-ink-2">
                    Operations Lead
                  </p>
                </div>
                <div className="lg:col-span-8">
                  <p className="text-[14.5px] leading-[1.6] text-ink-2">
                    Family construction and property business — running day-to-day operations across <strong className="text-ink font-medium">two concurrent residential builds</strong>, handling trade scheduling, supplier procurement, and project financials.
                  </p>
                </div>
              </article>
            </div>
          </section>

          {/* Selected Work */}
          <section
            id="projects"
            className="mx-auto max-w-[1280px] px-5 sm:px-8 py-20 scroll-mt-20"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
              <div>
                <p className="label text-ink-3">Index</p>
                <h2 className="mt-2 section-title text-ink">Selected work</h2>
              </div>
              <p className="font-mono text-[11.5px] text-ink-3">
                8 shipped &amp; active builds
              </p>
            </div>
            <ProjectIndex />
          </section>

          {/* Compact Stack & Top Marks */}
          <section
            id="toolkit"
            className="mx-auto max-w-[1280px] px-5 sm:px-8 py-16 border-t border-line scroll-mt-16"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-baseline justify-between border-b border-line-strong pb-3">
                  <span className="label text-ink-3">Stack</span>
                  <span className="font-mono text-[11px] text-ink-3">
                    Baseline clearance · Python / TS
                  </span>
                </div>
                <dl className="divide-y divide-line">
                  {SKILLS.slice(0, 7).map((s) => (
                    <div
                      key={s.group}
                      className="grid grid-cols-12 gap-3 py-2.5 text-[13.5px]"
                    >
                      <dt className="col-span-4 sm:col-span-3 font-medium text-ink">
                        {s.group}
                      </dt>
                      <dd className="col-span-8 sm:col-span-9 text-ink-2 leading-snug">
                        {s.items}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-baseline justify-between border-b border-line-strong pb-3">
                  <span className="label text-ink-3">UTS Top Marks</span>
                  <span className="font-mono text-[11px] text-ink-3">
                    86.92 WAM · GPA 6.58
                  </span>
                </div>
                <div className="divide-y divide-line">
                  {TOP_MARKS.map((row) => (
                    <div
                      key={row.subject}
                      className="flex items-center justify-between gap-4 py-2.5 text-[13.5px]"
                    >
                      <span className="text-ink">{row.subject}</span>
                      <span className="font-mono font-medium text-ink">
                        {row.mark}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Compact Writing List */}
          <section
            id="writing"
            className="mx-auto max-w-[1280px] px-5 sm:px-8 py-16 border-t border-line scroll-mt-16"
          >
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="label text-ink-3">Blog</p>
                <h2 className="mt-2 section-title text-ink">Writing</h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink link-quiet"
              >
                <span>All posts</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="border-t border-line">
              {latestPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-4 border-b border-line hover:bg-sunken/50 px-2 -mx-2 transition-colors"
                >
                  <span className="font-voice text-[20px] text-ink group-hover:text-ember-deep transition-colors">
                    {post.title}
                  </span>
                  <span className="font-mono text-[11.5px] text-ink-3 shrink-0">
                    {formatShortDate(post.date)} · {post.readingTime} min
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
