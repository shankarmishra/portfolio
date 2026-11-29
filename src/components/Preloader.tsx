"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE_IN_OUT } from "@/lib/motion";

const KEY = "sm-preloaded";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [skip, setSkip] = useState<boolean | null>(null);
  const fired = useRef(false);

  const finish = () => {
    if (fired.current) return;
    fired.current = true;
    document.body.style.overflow = "";
    window.__lenis?.start();
    onComplete();
  };

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    if (seen) { setSkip(true); finish(); return; }
    setSkip(false);
    try { sessionStorage.setItem(KEY, "1"); } catch {}

    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    const total = reduce ? 0 : 1400;
    const hold = reduce ? 0 : 220;
    const start = performance.now();
    let raf = 0;
    let t: ReturnType<typeof setTimeout>;
    const step = (now: number) => {
      const p = total === 0 ? 1 : Math.min((now - start) / total, 1);
      setCount(Math.round(100 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
      else t = setTimeout(() => setDone(true), hold);
    };
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); clearTimeout(t); document.body.style.overflow = ""; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  if (skip !== false) return null;

  return (
    <AnimatePresence onExitComplete={finish}>
      {!done && (
        <motion.div
          key="preloader"
          initial={false}
          exit={{ y: "-100%" }}
          transition={{ duration: reduce ? 0 : 0.8, ease: EASE_IN_OUT }}
          className="on-dark font-bricolage fixed inset-0 z-[9999] flex flex-col justify-between bg-ink p-6 text-white select-none md:p-12"
          aria-label="Loading"
          role="status"
        >
          <div className="flex w-full items-center justify-between">
            <span className="text-sm font-semibold tracking-tight text-zinc-400 lowercase">shankar.dev</span>
            <span className="text-[10px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">portfolio · 2026</span>
          </div>

          <motion.div exit={{ y: "-40%", opacity: 0 }} transition={{ duration: 0.8, ease: EASE_IN_OUT }} className="flex flex-col items-center justify-center">
            <span className="font-instrument text-[26vw] leading-none tracking-tighter text-violet italic md:text-[18vw]" style={{ fontVariantNumeric: "tabular-nums" }}>
              {count.toString().padStart(3, "0")}
            </span>
            <div className="mt-2 h-px w-[60vw] max-w-md overflow-hidden bg-white/15 md:mt-6">
              <div className="h-full w-full origin-left bg-violet" style={{ transform: `scaleX(${count / 100})` }} />
            </div>
          </motion.div>

          <div className="flex w-full items-end justify-between gap-4">
            <div className="flex flex-col gap-1 text-left">
              <span className="text-[10px] font-bold tracking-[0.16em] text-zinc-500 uppercase">python & ai engineer</span>
              <span className="text-xs font-medium text-zinc-300">compiling the good parts</span>
            </div>
            <div className="text-right">
              <span className="block text-[10px] font-bold tracking-[0.16em] text-zinc-500 uppercase">system state</span>
              <span className="text-xs font-medium text-zinc-300">{count < 100 ? "running tests…" : "all green"}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
