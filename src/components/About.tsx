"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import ScrollWords from "./ScrollWords";
import CountUp from "./CountUp";
import { EASE_OUT, SPRING, STAGGER } from "@/lib/motion";
import { profile } from "@/content/profile";

const CARDS = [
  { id: 1, url: "/photos/portrait-800.webp", caption: "Suit on, bugs off", rotation: -6, pos: "top-[0%] left-[2%]", drift: 46 },
  { id: 2, url: "/photos/whiteboard-800.webp", caption: "Design first, code second", rotation: 4, pos: "top-[6%] right-[4%]", drift: -34 },
  { id: 3, url: "/photos/cafe-800.webp", caption: "Good chai, better commits", rotation: -2, pos: "bottom-[0%] left-[14%]", drift: 22 },
  { id: 4, url: "/photos/coffee-800.webp", caption: "Between two deploys", rotation: 7, pos: "bottom-[2%] right-[8%]", drift: -50 },
];

const STATS = [
  { value: "1,144", label: "Tests on one codebase" },
  { value: "79", label: "API routes, built solo" },
  { value: "1,000+", label: "App downloads" },
];

const BIO =
  "I'm a Python and AI engineer who likes the messy middle of software: crooked phone scans of exam papers, half-typed sales notes, PDF menus nobody meant to parse. I build the agents, retrieval and APIs that make sense of it, and the boring critical parts around them: migrations, payments, kill switches and CI. Then I prove it works with tests.";

