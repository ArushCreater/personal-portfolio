import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PixelVisual from "@/components/PixelVisual";
import ProjectIndex from "@/components/ProjectIndex";
import Reveal from "@/components/Reveal";
import { PROFILE, TOP_MARKS } from "@/data/portfolio";
import { getAllPosts } from "@/lib/posts";

function formatShortDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00`);
  return date.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const COMPACT_STACK = [
  { group: "Languages", items: "Python, TypeScript, JavaScript, SQL, Java, C++" },
  { group: "AI & ML", items: "PyTorch, LightGBM, MCP, RAG, evals, VLMs, open-weight LLMs" },
  { group: "Cloud", items: "AWS (Bedrock, Lambda, EKS, Rekognition), Azure, GCP, Terraform" },
  { group: "Web & Data", items: "Next.js, React, PostgreSQL, DynamoDB, Docker, Kubernetes" },
  { group: "Security", items: "Post-quantum TLS, CI/CD security, AI governance, Sentinel" },
];

export default function HomePage() {
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <div className="min-h-screen bg-bg text-ink overflow-x-clip">
      <Navbar />

      <main>
        {/* HERO: Serene 4-layer halftone mountains + calm rising sun */}
        <section
          data-theme="dark"
          className="relative min-h-[100svh] sm:min-h-[94vh] flex flex-col justify-between bg-[#06050d] text-white overflow-x-clip"
        >
          <div className="absolute inset-0 overflow-hidden">
            <PixelVisual scene="hero-viam" label="Backlit halftone mountain landscape with rising sun" />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#06050d]/45 via-transparent to-[#06050d]/55 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#06050d]/65 via-[#06050d]/20 to-transparent pointer-events-none"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 pt-28 sm:pt-44 pb-8">
            <p className="label text-white/65 hero-enter-1">
              Sydney, NSW
            </p>
            <h1 className="hero-display text-white mt-3 sm:mt-5 hero-enter-2">
              Inveniam viam.
            </h1>
            <p className="mt-4 sm:mt-6 text-[16px] sm:text-[clamp(1.08rem,1.5vw,1.3rem)] leading-[1.52] text-[#ddd9ea] max-w-[330px] sm:max-w-[540px] hero-enter-3">
              AI engineer building production AI at{" "}
              <strong className="text-white font-medium">ASIC</strong>, evals at{" "}
              <strong className="text-white font-medium">Bower Labs</strong>, and{" "}
              <strong className="text-white font-medium">AfterStrike</strong>.
            </p>
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-5 sm:gap-6 hero-enter-4">
              <a href="#journey" className="btn-light group">
                <span>The journey</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
              <Link
                href="/blog"
                className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-white/85 link-quiet-dark"
              >
                <span>Writing</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Desktop-only hero stat bar keeps mobile landscape completely unobstructed */}
          <div className="hidden sm:block relative z-10 bg-gradient-to-t from-[#06050d] via-[#06050d]/80 to-transparent pt-10 hero-enter-5">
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

        {/* THE JOURNEY: Visual-first 3D dot-matrix spreads with crisp, airy copy */}
        <section
          id="journey"
          data-theme="dark"
          className="bg-[#06050d] text-white border-t border-white/10"
        >
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 pt-14 sm:pt-20 pb-6 sm:pb-8 flex items-end justify-between gap-4 border-b border-white/10">
            <Reveal>
              <p className="label text-[#ffab85]">2023 → 2027</p>
              <h2 className="mt-2 spread-title text-white">The Journey</h2>
            </Reveal>
            <p className="font-mono text-[12px] text-white/50 hidden sm:block">
              5 chapters
            </p>
          </div>

          {/* 01 · 2023: Rotating 3D Earth */}
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-12 sm:py-24 border-b border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
              <Reveal variant="visual" className="lg:col-span-7">
                <div className="aspect-[4/3] sm:aspect-[16/10] bg-[#06050d] border border-white/10 overflow-hidden">
                  <PixelVisual scene="globe-currents" label="Rotating 3D halftone globe with ocean current arcs" />
                </div>
              </Reveal>
              <Reveal delay={90} className="lg:col-span-5 space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#ffab85]">
                  01 · 2023
                </p>
                <h3 className="spread-title text-white">
                  Ask the right question.
                </h3>
                <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#c8c3d8]">
                  Led <strong className="text-white font-medium">AI4Oceans</strong> in Max Potential &apos;23 and took part in UN Youth, guided by <em className="font-voice text-white">The Hitchhiker&apos;s Guide</em>: nail the question before building.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10.5px] text-white/80">
                  <span className="px-2.5 py-1 border border-white/12 bg-white/[0.03]">AI4Oceans</span>
                  <span className="px-2.5 py-1 border border-white/12 bg-white/[0.03]">Max Potential &apos;23</span>
                  <span className="px-2.5 py-1 border border-white/12 bg-white/[0.03]">UN Youth</span>
                </div>
              </Reveal>
            </div>
          </div>

          {/* 02 · 2025: 3D Neural Wave */}
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-12 sm:py-24 border-b border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
              <Reveal delay={90} className="lg:col-span-5 space-y-4 lg:order-1 order-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#a592ff]">
                  02 · 2025 – Present
                </p>
                <h3 className="spread-title text-white">
                  UTS &amp; Federal Cloud.
                </h3>
                <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#c8c3d8]">
                  IDeA Cadet (~25/yr in NSW) building AI &amp; cloud at <strong className="text-white font-medium">ASIC</strong>, presenting weekly to the CTO alongside Dean&apos;s List results at UTS.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10.5px] text-white/80">
                  <span className="px-2.5 py-1 border border-white/12 bg-white/[0.03]">120+ staff</span>
                  <span className="px-2.5 py-1 border border-white/12 bg-white/[0.03]">A$76k/yr saved</span>
                  <span className="px-2.5 py-1 border border-white/12 bg-white/[0.03]">86.92 WAM</span>
                </div>
              </Reveal>
              <Reveal variant="visual" className="lg:col-span-7 lg:order-2 order-1">
                <div className="aspect-[4/3] sm:aspect-[16/10] bg-[#06050d] border border-white/10 overflow-hidden">
                  <PixelVisual scene="neural-wave" label="3D perspective wave mesh with signal pulses" />
                </div>
              </Reveal>
            </div>
          </div>

          {/* 03 · 2026: High-Res Australia Fire Map */}
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-12 sm:py-24 border-b border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
              <Reveal variant="visual" className="lg:col-span-7">
                <div className="aspect-[4/3] sm:aspect-[16/10] bg-[#06050d] border border-white/10 overflow-hidden">
                  <PixelVisual scene="australia-hd" label="High-density halftone Australia map with ignition clusters" />
                </div>
              </Reveal>
              <Reveal delay={90} className="lg:col-span-5 space-y-4">
                <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#ffab85]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff7a45]" />
                  03 · Live · Oct 2026
                </p>
                <h3 className="spread-title text-white">
                  AfterStrike &amp; Firebreak.
                </h3>
                <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#c8c3d8]">
                  A 9:30 am watch list ranking overnight lightning ignitions, trained on <strong className="text-white font-medium">6,957 fires</strong> and 16 years of weather data.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10.5px] text-white/80">
                  <span className="px-2.5 py-1 border border-white/12 bg-white/[0.03]">69–72% capture</span>
                  <span className="px-2.5 py-1 border border-white/12 bg-white/[0.03]">62% NA test</span>
                  <span className="px-2.5 py-1 border border-white/12 bg-white/[0.03]">~3.4h vs FIRMS</span>
                </div>
                <div className="pt-2 flex flex-wrap items-center gap-5 text-[14px] font-medium">
                  <Link href="/projects/afterstrike" className="btn-light group">
                    <span>Case study</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <a
                    href={PROFILE.contact.firebreak}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 link-quiet-dark text-white/85"
                  >
                    <span>Firebreak</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          {/* 04 · 2026: Rotating 3D Torus Tensor Core */}
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-12 sm:py-24 border-b border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
              <Reveal delay={90} className="lg:col-span-5 space-y-4 lg:order-1 order-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#ffab85]">
                  04 · 2026
                </p>
                <h3 className="spread-title text-white">
                  Metal, OSS &amp; Concrete.
                </h3>
                <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#c8c3d8]">
                  Ran a <strong className="text-white font-medium">24B LLM on a 10 GB RTX 3080</strong>, merged upstream code into AWS, and run ops across two builds at Baaz Homes.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10.5px] text-white/80">
                  <span className="px-2.5 py-1 border border-white/12 bg-white/[0.03]">Proxmox + Rekognition</span>
                  <span className="px-2.5 py-1 border border-white/12 bg-white/[0.03]">AWS Nx PR #997</span>
                  <span className="px-2.5 py-1 border border-white/12 bg-white/[0.03]">Baaz Homes</span>
                </div>
                <div className="pt-2 flex flex-wrap items-center gap-5 text-[14px] font-medium">
                  <a
                    href="https://github.com/awslabs/nx-plugin-for-aws/pull/997"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 link-quiet-dark text-white"
                  >
                    <span>PR #997</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/blog/running-a-24b-llm-on-a-10gb-rtx-3080"
                    className="link-quiet-dark text-white/75"
                  >
                    Home-lab note →
                  </Link>
                </div>
              </Reveal>
              <Reveal variant="visual" className="lg:col-span-7 lg:order-2 order-1">
                <div className="aspect-[4/3] sm:aspect-[16/10] bg-[#06050d] border border-white/10 overflow-hidden">
                  <PixelVisual scene="tensor-torus" label="Rotating 3D halftone torus tensor core" />
                </div>
              </Reveal>
            </div>
          </div>

          {/* 05 · Now -> 2027: 3D Orbital Sensor Dome */}
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-12 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
              <Reveal variant="visual" className="lg:col-span-7">
                <div className="aspect-[4/3] sm:aspect-[16/10] bg-[#06050d] border border-white/10 overflow-hidden">
                  <PixelVisual scene="orbital-dome" label="3D tilted radar sensor dome with sweeping beam" />
                </div>
              </Reveal>
              <Reveal delay={90} className="lg:col-span-5 space-y-4">
                <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#a592ff]">
                  <span className="w-1.5 h-1.5 rounded-full border border-[#ffab85]" />
                  05 · Now → Jun 2027
                </p>
                <h3 className="spread-title text-white">
                  Evals, Agents &amp; Next.
                </h3>
                <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#c8c3d8]">
                  Agentic &amp; VLM evals at <strong className="text-white font-medium">Bower Labs</strong>, Slack/MCP guardrails with Abeyance, and cross-dataset drone-detector research.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10.5px] text-white/80">
                  <span className="px-2.5 py-1 border border-white/12 bg-white/[0.03]">Bower Labs</span>
                  <span className="px-2.5 py-1 border border-white/12 bg-white/[0.03]">Abeyance</span>
                  <span className="px-2.5 py-1 border border-white/12 bg-white/[0.03]">Cue</span>
                </div>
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
              </Reveal>
            </div>
          </div>
        </section>

        {/* LIGHT EDITORIAL INDEX: Experience, Work, Stack, Writing */}
        <div data-theme="light" className="bg-bg text-ink">
          {/* Work Experience: Crystal-clear, scannable roles */}
          <section
            id="experience"
            className="mx-auto max-w-[1280px] px-5 sm:px-8 pt-14 sm:pt-20 pb-12 sm:pb-16 border-b border-line scroll-mt-20"
          >
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7 sm:mb-10">
              <div>
                <p className="label text-ember-deep">Where I work</p>
                <h2 className="mt-1.5 sm:mt-2 section-title text-ink">Experience</h2>
              </div>
              <p className="font-mono text-[11px] sm:text-[11.5px] text-ink-3">
                4 active roles · Sydney, NSW
              </p>
            </Reveal>

            <div className="border-t border-line-strong divide-y divide-line">
              {/* ASIC */}
              <Reveal delay={0}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-8 py-6 sm:py-8">
                  <div className="lg:col-span-4 space-y-1">
                    <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.07em] text-ink-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-ember" />
                      <span>Mar 2025 – Present · Sydney</span>
                    </div>
                    <h3 className="font-voice text-[23px] sm:text-[25px] leading-[1.15] tracking-[-0.02em] text-ink">
                      ASIC
                    </h3>
                    <p className="text-[13.5px] sm:text-[14px] font-medium text-ink-2">
                      AI Developer, IT Cadet · Cloud Operations
                    </p>
                  </div>
                  <div className="lg:col-span-8 space-y-3">
                    <ul className="space-y-1.5 text-[14px] sm:text-[14.5px] leading-[1.55] text-ink-2">
                      <li>
                        Sole backend designer for an internal AI coding platform (<strong className="text-ink font-medium">120+ staff</strong>), cleared through federal cyber &amp; AI governance.
                      </li>
                      <li>
                        Built internal MCP/RAG assistants, observability dashboard, ephemeral K8s dev envs, emergency SMS, and post-quantum TLS 1.3.
                      </li>
                      <li>
                        Automated AWS tagging (<strong className="text-ink font-medium">~A$76k/yr saved</strong>); report weekly to the CTO and senior executives.
                      </li>
                    </ul>
                    <div className="hidden sm:flex flex-wrap gap-1.5">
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
              </Reveal>

              {/* Bower Labs */}
              <Reveal delay={60}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-8 py-6 sm:py-8">
                  <div className="lg:col-span-4 space-y-1">
                    <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.07em] text-ink-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-ember" />
                      <span>Dec 2026 – Present · Sydney</span>
                    </div>
                    <h3 className="font-voice text-[23px] sm:text-[25px] leading-[1.15] tracking-[-0.02em] text-ink">
                      Bower Labs
                    </h3>
                    <p className="text-[13.5px] sm:text-[14px] font-medium text-ink-2">
                      AI Engineering Intern · CSIRO Generation STEM
                    </p>
                  </div>
                  <div className="lg:col-span-8 space-y-3">
                    <ul className="space-y-1.5 text-[14px] sm:text-[14.5px] leading-[1.55] text-ink-2">
                      <li>
                        Agentic evals &amp; harness for a pre-seed startup (Microsoft, Atlassian, Google founders) turning lab video into research records.
                      </li>
                      <li>
                        Vision-language model testing on consented lab footage: frame sampling, prompts, schemas, and open-weight trials.
                      </li>
                    </ul>
                    <div className="hidden sm:flex flex-wrap gap-1.5">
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
              </Reveal>

              {/* AfterStrike */}
              <Reveal delay={120}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-8 py-6 sm:py-8">
                  <div className="lg:col-span-4 space-y-1">
                    <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.07em] text-ink-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-ember" />
                      <span>2026 – Present · Live</span>
                    </div>
                    <h3 className="font-voice text-[23px] sm:text-[25px] leading-[1.15] tracking-[-0.02em] text-ink">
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
                    <p className="text-[13.5px] sm:text-[14px] font-medium text-ink-2">
                      Side project
                    </p>
                  </div>
                  <div className="lg:col-span-8 space-y-2.5">
                    <ul className="space-y-1.5 text-[14px] sm:text-[14.5px] leading-[1.55] text-ink-2">
                      <li>
                        Built Firebreak (live Oct 2026): 9:30 am ranked list of overnight lightning ignitions for agencies, networks, and insurers.
                      </li>
                      <li>
                        Self-trained ML on 6,957 fires &amp; 16 yrs weather data (<strong className="text-ink font-medium">69–72%</strong> top-10% capture; ~3.4h ahead of NASA FIRMS).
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
              </Reveal>

              {/* Baaz Homes */}
              <Reveal delay={180}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-8 py-6 sm:py-8">
                  <div className="lg:col-span-4 space-y-1">
                    <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.07em] text-ink-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-ember" />
                      <span>2026 – Present · Sydney</span>
                    </div>
                    <h3 className="font-voice text-[23px] sm:text-[25px] leading-[1.15] tracking-[-0.02em] text-ink">
                      Baaz Homes Australia
                    </h3>
                    <p className="text-[13.5px] sm:text-[14px] font-medium text-ink-2">
                      Operations Lead
                    </p>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-[14px] sm:text-[14.5px] leading-[1.55] text-ink-2">
                      Day-to-day ops across <strong className="text-ink font-medium">two concurrent residential builds</strong>: trade scheduling, supplier procurement, and project financials.
                    </p>
                  </div>
                </article>
              </Reveal>
            </div>
          </section>

          {/* Selected Work */}
          <section
            id="projects"
            className="mx-auto max-w-[1280px] px-5 sm:px-8 py-14 sm:py-20 scroll-mt-20"
          >
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 sm:mb-9">
              <div>
                <p className="label text-ink-3">Index</p>
                <h2 className="mt-1.5 sm:mt-2 section-title text-ink">Selected work</h2>
              </div>
              <p className="font-mono text-[11px] sm:text-[11.5px] text-ink-3 hidden sm:block">
                8 shipped &amp; active builds
              </p>
            </Reveal>
            <Reveal delay={70}>
              <ProjectIndex />
            </Reveal>
          </section>

          {/* Compact Stack & Top Marks */}
          <section
            id="toolkit"
            className="mx-auto max-w-[1280px] px-5 sm:px-8 py-12 sm:py-16 border-t border-line scroll-mt-16"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <Reveal className="lg:col-span-7 space-y-4">
                <div className="flex items-baseline justify-between border-b border-line-strong pb-2.5">
                  <span className="label text-ink-3">Stack</span>
                  <span className="font-mono text-[10.5px] text-ink-3">
                    Baseline clearance
                  </span>
                </div>
                <dl className="divide-y divide-line">
                  {COMPACT_STACK.map((s) => (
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
              </Reveal>

              <Reveal delay={80} className="lg:col-span-5 space-y-4">
                <div className="flex items-baseline justify-between border-b border-line-strong pb-2.5">
                  <span className="label text-ink-3">UTS Marks</span>
                  <span className="font-mono text-[10.5px] text-ink-3">
                    86.92 WAM · GPA 6.58
                  </span>
                </div>
                <div className="divide-y divide-line">
                  {TOP_MARKS.map((row) => (
                    <div
                      key={row.subject}
                      className="flex items-center justify-between gap-4 py-2 sm:py-2.5 text-[13px] sm:text-[13.5px]"
                    >
                      <span className="text-ink">{row.subject}</span>
                      <span className="font-mono font-medium text-ink shrink-0">
                        {row.mark}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>

          {/* Compact Writing List */}
          <section
            id="writing"
            className="mx-auto max-w-[1280px] px-5 sm:px-8 py-12 sm:py-16 border-t border-line scroll-mt-16"
          >
            <Reveal className="flex items-end justify-between gap-4 mb-5 sm:mb-6">
              <div>
                <p className="label text-ink-3">Blog</p>
                <h2 className="mt-1.5 sm:mt-2 section-title text-ink">Writing</h2>
              </div>
              <Link
                href="/blog"
                className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-ink link-quiet"
              >
                <span>All posts</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </Reveal>

            <Reveal delay={70} className="border-t border-line">
              {latestPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 py-4 border-b border-line hover:bg-sunken/50 px-2 -mx-2 transition-colors"
                >
                  <span className="font-voice text-[18.5px] sm:text-[20px] leading-snug text-ink group-hover:text-ember-deep transition-colors">
                    {post.title}
                  </span>
                  <span className="font-mono text-[11px] sm:text-[11.5px] text-ink-3 shrink-0">
                    {formatShortDate(post.date)} · {post.readingTime} min
                  </span>
                </Link>
              ))}
            </Reveal>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
