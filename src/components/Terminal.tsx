"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import ScrambleText from "./ScrambleText";
import { caseStudies, archive } from "@/content/projects";
import { experience } from "@/content/experience";
import { profile, skills } from "@/content/profile";

type Line = { kind: "in" | "out" | "ok" | "err" | "accent"; text: string; href?: string };

const PROMPT = "shankar@portfolio:~$";
const CHIPS = ["help", "whoami", "projects", "open givara", "ask fastapi", "recruiter", "sudo hire-me"];

function run(raw: string): Line[] | "clear" {
  const cmd = raw.trim();
  const [head, ...rest] = cmd.split(/\s+/);
  const arg = rest.join(" ").toLowerCase();
  switch (head.toLowerCase()) {
    case "":
      return [];
    case "help":
      return [
        { kind: "accent", text: "available commands" },
        { kind: "out", text: "  whoami          who is this guy" },
        { kind: "out", text: "  projects        the six case studies" },
        { kind: "out", text: "  open <name>     open a case study, e.g. open aivoa" },
        { kind: "out", text: "  archive         everything else I built" },
        { kind: "out", text: "  experience      internships" },
        { kind: "out", text: "  stack           tools I use" },
        { kind: "out", text: "  contact         how to reach me" },
        { kind: "out", text: "  resume          download my résumé" },
        { kind: "out", text: "  ask <question>  ask my portfolio (in-browser RAG)" },
        { kind: "out", text: "  recruiter       the 30-second summary" },
        { kind: "out", text: "  clear           clear the screen" },
        { kind: "out", text: "  (there may be a sudo command hiding somewhere)" },
      ];
    case "whoami":
      return [
        { kind: "ok", text: `${profile.name}: ${profile.role}` },
        { kind: "out", text: "Builds LLM agents, RAG and production APIs in Python, plus the React around them." },
        { kind: "out", text: `${profile.location} · ${profile.availability}` },
      ];
    case "projects":
    case "ls":
      return [
        ...caseStudies.map((p) => ({ kind: "out" as const, text: `  ${p.index}  ${p.slug.padEnd(14)} ${p.tagline}` })),
        { kind: "accent", text: "try: open menusqr" },
      ];
    case "archive":
      return archive.map((a) => ({ kind: "out" as const, text: `  · ${a.title} (${a.category})`, href: a.links[0]?.href }));
    case "open":
    case "cd": {
      const hit = caseStudies.find((p) => p.slug.includes(arg) || p.title.toLowerCase().includes(arg));
      if (!arg || !hit) return [{ kind: "err", text: `open: no project matching "${arg}". try: projects` }];
      setTimeout(() => { window.location.href = `/work/${hit.slug}/`; }, 450);
      return [{ kind: "ok", text: `opening ${hit.title}…` }];
    }
    case "experience":
      return experience.flatMap((e) => [
        { kind: "ok" as const, text: `${e.period}  ${e.role} @ ${e.company}` },
        { kind: "out" as const, text: `  ${e.summary}` },
      ]);
    case "stack":
    case "skills":
      return skills.map((g) => ({ kind: "out" as const, text: `  ${g.group.padEnd(22)} ${g.items.join(", ")}` }));
    case "contact":
      return [
        { kind: "out", text: `  email     ${profile.email}`, href: `mailto:${profile.email}` },
        { kind: "out", text: `  github    ${profile.github.replace("https://", "")}`, href: profile.github },
        { kind: "out", text: `  linkedin  ${profile.linkedin.replace("https://www.", "")}`, href: profile.linkedin },
      ];
    case "resume":
    case "cv":
      setTimeout(() => window.open(profile.resume, "_blank"), 350);
      return [{ kind: "ok", text: "opening Shankar_Mishra_Resume.pdf…" }];
    case "sudo":
      if (arg.startsWith("hire")) {
        return [
          { kind: "accent", text: "[sudo] password for recruiter: ********" },
          { kind: "ok", text: "✓ permission granted. Excellent decision." },
          { kind: "out", text: `  next step: email ${profile.email} and we'll talk this week.` },
        ];
      }
      return [{ kind: "err", text: "sudo: nice try. maybe 'sudo hire-me'?" }];
    case "ask":
      window.dispatchEvent(new CustomEvent("ask-open", { detail: rest.join(" ") || undefined }));
      return [{ kind: "ok", text: "opening the portfolio assistant…" }];
    case "recruiter":
    case "hire":
      window.dispatchEvent(new CustomEvent("recruiter-open"));
      return [{ kind: "ok", text: "opening the 30-second view…" }];
    case "clear":
    case "cls":
      return "clear";
    case "ls -la":
      return [{ kind: "out", text: "secrets.txt: permission denied (it's just more tests)" }];
    default:
      return [{ kind: "err", text: `command not found: ${head}. type 'help'` }];
  }
}

