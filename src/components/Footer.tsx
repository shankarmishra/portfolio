"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { profile } from "@/content/profile";
import GitHubPulse from "./GitHubPulse";

const LINKS = [
  { name: "GitHub", href: profile.github },
  { name: "LinkedIn", href: profile.linkedin },
];

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["18%", "0%"]);
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(0 0 100% 0)", "inset(0 0 0% 0)"]);

  return (
    <footer ref={ref} className="overflow-hidden border-t border-ink/10 bg-paper px-5 py-14 md:px-12 md:py-16" style={{ paddingBottom: "max(3.5rem, env(safe-area-inset-bottom))" }}>
      <div className="mx-auto flex max-w-6xl flex-col gap-12 md:gap-16">
        <div className="w-full text-center select-none">
          <motion.p style={reduce ? undefined : { y, clipPath }} className="font-instrument text-[clamp(46px,11.5vw,150px)] leading-none tracking-tighter text-ember uppercase italic" aria-hidden="true">
            Keep shipping
          </motion.p>
        </div>
        <GitHubPulse />
        <div className="flex flex-col items-center gap-7 border-t border-ink/10 pt-8 md:flex-row md:justify-between md:gap-8">
          <a href={`mailto:${profile.email}`} data-tap className="press font-poppins underline-grow relative py-1 text-xs font-bold tracking-[0.16em] text-muted uppercase transition-colors duration-200 ease-out hover:text-ink">
            {profile.email}
          </a>
          <div className="flex flex-wrap items-center justify-center gap-7">
            {LINKS.map((l) => (
              <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" data-tap className="press font-poppins underline-grow relative py-1 text-xs font-bold tracking-[0.16em] text-muted uppercase transition-colors duration-200 ease-out hover:text-ink">
                {l.name}
              </a>
            ))}
            <a href="#top" data-tap aria-label="Back to top" className="press hover-lift flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-200 ease-out hover:border-ink hover:bg-ink hover:text-white">
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
        <p className="font-sora text-center text-[11px] text-muted/70 md:text-left">© 2026 {profile.name} · designed and built by me with Next.js, GSAP and a lot of chai.</p>
      </div>
    </footer>
  );
}