function Polaroid({ card, progress }: { card: (typeof CARDS)[number]; progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const y = useTransform(progress, [0, 1], [card.drift, -card.drift]);
  return (
    <motion.div style={reduce ? undefined : { y }} className={`absolute ${card.pos}`}>
      <motion.div
        variants={{ hidden: { y: 60, opacity: 0, rotate: 0 }, visible: { y: 0, opacity: 1, rotate: card.rotation, transition: SPRING.playful } }}
        whileHover={{ scale: 1.06, rotate: card.rotation * 0.35, zIndex: 30, transition: { duration: 0.3, ease: EASE_OUT } }}
        className="group relative w-[200px] cursor-pointer rounded-[2px] border border-white/10 bg-white p-3 pb-10 text-zinc-950 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.65)] xl:w-[215px]"
      >
        <span className="absolute top-2 left-1/2 z-20 h-3 w-3 -translate-x-1/2 rounded-full bg-ember shadow-[0_2px_5px_rgba(0,0,0,0.45)]" />
        <div className="relative mt-1 aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-zinc-100">
          <Image src={card.url} alt={card.caption} fill sizes="215px" className="object-cover grayscale transition-[filter,transform] duration-[600ms] ease-out group-hover:scale-[1.04] group-hover:grayscale-0" />
        </div>
        <p className="font-caveat mt-3 text-center text-[18px] tracking-wide text-[#444] select-none">{card.caption}</p>
      </motion.div>
    </motion.div>
  );
}

export default function About() {
  const section = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });

  return (
    <section
      ref={section}
      id="about"
      className="on-dark relative z-20 flex min-h-screen items-center overflow-hidden rounded-b-[32px] bg-ink px-5 py-[clamp(72px,10vw,150px)] text-white shadow-2xl md:rounded-b-[110px] md:px-6"
    >
      <div className="grid-rules-inverse pointer-events-none absolute inset-0 z-0" />
      <span className="mark absolute top-7 left-5 z-20 !text-zinc-500 md:left-8">01 · About</span>

      <div className="relative z-20 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-16">
        {/* photos */}
        <div className="relative w-full">
          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: STAGGER.loose } } }}
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            className="relative hidden h-[640px] w-full lg:block"
          >
            {CARDS.map((c) => <Polaroid key={c.id} card={c} progress={scrollYProgress} />)}
          </motion.div>

          <div className="lg:hidden">
            <div
              ref={strip}
              onScroll={() => { const el = strip.current; if (el) setIdx(Math.round(el.scrollLeft / (el.scrollWidth / CARDS.length))); }}
              className="scrollbar-none flex snap-x snap-mandatory gap-5 overflow-x-auto pt-2 pb-6"
              style={{ scrollPaddingInline: "0.25rem" }}
            >
              {CARDS.map((c, i) => (
                <motion.div key={c.id}
                  initial={{ opacity: 0, y: "28px" }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, ease: EASE_OUT, delay: i * STAGGER.normal }}
                  className="relative w-[min(74vw,260px)] shrink-0 snap-center rounded-[2px] bg-white p-3 pb-10 text-zinc-950 shadow-[0_16px_36px_-10px_rgba(0,0,0,0.6)]"
                  style={{ rotate: `${c.rotation * 0.45}deg` }}
                >
                  <span className="absolute top-2 left-1/2 z-20 h-3 w-3 -translate-x-1/2 rounded-full bg-ember shadow-[0_2px_5px_rgba(0,0,0,0.45)]" />
                  <div className="relative mt-1 aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-zinc-100">
                    <Image src={c.url} alt={c.caption} fill sizes="(max-width: 1024px) 74vw, 260px" className="object-cover" />
                  </div>
                  <p className="font-caveat mt-3 text-center text-[18px] tracking-wide text-[#444] select-none">{c.caption}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-1 flex items-center gap-2 px-1">
              {CARDS.map((c, i) => (
                <button key={c.id} aria-label={`Show photo ${i + 1}: ${c.caption}`} className="press h-6 grow"
                  onClick={() => { const el = strip.current; el?.scrollTo({ left: (el.scrollWidth / CARDS.length) * i, behavior: "smooth" }); }}>
                  <span className={`block h-[2px] w-full rounded-full transition-colors duration-300 ease-out ${i === idx ? "bg-violet" : "bg-white/15"}`} />
                </button>
              ))}
              <span className="font-poppins ml-2 text-[10px] font-bold tracking-[0.16em] text-zinc-600 tabular-nums">
                {String(idx + 1).padStart(2, "0")}/{String(CARDS.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        {/* text */}
        <div className="flex flex-col justify-center gap-6">
          <motion.h2
            initial={{ opacity: 0, y: "26px" }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-90px" }} transition={{ duration: 0.65, ease: EASE_OUT }}
            className="font-instrument leading-tight select-none"
          >
            <span className="block text-[clamp(26px,6vw,34px)] text-muted italic">Hi, I&apos;m</span>
            <span className="font-bricolage mt-1 block text-[clamp(44px,11vw,60px)] font-extrabold tracking-tight text-white not-italic">Shankar.</span>
          </motion.h2>

          <ScrollWords className="font-sora max-w-[46ch] text-[15px] leading-[1.85] text-[#9B9B9B] md:text-[16px]" text={BIO} />

          <motion.div
            initial={{ opacity: 0, y: "18px" }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, ease: EASE_OUT }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <span className="font-poppins rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-zinc-300 uppercase">
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-violet align-middle" />BCA final year · KCC ITM
            </span>
            <span className="font-poppins rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-zinc-300 uppercase">Mumbai · open to relocate</span>
          </motion.div>

          <div className="mt-4 grid grid-cols-3 gap-4 border-t border-zinc-800 pt-6 md:gap-8">
            {STATS.map((s, i) => (
              <motion.div key={s.label}
                initial={{ opacity: 0, y: "18px" }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, ease: EASE_OUT, delay: i * STAGGER.normal }}
                className="flex flex-col gap-1"
              >
                <span className="font-bricolage text-[clamp(28px,7vw,40px)] leading-none font-extrabold text-white tabular-nums"><CountUp value={s.value} /></span>
                <span className="font-poppins text-[10px] leading-tight font-medium tracking-[0.12em] text-[#9B9B9B] uppercase">{s.label}</span>
              </motion.div>
            ))}
          </div>
          <p className="font-sora text-[12.5px] text-zinc-500">{profile.education.degree}, {profile.education.school} · {profile.education.years}</p>
        </div>
      </div>

      <div className="font-instrument text-stroke-white pointer-events-none absolute bottom-[-8px] left-1/2 z-10 -translate-x-1/2 text-[18vw] leading-none uppercase italic opacity-25 select-none md:bottom-[-20px]">
        About
      </div>
    </section>
  );
}
