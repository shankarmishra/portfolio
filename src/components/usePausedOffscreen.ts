"use client";
import { useEffect, useRef, useState } from "react";

/** Pauses CSS loops while the element is off screen or the tab is hidden. */
export function usePausedOffscreen<T extends HTMLElement>(rootMargin = "120px") {
  const ref = useRef<T>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let inView = true;
    let visible = !document.hidden;
    const obs = new IntersectionObserver(([e]) => { inView = e.isIntersecting; setPaused(!(inView && visible)); }, { rootMargin });
    obs.observe(el);
    const onVis = () => { visible = !document.hidden; setPaused(!(inView && visible)); };
    document.addEventListener("visibilitychange", onVis);
    return () => { obs.disconnect(); document.removeEventListener("visibilitychange", onVis); };
  }, [rootMargin]);
  return { ref, paused };
}
