"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Cover from "./Cover";
import ScrambleText from "./ScrambleText";
import { archive, type Category } from "@/content/projects";
import { profile } from "@/content/profile";
import { EASE_OUT } from "@/lib/motion";

const FILTERS: ("All" | Category)[] = ["All", "AI / Python", "Full-stack", "Mobile"];

export default function Archive() {
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  const [hover, setHover] = useState<number | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const area = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });
  const items = archive.filter((a) => f === "All" || a.category === f);
  const shown = hover !== null ? items[hover] : null;

  return (
    <section id="archive" className="relative overflow-hidden bg-paper px-5 py-[clamp(76px,10vw,140px)] md:px-10">
      <div className="grid-rules pointer-events-none absolute inset-0 z-0" />
      <span className="mark absolute top-7 left-5 z-10 md:left-8"><ScrambleText text="03b · Archive" /></span>
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-instrument text-[clamp(40px,6.5vw,84px)] leading-none text-ink italic">
            The <span className="font-bricolage font-extrabold tracking-tighter text-ember uppercase not-italic">archive</span>
          </h2>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {FILTERS.map((x) => (
              <button key={x} role="tab" aria-selected={f === x} onClick={() => { setF(x); setHover(null); }} data-tap
                className={`press font-poppins rounded-full border px-4 py-2 text-[10px] font-bold tracking-[0.14em] uppercase transition-colors duration-200 ${f === x ? "border-ink bg-ink text-white" : "border-ink/15 text-muted hover:border-ink hover:text-ink"}`}>
                {x} <span className="opacity-50">{x === "All" ? archive.length : archive.filter((a) => a.category === x).length}</span>
              </button>
            ))}
          </div>
        </div>

        <div
          ref={area}
          className="relative mt-12 border-t border-ink/15"
          onPointerMove={(e) => { const r = area.current!.getBoundingClientRect(); x.set(e.clientX - r.left); y.set(e.clientY - r.top); }}
          onPointerLeave={() => setHover(null)}
        >
          {/* floating preview, desktop pointer only */}
          <motion.div className="pointer-events-none absolute top-0 left-0 z-20 hidden w-[340px] lg:block" style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}>
            <AnimatePresence mode="popLayout">
              {shown && (
                <motion.div key={shown.title} initial={{ opacity: 0, scale: 0.85, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, ease: EASE_OUT }} className="aspect-[16/10] overflow-hidden rounded-2xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)]">
                  <Cover title={shown.title} motif={shown.motif} bg={`${shown.color}22`} ink="#0e0e0e" accent={shown.color} className="h-full w-full bg-white" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <ul>
            {items.map((a, i) => {
              const isOpen = open === a.title;
              return (
                <li key={a.title} className="border-b border-ink/15">
                  <button
                    data-cursor="Open"
                    onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}
                    onClick={() => setOpen(isOpen ? null : a.title)}
                    aria-expanded={isOpen}
                    className="group grid w-full grid-cols-[34px_1fr_auto] items-center gap-4 py-5 text-left md:grid-cols-[48px_1.2fr_1fr_80px] md:gap-6 md:py-6"
                    style={{ opacity: hover === null || hover === i ? 1 : 0.4, transition: "opacity 300ms ease-out" }}
                  >
                    <span className="font-instrument text-[18px] text-muted italic tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-bricolage text-[clamp(22px,3.4vw,44px)] leading-[1.05] font-extrabold tracking-tight text-ink transition-transform duration-300 ease-out group-hover:translate-x-3" style={{ color: hover === i ? a.color : undefined }}>
                      {a.title}
                    </span>
                    <span className="font-poppins hidden text-[10px] font-bold tracking-[0.12em] text-muted uppercase md:block">{a.category} · {a.stack.slice(0, 3).join(" / ")}</span>
                    <span className="flex items-center justify-end gap-2">
                      <span className="font-instrument text-[18px] text-muted italic">{a.year}</span>
                      <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/15 transition-transform duration-300" style={{ transform: isOpen ? "rotate(45deg)" : "none" }}>+</span>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE_OUT }} className="overflow-hidden">
                        <div className="grid gap-6 pb-8 md:grid-cols-[48px_1.2fr_1fr_80px] md:gap-6">
                          <span className="hidden md:block" />
                          <div>
                            <p className="font-sora max-w-[52ch] text-[15px] leading-[1.75] text-ink/75">{a.description}</p>
                            <div className="mt-5 flex flex-wrap gap-4">
                              {a.links.map((l) => (
                                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="press font-poppins inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[10px] font-bold tracking-[0.14em] text-white uppercase" style={{ backgroundColor: a.color }}>
                                  {l.label} <ArrowUpRight size={13} />
                                </a>
                              ))}
                            </div>
                          </div>
                          <div className="flex flex-wrap content-start gap-1.5">
                            {a.stack.map((s) => <span key={s} className="font-poppins rounded-full bg-ink/[0.06] px-3 py-1 text-[9.5px] font-bold tracking-[0.1em] text-muted uppercase">{s}</span>)}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-14 flex flex-col items-center gap-5 text-center">
          <p className="font-sora text-sm text-muted">There is more in the repos.</p>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" data-tap
            className="press font-poppins group inline-flex items-center gap-3 rounded-full border border-ink px-9 py-4 text-[12px] font-bold tracking-[0.12em] text-ink uppercase transition-[background-color,color] duration-300 ease-out hover:bg-ink hover:text-white">
            More on GitHub <ArrowUpRight size={16} className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
