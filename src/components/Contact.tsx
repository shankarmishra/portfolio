"use client";
import { useRef, useState } from "react";
import { motion, useMotionTemplate, useReducedMotion, useSpring } from "framer-motion";
import { Check, Copy, Download, Mail } from "lucide-react";
import Magnetic from "./Magnetic";
import { usePausedOffscreen } from "./usePausedOffscreen";
import { EASE_OUT } from "@/lib/motion";
import { profile } from "@/content/profile";

const BUBBLES = [
  { top: "10%", left: "15%", size: 8, duration: 5, delay: 0 },
  { top: "25%", left: "75%", size: 6, duration: 3, delay: 1.5 },
  { top: "45%", left: "10%", size: 10, duration: 7, delay: 0.5 },
  { top: "60%", left: "85%", size: 7, duration: 4.5, delay: 2 },
  { top: "80%", left: "20%", size: 9, duration: 6, delay: 1 },
  { top: "15%", left: "60%", size: 6, duration: 4, delay: 0.2 },
  { top: "35%", left: "30%", size: 8, duration: 5.5, delay: 1.2 },
  { top: "70%", left: "45%", size: 10, duration: 6.5, delay: 0.8 },
  { top: "50%", left: "65%", size: 8, duration: 3.5, delay: 2.5 },
  { top: "85%", left: "70%", size: 7, duration: 5, delay: 1.8 },
];

export default function Contact() {
  const { ref, paused } = usePausedOffscreen<HTMLElement>();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 90, damping: 20, mass: 0.4 });
  const y = useSpring(0, { stiffness: 90, damping: 20, mass: 0.4 });
  const transform = useMotionTemplate`translate3d(${x}px, ${y}px, 0)`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch { window.location.href = `mailto:${profile.email}`; }
  };

  return (
    <section
      ref={ref}
      id="contact"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left); y.set(e.clientY - r.top);
      }}
      className="on-violet relative flex min-h-[70svh] flex-col items-center justify-center overflow-hidden bg-violet px-5 py-24 text-white md:px-6"
    >
      {!reduce && (
        <motion.div aria-hidden="true" style={{ transform }} className="pointer-events-none absolute top-0 left-0 z-0 hidden h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 opacity-60 will-change-transform lg:block">
          <div className="h-full w-full rounded-full" style={{ background: "radial-gradient(circle, rgba(139,111,255,0.85) 0%, rgba(139,111,255,0.35) 35%, rgba(139,111,255,0) 70%)" }} />
        </motion.div>
      )}
      <span className="mark absolute top-7 left-5 z-10 !text-white/60 md:left-8">06 · Contact</span>
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        {BUBBLES.map((b, i) => (
          <span key={i} className="bubble absolute rounded-full bg-white/15" data-paused={paused}
            style={{ top: b.top, left: b.left, width: b.size, height: b.size, ["--bubble-duration" as string]: `${b.duration}s`, ["--bubble-delay" as string]: `${b.delay}s` }} />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.h2
          initial={{ opacity: 0, y: "28px" }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, ease: EASE_OUT }}
          className="font-instrument text-[clamp(38px,7.5vw,90px)] leading-[1.08] text-white italic"
        >
          Let&apos;s build something<br />
          <span className="font-bricolage font-extrabold tracking-tighter uppercase not-italic">that ships.</span>
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT }}
          className="font-sora mt-6 max-w-xl text-[15px] leading-relaxed text-white/75 md:text-[17px]">
          Open to full-time Python, AI and backend roles. Mumbai first, then Noida / Delhi NCR, and happy to relocate or work remote. I reply to every message.
        </motion.p>

        <div className="mt-11 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
          <Magnetic strength={9} className="w-full sm:w-auto">
            <a href={`mailto:${profile.email}?subject=Hi%20Shankar`} data-tap
              className="press font-poppins flex w-full items-center justify-center gap-3 rounded-full bg-white px-9 py-4 text-[13px] font-bold tracking-[0.1em] text-violet uppercase shadow-lg transition-colors duration-200 ease-out hover:bg-violet-mist sm:w-auto">
              Send a message <Mail size={16} />
            </a>
          </Magnetic>
          <Magnetic strength={9} className="w-full sm:w-auto">
            <a href={profile.resume} download="Shankar_Mishra_Resume.pdf" data-tap
              className="press font-poppins group flex w-full items-center justify-center gap-3 rounded-full border-2 border-white/50 px-9 py-4 text-[13px] font-bold tracking-[0.1em] text-white uppercase transition-[background-color,border-color] duration-200 ease-out hover:border-white hover:bg-white/10 sm:w-auto">
              Download résumé <Download size={16} className="transition-transform duration-200 ease-out group-hover:translate-y-0.5" />
            </a>
          </Magnetic>
        </div>

        <button onClick={copy} data-tap className="press font-poppins mt-8 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[12px] font-semibold tracking-[0.08em] text-white/65 transition-colors duration-200 ease-out hover:text-white">
          <span className="tabular-nums">{profile.email}</span>
          {copied ? <Check size={14} className="text-emerald-300" /> : <Copy size={14} />}
          <span className="sr-only" role="status">{copied ? "Email address copied to clipboard" : "Copy email address"}</span>
        </button>

        <div className="mt-6 flex gap-6">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="font-poppins underline-grow py-1 text-[11px] font-bold tracking-[0.16em] text-white/70 uppercase hover:text-white">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="font-poppins underline-grow py-1 text-[11px] font-bold tracking-[0.16em] text-white/70 uppercase hover:text-white">LinkedIn</a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="font-poppins underline-grow py-1 text-[11px] font-bold tracking-[0.16em] text-white/70 uppercase hover:text-white">Call</a>
        </div>
      </div>
    </section>
  );
}