export default function Terminal() {
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { once: true, margin: "-120px" });
  const [lines, setLines] = useState<Line[]>([{ kind: "out", text: "portfolio shell v1.0 · type 'help' or tap a command below" }]);
  const [value, setValue] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const [typing, setTyping] = useState(false);

  const exec = (cmd: string) => {
    const res = run(cmd);
    if (res === "clear") { setLines([]); return; }
    setLines((l) => [...l, { kind: "in", text: cmd }, ...res]);
    if (cmd.trim()) setHist((h) => [cmd, ...h].slice(0, 30));
    setHi(-1);
  };

  // autotype "whoami" once when it scrolls into view
  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { exec("whoami"); return; }
    const word = "whoami";
    let n = 0;
    setTyping(true);
    const id = setInterval(() => {
      n++;
      setValue(word.slice(0, n));
      if (n >= word.length) {
        clearInterval(id);
        setTimeout(() => { exec(word); setValue(""); setTyping(false); }, 350);
      }
    }, 110);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  useEffect(() => { scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" }); }, [lines]);

  const color = (k: Line["kind"]) => ({ in: "text-white", out: "text-zinc-400", ok: "text-emerald-400", err: "text-ember", accent: "text-violet" }[k]);

  return (
    <section id="terminal" className="relative overflow-hidden bg-paper px-5 py-[clamp(76px,10vw,140px)] md:px-10">
      <div className="grid-rules pointer-events-none absolute inset-0 z-0" />
      <span className="mark absolute top-7 left-5 z-10 md:left-8"><ScrambleText text="05 · Shell" /></span>
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="font-instrument text-[clamp(40px,6vw,80px)] leading-[1.02] text-ink italic">
            Prefer the<br /><span className="font-bricolage font-extrabold tracking-tighter text-violet uppercase not-italic">command line?</span>
          </h2>
          <p className="font-sora mt-5 max-w-[40ch] text-[14px] leading-relaxed text-muted">
            So do I. Everything on this site is also available from a tiny shell. Type <code className="rounded bg-ink/[0.07] px-1.5 py-0.5 font-mono text-ink">help</code> to start, or tap a command.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {CHIPS.map((c) => (
              <button key={c} onClick={() => { exec(c); input.current?.focus({ preventScroll: true }); }} data-tap
                className="press rounded-full border border-ink/15 bg-white/60 px-3.5 py-1.5 font-mono text-[12px] text-ink transition-colors hover:border-violet hover:text-violet">
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          ref={box}
          initial={{ opacity: 0, y: 40, rotateX: 8 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          style={{ transformPerspective: 1200 }}
          onClick={() => input.current?.focus({ preventScroll: true })}
          data-cursor="Type"
          className="on-dark overflow-hidden rounded-2xl border border-zinc-800 bg-[#0b0b0c] shadow-[0_50px_100px_-40px_rgba(91,63,212,0.55)]"
        >
          <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" /><span className="h-3 w-3 rounded-full bg-[#febc2e]" /><span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-[11px] text-zinc-500">~/shankar · zsh</span>
          </div>
          <div ref={scroller} className="h-[340px] overflow-y-auto p-5 font-mono text-[12.5px] leading-[1.75] md:h-[380px]" aria-live="polite" data-lenis-prevent>
            {lines.map((l, i) => (
              <div key={i} className={`whitespace-pre-wrap ${color(l.kind)}`}>
                {l.kind === "in" ? <><span className="text-violet">{PROMPT}</span> {l.text}</> : l.href ? <a href={l.href} target="_blank" rel="noopener noreferrer" className="underline decoration-zinc-700 underline-offset-4 hover:text-white">{l.text}</a> : l.text}
              </div>
            ))}
            <form
              className="flex items-center gap-2"
              onSubmit={(e) => { e.preventDefault(); if (typing) return; exec(value); setValue(""); }}
            >
              <label htmlFor="term-in" className="shrink-0 text-violet">{PROMPT}</label>
              <input
                id="term-in" ref={input} value={value} autoComplete="off" spellCheck={false} aria-label="Terminal command"
                onChange={(e) => !typing && setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowUp") { e.preventDefault(); const n = Math.min(hi + 1, hist.length - 1); if (hist[n] !== undefined) { setHi(n); setValue(hist[n]); } }
                  if (e.key === "ArrowDown") { e.preventDefault(); const n = hi - 1; setHi(n); setValue(n >= 0 ? hist[n] : ""); }
                }}
                className="min-w-0 flex-1 bg-transparent text-white caret-violet outline-none"
              />
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
