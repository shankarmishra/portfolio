"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import ScrambleText from "./ScrambleText";
import { EASE_OUT } from "@/lib/motion";

/* ---------- shared shell ---------- */
function Card({ k, title, claim, href, hrefLabel, className = "", dark = false, children }: {
  k: string; title: React.ReactNode; claim: string; href: string; hrefLabel: string; className?: string; dark?: boolean; children: React.ReactNode;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: "40px" }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: EASE_OUT }}
      className={`group relative flex flex-col overflow-hidden rounded-[28px] border ${dark ? "on-dark border-zinc-800 bg-ink text-white" : "border-ink/10 bg-[#ececec]"} ${className}`}
    >
      <div className="relative min-h-[260px] flex-1 overflow-hidden">{children}</div>
      <div className={`flex flex-col gap-2 border-t p-6 md:p-7 ${dark ? "border-zinc-800" : "border-ink/10"}`}>
        <div className="flex items-center justify-between gap-3">
          <span className={`font-poppins text-[10px] font-bold tracking-[0.18em] uppercase ${dark ? "text-zinc-500" : "text-muted"}`}>{k}</span>
          <Link href={href} data-cursor="Open" className={`font-poppins underline-grow inline-flex items-center gap-1 py-1 text-[10px] font-bold tracking-[0.14em] uppercase ${dark ? "text-violet" : "text-violet"}`}>
            {hrefLabel} <ArrowUpRight size={12} />
          </Link>
        </div>
        <h3 className="font-bricolage text-[clamp(24px,2.4vw,32px)] leading-[1.05] font-extrabold tracking-tight">{title}</h3>
        <p className={`font-sora max-w-[52ch] text-[14px] leading-[1.7] ${dark ? "text-zinc-400" : "text-muted"}`}>{claim}</p>
      </div>
    </motion.article>
  );
}

function useLoop(ref: React.RefObject<Element | null>, ms: number, steps: number) {
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % steps), ms);
    return () => clearInterval(id);
  }, [inView, reduce, ms, steps]);
  return { i, inView, reduce };
}

/* ---------- 1. agent + tools ---------- */
const TOOLS = [
  { name: "log_interaction", x: 70, y: 52, call: "log_interaction(hcp=\"Dr. Rao\", notes=…)" },
  { name: "edit_interaction", x: 330, y: 40, call: "edit_interaction(id=\"9f2c\", sentiment=\"positive\")" },
  { name: "search_interactions", x: 380, y: 160, call: "search_interactions(topic=\"dosage\", days=30)" },
  { name: "summarize_hcp_history", x: 250, y: 228, call: "summarize_hcp_history(hcp=\"Dr. Rao\")" },
  { name: "suggest_follow_ups", x: 60, y: 196, call: "suggest_follow_ups(hcp=\"Dr. Rao\", k=3)" },
];
const AX = 220, AY = 135;

function AgentDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const { i } = useLoop(ref, 1500, TOOLS.length);
  const log = [0, 1, 2].map((n) => TOOLS[(i - n + TOOLS.length * 3) % TOOLS.length]).reverse();
  return (
    <div ref={ref} className="absolute inset-0 flex flex-col">
      <div className="grid-rules-inverse pointer-events-none absolute inset-0" />
      <svg viewBox="0 0 460 270" className="relative mx-auto mt-4 w-full max-w-[560px] flex-1" aria-hidden="true">
        {TOOLS.map((t, n) => {
          const on = n === i;
          return (
            <g key={t.name}>
              <line x1={AX} y1={AY} x2={t.x} y2={t.y} stroke={on ? "#5B3FD4" : "rgba(255,255,255,0.14)"} strokeWidth={on ? 2 : 1} strokeDasharray={on ? "6 6" : "0"}>
                {on && <animate attributeName="stroke-dashoffset" from="24" to="0" dur="0.6s" repeatCount="indefinite" />}
              </line>
              {on && (
                <circle r="4" fill="#fff">
                  <animateMotion dur="0.9s" repeatCount="indefinite" path={`M${AX},${AY} L${t.x},${t.y}`} />
                </circle>
              )}
              <rect x={t.x - 62} y={t.y - 14} width="124" height="28" rx="14" fill={on ? "#5B3FD4" : "#1a1a1a"} stroke={on ? "#8B6FFF" : "rgba(255,255,255,0.12)"} />
              <text x={t.x} y={t.y + 4} textAnchor="middle" fontSize="10" fontFamily="var(--font-poppins-v), sans-serif" fontWeight="700" fill={on ? "#fff" : "#a1a1aa"}>{t.name}</text>
            </g>
          );
        })}
        <circle cx={AX} cy={AY} r="40" fill="#5B3FD4" opacity="0.18">
          <animate attributeName="r" values="40;50;40" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle cx={AX} cy={AY} r="32" fill="#0e0e0e" stroke="#5B3FD4" strokeWidth="2" />
        <text x={AX} y={AY - 2} textAnchor="middle" fontSize="11" fontFamily="var(--font-poppins-v), sans-serif" fontWeight="700" fill="#fff">LangGraph</text>
        <text x={AX} y={AY + 12} textAnchor="middle" fontSize="9" fontFamily="var(--font-poppins-v), sans-serif" fill="#a1a1aa">agent</text>
      </svg>
      <div className="relative mx-5 mb-4 rounded-xl border border-zinc-800 bg-black/60 p-3 font-mono text-[11px] leading-[1.7] md:mx-7">
        {log.map((t, n) => (
          <motion.div key={`${t.name}-${i}-${n}`} initial={n === 2 ? { opacity: 0, x: -8 } : false} animate={{ opacity: n === 2 ? 1 : 0.45, x: 0 }} className="truncate text-zinc-300">
            <span className="text-violet">→</span> {t.call}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ---------- 2. RAG with relevance gate ---------- */
const QUERIES = [
  { q: "What is the annual leave policy?", d: [0.41, 0.58, 1.32], ok: true },
  { q: "Who won the 2011 World Cup?", d: [1.18, 1.27, 1.41], ok: false },
];
const GATE = 0.9;

function RagDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const { i, reduce } = useLoop(ref, 5200, QUERIES.length);
  const cur = QUERIES[i];
  const [typed, setTyped] = useState(cur.q);
  useEffect(() => {
    if (reduce) { setTyped(cur.q); return; }
    setTyped("");
    let n = 0;
    const id = setInterval(() => { n++; setTyped(cur.q.slice(0, n)); if (n >= cur.q.length) clearInterval(id); }, 32);
    return () => clearInterval(id);
  }, [i, cur.q, reduce]);
  const typedDone = typed.length === cur.q.length;
  return (
    <div ref={ref} className="absolute inset-0 flex flex-col gap-3 p-5 md:p-7">
      <div className="rounded-xl border border-ink/10 bg-white px-4 py-3 font-mono text-[12px] text-ink shadow-sm">
        <span className="text-violet">?</span> {typed}<span className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-ink" />
      </div>
      <div className="flex flex-col gap-2">
        {cur.d.map((d, n) => {
          const pass = d < GATE;
          return (
            <motion.div key={`${i}-${n}`} initial={{ opacity: 0, y: 8 }} animate={typedDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }} transition={{ delay: 0.15 * n, duration: 0.4 }}
              className="flex items-center gap-3">
              <span className="font-poppins w-14 shrink-0 text-[9px] font-bold tracking-[0.12em] text-muted uppercase">chunk {n + 1}</span>
              <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-ink/[0.07]">
                <motion.div className="absolute inset-y-0 left-0 rounded-full" style={{ background: pass ? "#00bb7f" : "#d4d4d8" }}
                  initial={{ width: 0 }} animate={typedDone ? { width: `${Math.min(d / 1.5, 1) * 100}%` } : { width: 0 }} transition={{ delay: 0.15 * n + 0.1, duration: 0.6, ease: EASE_OUT }} />
                <span className="absolute inset-y-[-3px] w-px bg-ember" style={{ left: `${(GATE / 1.5) * 100}%` }} />
              </div>
              <span className={`w-10 text-right font-mono text-[11px] tabular-nums ${pass ? "text-emerald-600" : "text-muted"}`}>{d.toFixed(2)}</span>
            </motion.div>
          );
        })}
        <p className="font-poppins text-right text-[9px] font-bold tracking-[0.12em] text-ember uppercase">relevance gate · L2 &lt; {GATE}</p>
      </div>
      <AnimatePresence mode="wait">
        {typedDone && (
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.7 }}
            className={`mt-auto flex items-start gap-2 rounded-xl px-4 py-3 text-[12.5px] leading-snug ${cur.ok ? "bg-emerald-500/10 text-emerald-800" : "bg-ember/10 text-ember"}`}>
            {cur.ok ? <Check size={15} className="mt-0.5 shrink-0" /> : <X size={15} className="mt-0.5 shrink-0" />}
            {cur.ok ? "2 chunks pass. Streaming a grounded answer from the document…" : "Nothing close enough. Answer: not in the document. LLM never called."}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- 3. vision: crooked scan gets straightened and graded ---------- */
function VisionDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const { i, reduce } = useLoop(ref, 5600, 2);
  const [phase, setPhase] = useState(3);
  useEffect(() => {
    if (reduce) { setPhase(3); return; }
    setPhase(0);
    const t = [setTimeout(() => setPhase(1), 700), setTimeout(() => setPhase(2), 1900), setTimeout(() => setPhase(3), 3100)];
    return () => t.forEach(clearTimeout);
  }, [i, reduce]);
  const labels = ["Raw phone photo", "Corners found · warp + deskew", "OCR + rubric grading", "Graded · sent for review"];
  return (
    <div ref={ref} className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_20%,#ede9ff,transparent_60%)]">
      <span className="font-poppins absolute top-5 left-5 rounded-full bg-ink px-3 py-1 text-[9px] font-bold tracking-[0.14em] text-white uppercase md:top-6 md:left-7">{labels[phase]}</span>
      <motion.div
        className="relative h-[200px] w-[150px] rounded-md bg-white shadow-[0_20px_40px_-16px_rgba(0,0,0,0.35)]"
        animate={phase === 0 ? { rotate: -11, x: -18, y: 10, filter: "brightness(0.82) contrast(0.85)" } : { rotate: 0, x: 0, y: 0, filter: "brightness(1) contrast(1)" }}
        transition={{ duration: 0.9, ease: EASE_OUT }}
      >
        {phase >= 1 && ["-top-1.5 -left-1.5", "-top-1.5 -right-1.5", "-bottom-1.5 -left-1.5", "-bottom-1.5 -right-1.5"].map((p) => (
          <motion.span key={p} initial={{ scale: 0 }} animate={{ scale: 1 }} className={`absolute ${p} z-10 h-3 w-3 rounded-full border-2 border-violet bg-white`} />
        ))}
        <div className="flex flex-col gap-2.5 p-4 pt-5">
          {[90, 70, 84, 60, 78, 66, 88].map((w, n) => (
            <div key={n} className="flex items-center gap-2">
              <span className="h-1.5 rounded-full bg-zinc-300" style={{ width: `${w}%` }} />
              {phase >= 2 && n % 2 === 0 && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: n * 0.08 }} className="text-[11px] leading-none font-bold text-emerald-600">✓</motion.span>
              )}
            </div>
          ))}
        </div>
        {phase === 1 && (
          <motion.span className="absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-violet/30 to-transparent" initial={{ top: "-10%" }} animate={{ top: "100%" }} transition={{ duration: 1.1, ease: "linear" }} />
        )}
      </motion.div>
      <AnimatePresence>
        {phase === 3 && (
          <motion.div initial={{ opacity: 0, scale: 0.8, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ type: "spring", bounce: 0.35, duration: 0.6 }}
            className="absolute right-[12%] bottom-[16%] rounded-2xl bg-ink px-4 py-3 text-white shadow-xl">
            <p className="font-instrument text-[34px] leading-none">8.5<span className="text-[16px] text-zinc-400">/10</span></p>
            <p className="font-poppins mt-1 text-[8px] font-bold tracking-[0.14em] text-zinc-400 uppercase">step-level partial marks</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- 4. tests ---------- */
const DOTS = 120;
function TestsDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const { i, inView, reduce } = useLoop(ref, 6000, 2);
  const [n, setN] = useState(reduce ? DOTS : 0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setN(DOTS); return; }
    setN(0);
    let k = 0;
    const id = setInterval(() => { k += 3; setN(Math.min(k, DOTS)); if (k >= DOTS) clearInterval(id); }, 30);
    return () => clearInterval(id);
  }, [i, inView, reduce]);
  const count = Math.round((n / DOTS) * 1144);
  const done = n >= DOTS;
  return (
    <div ref={ref} className="absolute inset-0 flex flex-col p-5 md:p-7">
      <div className="grid-rules-inverse pointer-events-none absolute inset-0" />
      <div className="relative flex items-end justify-between gap-4">
        <div>
          <p className="font-bricolage text-[clamp(44px,5vw,72px)] leading-none font-extrabold tabular-nums">{count.toLocaleString("en-US")}</p>
          <p className="font-poppins mt-2 text-[10px] font-bold tracking-[0.14em] text-zinc-500 uppercase">pytest tests · 135 files</p>
        </div>
        <div className={`font-poppins flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] uppercase transition-colors ${done ? "bg-emerald-500/15 text-emerald-300" : "bg-zinc-800 text-zinc-400"}`}>
          <span className={`h-2 w-2 rounded-full ${done ? "bg-emerald-400" : "animate-pulse bg-amber-400"}`} />{done ? "CI passing" : "running…"}
        </div>
      </div>
      <div className="relative mt-5 grid flex-1 content-start gap-1.5" style={{ gridTemplateColumns: "repeat(20, minmax(0, 1fr))" }}>
        {Array.from({ length: DOTS }).map((_, k) => (
          <span key={k} className="aspect-square rounded-[3px] transition-colors duration-300" style={{ background: k < n ? (k % 17 === 0 ? "#5B3FD4" : "#00bb7f") : "rgba(255,255,255,0.07)" }} />
        ))}
      </div>
      <div className="relative mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] text-zinc-500">
        <span><span className="text-emerald-400">✓</span> 45 Playwright E2E</span>
        <span><span className="text-emerald-400">✓</span> GitHub Actions</span>
        <span><span className="text-violet">●</span> SQLite → PostgreSQL</span>
      </div>
    </div>
  );
}

/* ---------- section ---------- */
export default function Capabilities() {
  return (
    <section id="capabilities" className="relative overflow-hidden bg-paper px-5 py-[clamp(76px,10vw,150px)] md:px-10">
      <div className="grid-rules pointer-events-none absolute inset-0 z-0" />
      <span className="mark absolute top-7 left-5 z-10 md:left-8"><ScrambleText text="02 · What I build" /></span>
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-[clamp(40px,6vw,72px)] flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2 className="font-instrument text-[clamp(40px,7vw,88px)] leading-[1.02] tracking-tight text-ink italic">
            Not a list of skills.<br />
            <span className="font-bricolage font-extrabold tracking-tighter text-violet uppercase not-italic">Live proof.</span>
          </h2>
          <p className="font-sora max-w-[38ch] text-[14px] leading-relaxed text-muted">
            Each card below is a tiny running replay of something I actually built. Scroll slowly, they loop.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <Card dark k="LLM agents" className="lg:col-span-7" href="/work/aivoa/" hrefLabel="AIVOA case study"
            title={<>Agents that <span className="font-instrument font-normal text-violet italic">call tools</span>, not just chat.</>}
            claim="One LangGraph agent behind both a form and a chat box, routing to five typed tools that write real CRM records.">
            <AgentDemo />
          </Card>
          <Card k="Retrieval" className="lg:col-span-5" href="/work/mini-rag-qa/" hrefLabel="RAG case study"
            title={<>RAG that <span className="font-instrument font-normal text-violet italic">refuses</span> to guess.</>}
            claim="A distance gate in front of the LLM: if no chunk is close enough, the answer is 'not in the document' and the model is never called.">
            <RagDemo />
          </Card>
          <Card k="Computer vision" className="lg:col-span-5" href="/work/brahmai/" hrefLabel="BrahmAI case study"
            title={<>From a <span className="font-instrument font-normal text-violet italic">crooked photo</span> to a fair mark.</>}
            claim="ONNX corner detection, OpenCV deskew and clean-up, Textract OCR, then vision-LLM grading with step-level partial marks.">
            <VisionDemo />
          </Card>
          <Card dark k="Reliability" className="lg:col-span-7" href="/experience/" hrefLabel="Experience"
            title={<>Backends with <span className="font-instrument font-normal text-violet italic">proof</span> they work.</>}
            claim="1,144 pytest tests and 45 Playwright E2E tests in CI on a 79-route Flask product I built solo. Green before it ships.">
            <TestsDemo />
          </Card>
        </div>
      </div>
    </section>
  );
}
