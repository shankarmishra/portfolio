"use client";
import { useEffect, useRef, useState } from "react";

type P = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; s: number };

/**
 * The name, rendered as particles. Each particle has a "home" pixel sampled from
 * the word drawn offscreen; it springs toward home and is pushed away by the
 * pointer, tinting violet when disturbed.
 */
export default function ParticleName({ text, start }: { text: string; start: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [reduce, setReduce] = useState(false);

  useEffect(() => { setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  useEffect(() => {
    if (reduce || !start) return;
    const el = wrap.current, cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    let parts: P[] = [];
    let W = 0, H = 0, dpr = 1, raf = 0, visible = true, alive = true;
    const mouse = { x: -9999, y: -9999, active: false };

    const build = async () => {
      try { await (document as Document & { fonts?: FontFaceSet }).fonts?.ready; } catch {}
      if (!alive) return;
      W = el.clientWidth;
      const fontSize = Math.min(Math.max(W * 0.185, 64), 230);
      H = Math.round(fontSize * 0.86);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      cv.style.width = `${W}px`; cv.style.height = `${H}px`;

      const off = document.createElement("canvas");
      off.width = W; off.height = H;
      const o = off.getContext("2d")!;
      const family = getComputedStyle(document.documentElement).getPropertyValue("--font-bricolage-v").trim() || "sans-serif";
      o.fillStyle = "#000";
      o.textBaseline = "alphabetic";
      let size = fontSize;
      o.font = `800 ${size}px ${family}`;
      // fit to width with slight tracking-tight look
      while (o.measureText(text).width > W * 0.995 && size > 20) { size -= 2; o.font = `800 ${size}px ${family}`; }
      o.fillText(text, 0, H * 0.86);

      const lowMem = ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) < 4;
      const gap = (W < 500 ? 3 : W < 900 ? 4 : 5) + (lowMem ? 1 : 0);
      const data = o.getImageData(0, 0, W, H).data;
      const next: P[] = [];
      for (let y = 0; y < H; y += gap) {
        for (let x = 0; x < W; x += gap) {
          if (data[(y * W + x) * 4 + 3] > 128) {
            const old = parts[next.length];
            next.push({
              hx: x, hy: y,
              x: old ? old.x : Math.random() * W, y: old ? old.y : H + Math.random() * H * 1.5,
              vx: 0, vy: 0, s: gap * 0.78,
            });
          }
        }
      }
      parts = next;
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const R = Math.max(70, W * 0.07), R2 = R * R;
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        let near = 0;
        if (mouse.active && d2 < R2) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / R) * 6;
          p.vx += (dx / d) * f; p.vy += (dy / d) * f;
          near = 1 - d / R;
        }
        p.vx += (p.hx - p.x) * 0.06; p.vy += (p.hy - p.y) * 0.06;
        p.vx *= 0.82; p.vy *= 0.82;
        p.x += p.vx; p.y += p.vy;
        const off = Math.min(1, (Math.abs(p.x - p.hx) + Math.abs(p.y - p.hy)) / 40);
        const t = Math.max(near, off);
        ctx.fillStyle = t > 0.08 ? `rgba(${Math.round(14 + (91 - 14) * t)},${Math.round(14 + (63 - 14) * t)},${Math.round(14 + (212 - 14) * t)},1)` : "#0e0e0e";
        ctx.fillRect(p.x, p.y, p.s, p.s);
      }
    };

    const toLocal = (cx: number, cy: number) => { const r = cv.getBoundingClientRect(); mouse.x = cx - r.left; mouse.y = cy - r.top; mouse.active = true; };
    const onMove = (e: PointerEvent) => toLocal(e.clientX, e.clientY);
    const onLeave = () => { mouse.active = false; mouse.x = mouse.y = -9999; };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointerleave", onLeave);

    const ro = new ResizeObserver(() => { build(); });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    build().then(() => { raf = requestAnimationFrame(tick); });

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce, start, text]);

  if (reduce) {
    return (
      <span className="flex" aria-hidden="true">
        {text.split("").map((c, i) => (
          <span key={i} className="font-bricolage block text-[clamp(64px,14.2vw,200px)] leading-[0.82] font-extrabold tracking-tighter text-ink uppercase">{c}</span>
        ))}
      </span>
    );
  }
  return (
    <div ref={wrap} className="relative w-full" aria-hidden="true" data-cursor="Play">
      <canvas ref={canvas} className="block touch-pan-y" />
    </div>
  );
}
