"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, MoveRight } from "lucide-react";
import Cover from "./Cover";
import ScrambleText from "./ScrambleText";
import { caseStudies, type CaseStudy } from "@/content/projects";
import { GSAP_EASE } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function GitHubMark({ size = 14 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>;
}

function Buttons({ p, compact = false }: { p: CaseStudy; compact?: boolean }) {
  const accent = p.color.accent;
  const ext = p.links[0];
  return (
    <div className="flex flex-wrap gap-3">
      <Link href={`/work/${p.slug}/`} data-tap className={`press font-poppins group/btn inline-flex items-center gap-2 rounded-full text-[10px] font-bold tracking-[0.14em] text-white uppercase ${compact ? "px-5 py-2.5" : "px-6 py-3"}`} style={{ backgroundColor: accent }}>
        Case study <ArrowUpRight size={14} className="transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
      </Link>
      {ext && (
        <a href={ext.href} target="_blank" rel="noopener noreferrer" data-tap className={`press font-poppins inline-flex items-center gap-2 rounded-full border text-[10px] font-bold tracking-[0.14em] uppercase ${compact ? "px-5 py-2.5" : "px-6 py-3"}`} style={{ borderColor: `${accent}66`, color: accent }}>
          {ext.label === "Source" ? <GitHubMark /> : <ArrowUpRight size={14} />}{ext.label}
        </a>
      )}
    </div>
  );
}

/* desktop panel inside the horizontal track */
function Panel({ p }: { p: CaseStudy }) {
  const accent = p.color.accent;
  return (
    <article className="h-panel group relative grid h-[min(78vh,720px)] w-[min(82vw,1180px)] shrink-0 grid-cols-[1.15fr_1fr] overflow-hidden rounded-[32px] border border-ink/10 bg-[#f1f1f1] shadow-[0_40px_90px_-50px_rgba(0,0,0,0.45)]">
      <Link href={`/work/${p.slug}/`} data-cursor="View" aria-label={`Read the ${p.title} case study`} className="relative block overflow-hidden">
        <Cover title={p.title} motif={p.motif} bg={p.color.bg} ink={p.color.ink} accent={accent} className="absolute inset-0 h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]" />
        <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: `linear-gradient(135deg, ${accent}30, transparent 60%)` }} />
      </Link>
      <div className="relative flex flex-col justify-between p-[clamp(28px,3vw,48px)]">
        <span className="font-bricolage text-stroke pointer-events-none absolute -top-6 right-4 text-[clamp(120px,14vw,220px)] leading-none font-extrabold select-none" style={{ WebkitTextStroke: `2px ${accent}40` }}>{p.index}</span>
        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="font-poppins text-[11px] font-bold tracking-[0.16em] uppercase tabular-nums" style={{ color: accent }}>{p.year}</span>
            <span className="h-px w-6 bg-muted/50" />
            <span className="mark">{p.context ? "Internship · " : ""}{p.category}</span>
          </div>
          <h3 className="font-bricolage mt-5 text-[clamp(34px,3.8vw,60px)] leading-[0.98] font-extrabold tracking-tight text-ink">{p.title}</h3>
          <p className="font-instrument mt-4 max-w-[30ch] text-[clamp(19px,1.7vw,25px)] leading-[1.3] text-ink/75 italic">{p.tagline}</p>
        </div>
        <div className="relative">
          <div className="grid grid-cols-3 gap-4 border-y border-ink/10 py-5">
            {p.results.slice(0, 3).map((r) => (
              <div key={r.label}>
                <p className="font-bricolage text-[clamp(22px,2.2vw,32px)] leading-none font-extrabold text-ink tabular-nums">{r.value}</p>
                <p className="font-poppins mt-2 text-[9px] leading-snug font-bold tracking-[0.12em] text-muted uppercase">{r.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {p.stack.slice(0, 7).map((t) => (
              <span key={t} className="font-poppins rounded-full px-3 py-1 text-[9.5px] font-bold tracking-[0.1em] uppercase" style={{ backgroundColor: `${accent}12`, color: accent }}>{t}</span>
            ))}
          </div>
          <div className="mt-6"><Buttons p={p} /></div>
        </div>
      </div>
    </article>
  );
}

/* mobile card */
function MobileCard({ p }: { p: CaseStudy }) {
  const accent = p.color.accent;
  return (
    <article className="m-card overflow-hidden rounded-[24px] border border-ink/10 bg-white/70">
      <Link href={`/work/${p.slug}/`} className="relative block aspect-[16/10] overflow-hidden">
        <Cover title={p.title} motif={p.motif} bg={p.color.bg} ink={p.color.ink} accent={accent} index={p.index} className="absolute inset-0 h-full w-full" />
      </Link>
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center gap-3">
          <span className="font-poppins text-[10px] font-bold tracking-[0.16em] uppercase" style={{ color: accent }}>{p.year}</span>
          <span className="h-px w-5 bg-muted/50" />
          <span className="mark">{p.category}</span>
        </div>
        <h3 className="font-bricolage text-[30px] leading-[1.02] font-extrabold tracking-tight">{p.title}</h3>
        <p className="font-sora text-[14px] leading-[1.7] text-muted">{p.tagline}</p>
        <div className="grid grid-cols-3 gap-3 border-y border-ink/10 py-3">
          {p.results.slice(0, 3).map((r) => (
            <div key={r.label}>
              <p className="font-bricolage text-[20px] leading-none font-extrabold tabular-nums">{r.value}</p>
              <p className="font-poppins mt-1 text-[8.5px] leading-snug font-bold tracking-[0.1em] text-muted uppercase">{r.label}</p>
            </div>
          ))}
        </div>
        <Buttons p={p} compact />
      </div>
    </article>
  );
}

export default function Projects() {
  const scope = useRef<HTMLElement>(null);
  const pinWrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.from(".projects-heading-part", { yPercent: 110, opacity: 0, duration: 0.9, stagger: 0.08, ease: GSAP_EASE.out, scrollTrigger: { trigger: ".projects-heading", start: "top 88%", toggleActions: "play none none reverse" } });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const t = track.current!;
        const dist = () => t.scrollWidth - window.innerWidth;
        if (reduce) return;
        const tween = gsap.to(t, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: pinWrap.current,
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set(bar.current, { scaleX: self.progress });
              setCurrent(Math.min(caseStudies.length - 1, Math.round(self.progress * (caseStudies.length - 1))));
            },
          },
        });
        // panels lean in slightly as they travel
        gsap.utils.toArray<HTMLElement>(".h-panel").forEach((panel) => {
          gsap.fromTo(panel, { rotate: 1.5, scale: 0.94 }, {
            rotate: 0, scale: 1, ease: "none",
            scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left right", end: "left 35%", scrub: true },
          });
        });
      });
      mm.add("(max-width: 1023px)", () => {
        gsap.utils.toArray<HTMLElement>(".m-card").forEach((el) => {
          gsap.from(el, { y: reduce ? 0 : 40, opacity: 0, duration: 0.8, ease: GSAP_EASE.outSoft, scrollTrigger: { trigger: el, start: "top 88%" } });
        });
      });
      return () => mm.revert();
    },
    { scope }
  );

  return (
    <section ref={scope} id="projects" className="relative z-20 bg-paper">
      <div className="grid-rules pointer-events-none absolute inset-0 z-0" />
      <span className="mark absolute top-7 left-5 z-10 md:left-8"><ScrambleText text="03 · Selected works" /></span>

      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-[clamp(76px,10vw,150px)] md:px-10">
        <div className="projects-heading flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-instrument text-[clamp(40px,7vw,88px)] leading-[1.02] tracking-tight text-ink italic">
            <span className="line-mask"><span className="projects-heading-part block">Selected</span></span>
            <span className="line-mask"><span className="projects-heading-part font-bricolage block font-extrabold tracking-tighter text-violet uppercase not-italic">Work</span></span>
          </h2>
          <p className="projects-heading-part font-sora max-w-[40ch] text-[14px] leading-relaxed text-muted">
            Six things I built end to end. Each one has a full case study: problem, architecture, decisions and numbers.
            <span className="mt-3 hidden items-center gap-2 font-semibold text-ink lg:flex">Keep scrolling, it moves sideways <MoveRight size={16} /></span>
          </p>
        </div>
      </div>

      {/* desktop: pinned horizontal track */}
      <div ref={pinWrap} className="relative z-10 hidden h-screen items-center overflow-hidden lg:flex">
        <div ref={track} className="flex items-center gap-[4vw] pr-[9vw] pl-[9vw] will-change-transform">
          {caseStudies.map((p) => <Panel key={p.slug} p={p} />)}
          <div className="flex h-[min(78vh,720px)] w-[28vw] shrink-0 flex-col items-start justify-center gap-6">
            <p className="font-instrument text-[clamp(32px,3.4vw,54px)] leading-[1.08] text-ink italic">More builds below, in the <span className="text-ember">archive</span>.</p>
            <a href="#archive" data-tap className="press font-poppins inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-[12px] font-bold tracking-[0.12em] text-white uppercase hover:bg-violet">Open archive <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="pointer-events-none absolute right-0 bottom-8 left-0 mx-auto flex max-w-6xl items-center gap-5 px-10">
          <span className="font-instrument text-[28px] leading-none text-ink italic tabular-nums">{String(current + 1).padStart(2, "0")}</span>
          <div className="h-px flex-1 overflow-hidden bg-ink/15"><div ref={bar} className="h-full w-full origin-left scale-x-0 bg-violet" /></div>
          <span className="font-instrument text-[28px] leading-none text-muted italic tabular-nums">{String(caseStudies.length).padStart(2, "0")}</span>
        </div>
      </div>

      {/* mobile / tablet: stacked cards */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col gap-6 px-5 pt-12 pb-[clamp(60px,10vw,100px)] lg:hidden">
        {caseStudies.map((p) => <MobileCard key={p.slug} p={p} />)}
      </div>
    </section>
  );
}
