"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Sparkles, X } from "lucide-react";
import { retrieve, GATE, type Hit } from "@/lib/knowledge";
import { EASE_DRAWER } from "@/lib/motion";

type Msg = { role: "user" | "bot"; text: string; hits?: Hit[]; grounded?: boolean };

const SUGGEST = ["What did you build at Vizilare?", "Do you know FastAPI?", "Are you open to relocation?", "Show me your AI projects", "What's your salary expectation?"];

/** Opens via window.dispatchEvent(new CustomEvent("ask-open", { detail?: question })). */
export default function AskPortfolio() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [q, setQ] = useState("");
  const [thinking, setThinking] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const ask = (question: string) => {
    const text = question.trim();
    if (!text) return;
    setMsgs((m) => [...m, { role: "user", text }]);
    setQ("");
    setThinking(true);
    setTimeout(() => {
      const { hits, grounded } = retrieve(text);
      const reply = grounded
        ? hits.filter((h) => h.score >= GATE * 0.6).slice(0, 2).map((h) => h.chunk.answer).join("\n\n")
        : "I don't have that in my documents, so I won't guess. Try asking about projects, skills, experience or availability, or email Shankar directly.";
      setMsgs((m) => [...m, { role: "bot", text: reply, hits, grounded }]);
      setThinking(false);
    }, 450);
  };

  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      const d = (e as CustomEvent<string | undefined>).detail;
      if (d) ask(d);
      setTimeout(() => input.current?.focus(), 350);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("ask-open", onOpen);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("ask-open", onOpen); window.removeEventListener("keydown", onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" }); }, [msgs, thinking]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog" aria-modal="false" aria-label="Ask my portfolio"
          initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.35, ease: EASE_DRAWER }}
          className="fixed right-3 bottom-3 left-3 z-[70] flex max-h-[78svh] flex-col overflow-hidden rounded-[24px] border border-ink/10 bg-paper shadow-[0_40px_100px_-30px_rgba(0,0,0,0.5)] sm:left-auto sm:w-[420px] md:right-6 md:bottom-6"
          data-lenis-prevent
        >
          <div className="flex items-center justify-between border-b border-ink/10 bg-ink px-5 py-4 text-white">
            <div>
              <p className="font-bricolage flex items-center gap-2 text-[16px] font-bold"><Sparkles size={15} className="text-violet" /> Ask my portfolio</p>
              <p className="font-poppins mt-0.5 text-[9px] font-bold tracking-[0.14em] text-zinc-500 uppercase">runs in your browser · no LLM · nothing leaves this page</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close" className="press grid h-9 w-9 place-items-center rounded-full hover:bg-white/10"><X size={18} /></button>
          </div>

          <div ref={list} className="flex-1 space-y-4 overflow-y-auto p-5" aria-live="polite">
            {msgs.length === 0 && (
              <div>
                <p className="font-sora text-[13.5px] leading-relaxed text-muted">
                  A tiny retrieval system over this site&apos;s own content, built the same way as my RAG project: score the documents, show the evidence, and refuse when nothing is relevant.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {SUGGEST.map((s) => (
                    <button key={s} onClick={() => ask(s)} className="press rounded-full border border-ink/15 bg-white/70 px-3 py-1.5 text-left text-[12px] text-ink hover:border-violet hover:text-violet">{s}</button>
                  ))}
                </div>
              </div>
            )}
            {msgs.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-violet px-4 py-2.5 text-[13.5px] text-white">{m.text}</div>
              ) : (
                <div key={i} className="max-w-[92%]">
                  <div className={`rounded-2xl rounded-bl-md px-4 py-3 text-[13.5px] leading-relaxed whitespace-pre-line ${m.grounded ? "bg-white text-ink" : "bg-ember/10 text-ember"}`}>{m.text}</div>
                  {m.hits && (
                    <details className="mt-2 text-[11px] text-muted">
                      <summary className="font-poppins cursor-pointer text-[9.5px] font-bold tracking-[0.12em] uppercase">retrieval trace · gate {GATE}</summary>
                      <ul className="mt-2 space-y-1.5">
                        {m.hits.map((h) => (
                          <li key={h.chunk.id} className="flex items-center gap-2">
                            <span className={`w-10 shrink-0 font-mono tabular-nums ${h.score >= GATE ? "text-emerald-600" : ""}`}>{h.score.toFixed(2)}</span>
                            {h.chunk.href ? <Link href={h.chunk.href} className="truncate underline underline-offset-2 hover:text-ink" onClick={() => setOpen(false)}>{h.chunk.title}</Link> : <span className="truncate">{h.chunk.title}</span>}
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              )
            )}
            {thinking && (
              <div className="flex gap-1.5 px-2" aria-label="Searching">
                {[0, 1, 2].map((d) => <motion.span key={d} className="h-2 w-2 rounded-full bg-violet" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }} />)}
              </div>
            )}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); ask(q); }} className="flex items-center gap-2 border-t border-ink/10 p-3">
            <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask about projects, skills, availability…" aria-label="Your question"
              className="font-sora min-w-0 flex-1 rounded-full bg-white px-4 py-3 text-[13.5px] text-ink outline-none focus:ring-2 focus:ring-violet/40" />
            <button type="submit" aria-label="Ask" className="press grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-white hover:bg-violet"><ArrowUp size={18} /></button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
