"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useSpring, useMotionTemplate } from "framer-motion";
import { SPRING } from "@/lib/motion";

export default function Magnetic({ children, strength = 14, className = "" }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, SPRING.magnetic);
  const y = useSpring(0, SPRING.magnetic);
  const transform = useMotionTemplate`translate3d(${x}px, ${y}px, 0)`;
  const reset = () => { x.set(0); y.set(0); };
  return (
    <motion.span
      ref={ref}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set(((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * strength);
        y.set(((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * strength);
      }}
      onPointerLeave={reset}
      onPointerCancel={reset}
      style={{ transform, display: "inline-flex" }}
      className={className}
    >
      {children}
    </motion.span>
  );
}
