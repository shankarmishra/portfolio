"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_IN_OUT } from "@/lib/motion";

// The very first page load has the preloader; only later route changes get the curtain.
let firstMount = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [show] = useState(() => !firstMount);
  useEffect(() => {
    firstMount = false;
    if (show) window.scrollTo(0, 0);
  }, [show]);

  return (
    <>
      {show && !reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[9000] flex items-end justify-between bg-ink p-6 md:p-10"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          animate={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: EASE_IN_OUT, delay: 0.15 }}
        >
          <span className="font-bricolage flex items-center gap-2 text-base font-bold text-white lowercase">
            <span className="h-1.5 w-1.5 rounded-full bg-violet" />shankar.dev
          </span>
          <span className="font-instrument text-[clamp(40px,8vw,120px)] leading-none text-violet italic">loading…</span>
        </motion.div>
      )}
      {children}
    </>
  );
}
