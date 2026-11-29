"use client";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Magnetic from "./Magnetic";
import LiveClock from "./LiveClock";
import ParticleName from "./ParticleName";
import { GSAP_EASE } from "@/lib/motion";
import { profile } from "@/content/profile";

gsap.registerPlugin(useGSAP);

const NAME = "SHANKAR";

export default function Hero({ loaded }: { loaded: boolean }) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!loaded) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(".hero-anim", { opacity: 1, y: 0 });
        return;
      }
      gsap
        .timeline({ defaults: { ease: GSAP_EASE.out } })
        .from(".hero-line", { yPercent: 115, duration: 0.95, stagger: 0.07 })
        .from(".hero-rule", { scaleX: 0, duration: 0.9, ease: GSAP_EASE.inOut }, "-=0.7")
        .from(".hero-photo", { yPercent: 18, rotate: 0, opacity: 0, duration: 1, ease: GSAP_EASE.outSoft }, "-=0.8")
        .from(".hero-fade", { opacity: 0, y: 18, duration: 0.7, stagger: 0.06, ease: GSAP_EASE.outSoft }, "-=0.6");
    },
    { dependencies: [loaded], scope }
  );

  return (
    <section
      ref={scope}
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-paper px-5 md:justify-center md:px-10 lg:px-20 xl:px-28"
      style={{ paddingTop: "calc(var(--nav-h) + 2rem)", paddingBottom: "max(2rem, env(safe-area-inset-bottom))", visibility: loaded ? "visible" : "hidden" }}
    >
      <div className="grid-rules pointer-events-none absolute inset-0 z-0" />

      <div className="mark hero-fade absolute top-[calc(var(--nav-h)+18px)] left-5 z-10 flex items-center gap-2 md:left-10 lg:left-20 xl:left-28">
        Mumbai, IN <span className="h-px w-4 bg-muted/50" /> <LiveClock />
      </div>

      {/* polaroid portrait, desktop only (upgrade over the reference) */}
      <figure className="hero-photo pointer-events-auto absolute top-[calc(var(--nav-h)+56px)] right-10 z-10 hidden w-[200px] rotate-[5deg] rounded-[2px] bg-white p-3 pb-9 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out hover:rotate-[1deg] hover:scale-[1.04] lg:block xl:right-28 xl:w-[230px]">
        <span className="absolute top-2 left-1/2 z-20 h-3 w-3 -translate-x-1/2 rounded-full bg-ember shadow-[0_2px_5px_rgba(0,0,0,0.45)]" />
        <div className="relative mt-1 aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-zinc-200">
          <Image src="/photos/portrait-800.webp" alt="Shankar Mishra" fill priority sizes="230px" className="object-cover" />
        </div>
        <figcaption className="font-caveat mt-2.5 text-center text-[18px] text-[#444]">that&apos;s me, hi!</figcaption>
      </figure>

      <div className="relative z-10 flex flex-col">
        <h1 className="flex flex-col">
          <span className="line-mask">
            <span className="hero-line font-instrument block text-[clamp(26px,4.5vw,68px)] leading-[1.15] text-violet italic">introducing</span>
          </span>
          <span className="hero-name block w-full lg:max-w-[74%]">
            <ParticleName text={NAME} start={loaded} />
          </span>
          <span className="sr-only">Shankar Mishra</span>
          <span className="line-mask mt-1 md:mt-2">
            <span className="hero-line font-bricolage block text-[clamp(19px,3.5vw,50px)] leading-[1.12] font-extrabold tracking-tight text-ink uppercase">
              Python & AI <span className="font-instrument font-normal text-violet normal-case italic">engineer</span> & builder.
            </span>
          </span>
        </h1>

        <div className="hero-rule mt-6 h-px w-full origin-left bg-ink/15 md:mt-8" />

        <div className="mt-6 flex flex-col gap-7 md:mt-8 md:flex-row md:items-end md:justify-between md:gap-12">
          <p className="hero-fade font-sora max-w-[46ch] text-[14px] leading-[1.7] text-muted md:text-[13.5px]">
            I build LLM agents, retrieval systems and production APIs in Python, and the React products around them. Scanned exam papers, sales-rep notes, restaurant menus: messy input in, reliable software out.
            <span className="mt-2 hidden text-[11px] text-muted/70 italic lg:block">(go on, run your cursor through my name)</span>
          </p>
          <div className="flex flex-col gap-5 md:items-end">
            <div className="hero-fade flex items-center gap-2.5">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500" style={{ animation: "live-ping 2.4s ease-out infinite" }} />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="mark">{profile.availability}</span>
            </div>
            <div className="hero-fade flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Magnetic strength={10}>
                <a href="#projects" data-tap className="press font-poppins group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 text-[12px] font-bold tracking-[0.12em] text-white uppercase transition-colors duration-200 ease-out hover:bg-violet sm:w-auto">
                  View my work
                  <ArrowUpRight size={15} className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
              <a href={profile.resume} target="_blank" rel="noopener" data-tap className="press font-poppins underline-grow relative inline-flex items-center justify-center gap-1.5 self-center py-2 text-[12px] font-semibold tracking-[0.1em] text-muted uppercase transition-colors duration-200 ease-out hover:text-ink">
                Résumé ↗
              </a>
              <a href="#about" data-tap className="press font-poppins underline-grow relative inline-flex items-center justify-center gap-1.5 self-center py-2 text-[12px] font-semibold tracking-[0.1em] text-muted uppercase transition-colors duration-200 ease-out hover:text-ink">
                About me
              </a>
            </div>
          </div>
        </div>

        <p className="hero-fade font-instrument mt-5 text-[13px] leading-[1.6] text-muted italic md:mt-4">(a lot of late nights & far too many green test runs)</p>
      </div>

      <div className="hero-fade pointer-events-none absolute right-5 bottom-8 z-10 hidden flex-col items-center gap-2 md:right-10 md:flex lg:right-20 xl:right-28">
        <span className="mark text-[9px] [writing-mode:vertical-rl]">Scroll</span>
        <div className="relative h-12 w-px overflow-hidden bg-ink/15">
          <div className="absolute top-0 left-0 h-1/2 w-full bg-violet" style={{ animation: "rule-drop 1.6s ease-in-out infinite" }} />
        </div>
      </div>
      <div className="hero-fade pointer-events-none mt-8 flex justify-center md:hidden"><ArrowDown size={16} className="text-muted" /></div>
    </section>
  );
}
