"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Two-part cursor: a precise dot and a lagging ring that grows over interactive
 * elements. Any element with data-cursor="Label" shows that label in the ring.
 * Desktop pointer only; touch devices keep the native behaviour.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState("");
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");
    let lx = -100, ly = -100;
    const probe = (el: Element | null) => {
      const t = (el as HTMLElement | null)?.closest<HTMLElement>("[data-cursor], a, button, [role=tab], input, textarea");
      setHover(!!t);
      setLabel(t?.dataset.cursor ?? "");
    };
    const move = (e: PointerEvent) => {
      lx = e.clientX; ly = e.clientY;
      x.set(lx); y.set(ly);
      probe(e.target as Element);
    };
    // content moves under a still pointer while scrolling: re-check what is underneath
    let pending = false;
    const onScroll = () => {
      if (pending || lx < 0) return;
      pending = true;
      requestAnimationFrame(() => { pending = false; probe(document.elementFromPoint(lx, ly)); });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const dn = () => setDown(true);
    const up = () => setDown(false);
    const leave = () => { x.set(-100); y.set(-100); };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", dn);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", dn);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;
  const size = label ? 88 : hover ? 56 : 30;
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[10000] flex items-center justify-center rounded-full mix-blend-difference"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: size, height: size, scale: down ? 0.85 : 1, backgroundColor: label ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)", borderWidth: label ? 0 : 1.5 }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
      >
        <span className="pointer-events-none absolute inset-0 rounded-full border-[1.5px] border-white" style={{ opacity: label ? 0 : 1 }} />
        {label && <span className="font-poppins text-[10px] font-bold tracking-[0.14em] text-black uppercase">{label}</span>}
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[10001] h-1.5 w-1.5 rounded-full bg-white mix-blend-difference"
        style={{ x, y, translateX: "-50%", translateY: "-50%", opacity: label ? 0 : 1 }}
      />
    </>
  );
}
