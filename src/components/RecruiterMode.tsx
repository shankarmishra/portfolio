"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Briefcase, Check, Copy, Download, Mail, X } from "lucide-react";
import CountUp from "./CountUp";
import { caseStudies } from "@/content/projects";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { EASE_DRAWER, EASE_OUT } from "@/lib/motion";

const NUMBERS = [
  { value: "1,144", label: "pytest tests on a product I built solo" },
  { value: "79", label: "Flask API routes, same product" },
  { value: "112/194", label: "commits on GIVARA Care, top on team" },
  { value: "325", label: "commits building menusqr.in end to end" },
  { value: "1,000+", label: "downloads of the DocNish app" },
  { value: "6", label: "full case studies on this site" },
];
const TOP = ["brahmai", "givara-care", "aivoa"];
const CORE = ["Python", "FastAPI", "Flask", "Django", "LangGraph", "RAG / FAISS", "OpenCV", "PostgreSQL", "Node.js", "React", "TypeScript", "Docker", "pytest", "Playwright"];

const summary = () =>
  [
    `${profile.name} · ${profile.role}`,
    `${profile.location} · ${profile.availability} · ${profile.relocation}`,
    "",
    ...experience.map((e) => `- ${e.role}, ${e.company} (${e.period}): ${e.summary}`),
    "",
    "Highlights:",
    ...NUMBERS.slice(0, 5).map((n) => `- ${n.value} ${n.label}`),
    "",
    `Core stack: ${CORE.join(", ")}`,
    `Email: ${profile.email} · Phone: ${profile.phone}`,
    `GitHub: ${profile.github} · LinkedIn: ${profile.linkedin}`,
  ].join("\n");

/** One-screen summary for hiring managers. Opens from the pill, ?recruiter=1, or a "recruiter-open" event. */
export default function RecruiterMode() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("recruiter") === "1") setTimeout(() => setOpen(true), 600);
    const onOpen = () => setOpen(true);
    window.addEventListener("recruiter-open", onOpen);
    return () => window.removeEventListener("recruiter-open", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sheet.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;
      const f = sheet.current?.querySelectorAll<HTMLElement>("a[href], button");
      if (!f?.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.__lenis?.start(); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(summary()); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4, duration: 0.6, ease: EASE_OUT }}
        data-cursor="30 sec"
        className="press font-poppins fixed bottom-5 left-1/2 z-[55] flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-ink px-4 py-2.5 text-[10.5px] font-bold tracking-[0.12em] text-white uppercase shadow-[0_16px_40px_-12px_rgba(0,0,0,0.55)] hover:bg-violet md:bottom-6"
      >
        <Briefcase size={14} /> Recruiter? 30-sec view
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/50 backdrop-blur-sm md:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div
              ref={sheet} role="dialog" aria-modal="true" aria-label="Recruiter summary"
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.5, ease: EASE_DRAWER }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-t-[28px] bg-paper md:rounded-[28px]"
            >
              <div className="on-dark relative overflow-hidden bg-ink p-6 text-white md:p-10">
                <div className="grid-rules-inverse pointer-events-none absolute inset-0" />
                <button onClick={() => setOpen(false)} aria-label="Close" className="press absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"><X size={18} /></button>
                <p className="font-poppins relative text-[10px] font-bold tracking-[0.18em] text-violet uppercase">The 30-second version</p>
                <h2 className="font-bricolage relative mt-3 text-[clamp(32px,5vw,56px)] leading-[0.95] font-extrabold tracking-tight">{profile.name}</h2>
                <p className="font-instrument relative mt-2 text-[clamp(20px,2.4vw,28px)] text-zinc-300 italic">{profile.role}</p>
                <div className="relative mt-5 flex flex-wrap gap-2">
                  <span className="font-poppins flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-emerald-300 uppercase"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />{profile.availability}</span>
                  <span className="font-poppins rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-zinc-300 uppercase">{profile.location} · open to relocate / remote</span>
                  <span className="font-poppins rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-zinc-300 uppercase">BCA · 2026</span>
                </div>
              </div>

              <div className="p-6 md:p-10">
                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 md:grid-cols-3">
                  {NUMBERS.map((n) => (
                    <div key={n.label} className="bg-paper p-4 md:p-5">
                      <p className="font-bricolage text-[clamp(26px,3vw,38px)] leading-none font-extrabold tabular-nums"><CountUp value={n.value} duration={900} /></p>
                      <p className="font-sora mt-2 text-[12px] leading-snug text-muted">{n.label}</p>
                    </div>
                  ))}
                </div>

                <p className="mark mt-8">Experience</p>
                <ul className="mt-3 space-y-2">
                  {experience.map((e) => (
                    <li key={e.company} className="font-sora text-[14px] leading-relaxed text-ink/80"><span className="font-semibold text-ink">{e.role}</span>, {e.company} <span className="text-muted">({e.period})</span></li>
                  ))}
                </ul>

                <p className="mark mt-8">Read first</p>
                <div className="mt-3 grid gap-3 md:grid-cols-3">
                  {TOP.map((slug) => caseStudies.find((c) => c.slug === slug)!).map((p) => (
                    <Link key={p.slug} href={`/work/${p.slug}/`} onClick={() => setOpen(false)} className="hover-lift group rounded-2xl border border-ink/10 bg-white/60 p-4">
                      <span className="font-poppins text-[9.5px] font-bold tracking-[0.14em] uppercase" style={{ color: p.color.accent }}>{p.category}</span>
                      <p className="font-bricolage mt-1 flex items-center justify-between text-[18px] font-extrabold">{p.title}<ArrowUpRight size={16} className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></p>
                      <p className="font-sora mt-1 text-[12.5px] leading-snug text-muted">{p.tagline}</p>
                    </Link>
                  ))}
                </div>

                <p className="mark mt-8">Core stack</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {CORE.map((s) => <span key={s} className="font-poppins rounded-full bg-ink/[0.06] px-3 py-1 text-[10px] font-bold tracking-[0.1em] text-ink/70 uppercase">{s}</span>)}
                </div>

                <div className="mt-9 flex flex-wrap gap-3">
                  <a href={`mailto:${profile.email}?subject=Interview%20with%20Shankar`} className="press font-poppins inline-flex items-center gap-2 rounded-full bg-violet px-6 py-3.5 text-[11px] font-bold tracking-[0.12em] text-white uppercase"><Mail size={15} /> Email Shankar</a>
                  <a href={profile.resume} download="Shankar_Mishra_Resume.pdf" className="press font-poppins inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[11px] font-bold tracking-[0.12em] text-white uppercase"><Download size={15} /> Résumé PDF</a>
                  <button onClick={copy} className="press font-poppins inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-[11px] font-bold tracking-[0.12em] text-ink uppercase hover:border-ink">
                    {copied ? <Check size={15} className="text-emerald-600" /> : <Copy size={15} />}{copied ? "Copied" : "Copy summary"}
                  </button>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="font-poppins underline-grow inline-flex items-center gap-1 self-center py-1 text-[11px] font-bold tracking-[0.12em] text-muted uppercase hover:text-ink">LinkedIn <ArrowUpRight size={13} /></a>
                </div>
                <span className="sr-only" role="status">{copied ? "Summary copied to clipboard" : ""}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
