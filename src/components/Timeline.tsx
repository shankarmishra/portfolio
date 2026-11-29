"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { timeline as CH, type Chapter } from "@/content/timeline";
import { GSAP_EASE } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const numColor = (c: Chapter) => (c.era === "ahead" ? "transparent" : c.era === "now" ? "#5B3FD4" : `rgba(212, 65, 26, ${c.heat})`);

function Layer({ dark, active }: { dark: boolean; active: number }) {
  return (
    <div className={`absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-4 md:px-6 ${dark ? "on-dark bg-ink text-paper" : "bg-paper text-ink"}`} aria-hidden={!dark}>
      <div className={`pointer-events-none absolute inset-0 ${dark ? "grid-rules-inverse" : "grid-rules"}`} />
      <span className={`mark absolute top-6 left-5 z-10 md:top-8 md:left-8 ${dark ? "!text-zinc-500" : ""}`}>04 · Timeline</span>
      <div className="relative z-10 flex w-full max-w-5xl flex-col justify-center">
        <div className="pointer-events-none mb-5 text-center select-none md:mb-9">
          <h2 className={`font-instrument text-[clamp(46px,15vw,150px)] leading-none tracking-tighter uppercase italic ${dark ? "text-stroke-white" : "text-stroke"}`}>Timeline</h2>
          <p className={`font-poppins mt-2 text-[10px] font-bold tracking-[0.18em] uppercase md:text-[11px] ${dark ? "text-violet" : "text-muted"}`}>
            {dark ? "Eight chapters, so far" : "Scroll to reveal"}
          </p>
        </div>

        <div className={`relative w-full border-t ${dark ? "border-zinc-800" : "border-ink/12"}`}>
          {dark && (
            <span className="absolute top-0 -left-3 hidden w-px origin-top bg-violet md:block"
              style={{ height: "100%", transform: `scaleY(${(active + 1) / CH.length})`, transition: "transform 400ms cubic-bezier(0.23,1,0.32,1)" }} />
          )}
          {CH.map((c, i) => {
            const on = dark && i === active;
            return (
              <div key={c.id} className={`${dark ? "archive-row" : ""} group border-b transition-colors duration-200 ease-out ${dark ? `border-zinc-900 ${on ? "bg-zinc-900/60" : "hover:bg-zinc-900/40"}` : "border-ink/8"}`}>
                <div className="hidden items-center justify-between gap-6 py-3.5 pr-3 pl-3 md:flex">
                  <div className="flex min-w-0 flex-1 items-center gap-5">
                    <span className="font-instrument shrink-0 text-xl italic tabular-nums" style={{ color: numColor(c), WebkitTextStroke: c.era === "ahead" ? `1px ${dark ? "#e4e4e4" : "#0e0e0e"}` : undefined }}>{c.id}</span>
                    <h3 className={`font-bricolage truncate text-lg font-medium tracking-tight transition-transform duration-200 ease-out lg:text-xl ${dark ? "" : "opacity-45"} ${on ? "translate-x-1" : "group-hover:translate-x-1"}`}>{c.title}</h3>
                  </div>
                  <div className="flex shrink-0 items-center gap-4 lg:gap-8">
                    <span className={`font-poppins rounded-full border px-3 py-1 text-[10px] font-bold tracking-[0.1em] uppercase ${dark ? "border-zinc-800 bg-zinc-900 text-zinc-400" : "border-ink/10 bg-ink/5 text-muted/50"}`}>{c.category}</span>
                    <span className={`font-sora hidden text-sm lg:block ${dark ? "text-zinc-500" : "text-muted/40"}`}>{c.tech}</span>
                    <span className={`font-instrument flex w-16 items-center justify-end gap-1.5 text-lg tabular-nums transition-colors duration-200 ease-out ${dark ? (on ? "text-white" : "text-zinc-400 group-hover:text-white") : "text-muted/40"}`}>
                      {c.year}
                      <ArrowUpRight size={16} className={`transition-[opacity,transform] duration-200 ease-out ${on ? "translate-x-0.5 -translate-y-0.5 opacity-100" : "opacity-0 group-hover:opacity-100"}`} />
                    </span>
                  </div>
                </div>
                <div className="px-1 py-2.5 md:hidden">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-instrument shrink-0 text-base italic tabular-nums" style={{ color: numColor(c), WebkitTextStroke: c.era === "ahead" ? `0.8px ${dark ? "#e4e4e4" : "#0e0e0e"}` : undefined }}>{c.id}</span>
                    <h3 className={`font-bricolage min-w-0 flex-1 text-[14px] leading-[1.25] font-semibold tracking-tight ${dark ? "text-paper" : "text-ink/45"}`}>{c.title}</h3>
                    <span className={`font-instrument shrink-0 text-[15px] tabular-nums ${dark ? (c.era === "now" ? "text-violet" : "text-zinc-400") : "text-muted/40"}`}>{c.year}</span>
                  </div>
                  <p className={`font-sora mt-0.5 truncate pl-[26px] text-[10.5px] ${dark ? "text-zinc-600" : "text-muted/35"}`}>{c.category} · {c.tech}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Timeline() {
  const scope = useRef<HTMLDivElement>(null);
  const reveal = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(reveal.current, { clipPath: "circle(150% at 50% 50%)" });
        gsap.set(".archive-row", { opacity: 1, y: 0 });
        setActive(CH.length - 1);
        return;
      }
      gsap
        .timeline({ scrollTrigger: { trigger: scope.current, start: "top top", end: "+=170%", pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true } })
        .fromTo(reveal.current, { clipPath: "circle(4% at 50% 50%)" }, { clipPath: "circle(150% at 50% 50%)", ease: "none", duration: 0.45 })
        .fromTo(".archive-row", { opacity: 0, y: 22 }, { opacity: 1, y: 0, stagger: 0.05, duration: 0.4, ease: GSAP_EASE.outSoft }, "-=0.22");
      let last = -1;
      const st = ScrollTrigger.create({
        trigger: scope.current, start: "top top", end: "+=170%",
        onUpdate: (self) => {
          const r = (self.progress - 0.45) / 0.55;
          const n = r <= 0 ? -1 : Math.min(CH.length - 1, Math.floor(r * CH.length));
          if (n !== last) { last = n; setActive(n); }
        },
      });
      return () => st.kill();
    },
    { scope }
  );

  return (
    <div ref={scope} id="timeline" className="relative z-30 h-[100svh] w-full overflow-hidden bg-paper">
      <Layer dark={false} active={-1} />
      <div ref={reveal} className="absolute inset-0 z-10" style={{ clipPath: "circle(4% at 50% 50%)" }}>
        <Layer dark active={active} />
      </div>
    </div>
  );
}
