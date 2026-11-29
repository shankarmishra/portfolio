"use client";
import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { usePausedOffscreen } from "./usePausedOffscreen";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/**
 * Infinite marquee whose speed reacts to scroll velocity and whose direction
 * flips with scroll direction.
 */
export default function Marquee({ items, speed = 2.2, className = "" }: { items: string[]; speed?: number; className?: string }) {
  const { ref, paused } = usePausedOffscreen<HTMLDivElement>();
  const reduce = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [0, 1000], [0, 5], { clamp: false });
  const dir = useRef(-1);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (paused || reduce) return;
    const f = factor.get();
    if (f < 0) dir.current = 1; else if (f > 0) dir.current = -1;
    const move = dir.current * speed * (delta / 1000) * (1 + Math.abs(f));
    base.set(base.get() + move);
  });

  const row = [...items, ...items];
  return (
    <div ref={ref} className={`relative flex overflow-hidden ${className}`} aria-hidden="true">
      <motion.div className="flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12" style={{ x }}>
        {[...row, ...row].map((t, i) => (
          <span key={i} className="flex shrink-0 items-center gap-8 md:gap-12">
            <span className="font-instrument text-[clamp(28px,5vw,64px)] leading-none whitespace-nowrap italic">{t}</span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ember md:h-2 md:w-2" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
