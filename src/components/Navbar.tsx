"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";
import { DUR, EASE_DRAWER, EASE_OUT, STAGGER } from "@/lib/motion";
import { profile } from "@/content/profile";

const LINKS = [
  { name: "about", href: "#about", id: "about", index: "01" },
  { name: "experience", href: "/experience", id: "experience", index: "02" },
  { name: "works", href: "#projects", id: "projects", index: "03" },
  { name: "timeline", href: "#timeline", id: "timeline", index: "04" },
  { name: "contact", href: "#contact", id: "contact", index: "05" },
];
const SOCIAL = [
  { name: "GitHub", href: profile.github },
  { name: "LinkedIn", href: profile.linkedin },
];

function NavLink({ href, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return href.startsWith("#") || href.startsWith("/#") ? <a href={href} {...rest} /> : <Link href={href} {...rest} />;
}

export default function Navbar({ onDark = false }: { onDark?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const last = useRef(0);
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const resolve = (href: string) => (href.startsWith("#") && !isHome ? `/${href}` : href);
  const light = onDark && !scrolled;
  const isActive = (id: string) => (isHome ? active === id : pathname.replace(/\/$/, "") === `/${id}`);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 40);
    const d = y - last.current;
    if (Math.abs(d) > 8) { setHidden(d > 0 && y > 220 && !open); last.current = y; }
  });

  useEffect(() => {
    const els = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const top = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (top) setActive(top.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    els.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    const btn = menuBtn.current;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;
      const f = drawer.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!f?.length) return;
      const first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); btn?.focus(); };
  }, [open]);

  return (
    <>
      <motion.nav
        animate={{ y: hidden ? "-110%" : 0 }}
        transition={{ duration: reduce ? 0 : DUR.state, ease: EASE_OUT }}
        style={{ paddingTop: "max(0px, env(safe-area-inset-top))" }}
        className={`fixed top-0 left-0 z-50 w-full transition-[background-color,backdrop-filter,padding,border-color] duration-300 ease-out ${
          scrolled ? "border-b border-ink/[0.07] bg-paper/80 py-2.5 backdrop-blur-xl md:py-3" : "border-b border-transparent bg-transparent py-4 md:py-5"
        }`}
        aria-label="Main"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 md:px-6">
          <NavLink href={resolve("#top")} data-tap className={`press font-bricolage flex items-center gap-2 text-base font-bold tracking-tight lowercase transition-colors ${light ? "text-white" : "text-ink"}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-violet" />shankar.dev
          </NavLink>

          <div className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => {
              const on = isActive(l.id);
              return (
                <NavLink key={l.name} href={resolve(l.href)} aria-current={on && !isHome ? "page" : undefined}
                  className={`font-bricolage relative rounded-full px-3.5 py-2 text-[14px] font-medium lowercase transition-colors duration-200 ease-out ${light ? "text-white/70 hover:text-white" : "text-ink/70 hover:text-ink"}`}>
                  {on && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-ink/[0.07]" transition={{ type: "spring", duration: 0.45, bounce: 0.12 }} />}
                  <span className={on ? (light ? "text-white" : "text-ink") : undefined}>({l.name})</span>
                </NavLink>
              );
            })}
            <button onClick={() => window.dispatchEvent(new CustomEvent("ask-open"))} data-cursor="Ask"
              className={`press font-bricolage ml-2 inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[13px] font-semibold lowercase transition-colors ${light ? "border-white/30 text-white hover:bg-white/10" : "border-ink/15 text-ink hover:border-violet hover:text-violet"}`}>
              <Sparkles size={13} className="text-violet" />ask me
            </button>
            <NavLink href={resolve("#contact")} className={`press font-bricolage ml-3 hidden rounded-full px-5 py-2.5 text-[13px] font-semibold lowercase transition-colors duration-200 ease-out hover:bg-violet hover:text-white lg:inline-block ${light ? "bg-white text-ink" : "bg-ink text-white"}`}>
              get in touch
            </NavLink>
          </div>

          <button ref={menuBtn} onClick={() => setOpen(true)} data-tap aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu"
            className={`press -mr-2 flex h-11 w-11 items-center justify-center rounded-full md:hidden ${light ? "text-white" : "text-ink"}`}>
            <Menu size={22} strokeWidth={2} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu" ref={drawer} role="dialog" aria-modal="true" aria-label="Site menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduce ? 0 : DUR.overlay, ease: EASE_DRAWER }}
            className="on-dark fixed inset-0 z-[60] flex flex-col justify-between bg-ink px-6 pb-8 text-white md:hidden"
            style={{ paddingTop: "max(1.25rem, env(safe-area-inset-top))", paddingBottom: "max(2rem, env(safe-area-inset-bottom))" }}
          >
            <div className="flex items-center justify-between">
              <span className="font-bricolage flex items-center gap-2 text-base font-bold lowercase"><span className="h-1.5 w-1.5 rounded-full bg-violet" />shankar.dev</span>
              <button onClick={() => setOpen(false)} data-tap aria-label="Close menu" className="press -mr-2 flex h-11 w-11 items-center justify-center rounded-full text-white"><X size={22} strokeWidth={2} /></button>
            </div>
            <nav className="flex flex-col">
              {LINKS.map((l, i) => (
                <motion.div key={l.name}
                  initial={{ opacity: 0, y: "24px" }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: "12px" }}
                  transition={{ duration: reduce ? 0 : 0.4, ease: EASE_OUT, delay: reduce ? 0 : 0.12 + i * STAGGER.loose }}>
                  <NavLink href={resolve(l.href)} onClick={() => setOpen(false)} className="group flex items-baseline gap-4 border-b border-white/10 py-4">
                    <span className="font-poppins text-[10px] font-bold tracking-[0.18em] text-ember">{l.index}</span>
                    <span className="font-bricolage text-[clamp(30px,9vw,44px)] leading-tight font-semibold lowercase">{l.name}</span>
                    <ArrowUpRight size={20} className="ml-auto self-center text-white/30" />
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, delay: reduce ? 0 : 0.34 }} className="flex flex-col gap-5">
              <div className="flex gap-6">
                {SOCIAL.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" data-tap className="font-poppins flex items-center text-[11px] font-bold tracking-[0.16em] text-white/50 uppercase">{s.name}</a>)}
              </div>
              <button onClick={() => { setOpen(false); window.dispatchEvent(new CustomEvent("ask-open")); }} data-tap className="press font-poppins flex items-center justify-center gap-2 rounded-full border border-white/20 py-4 text-[13px] font-bold tracking-[0.12em] text-white uppercase"><Sparkles size={14} className="text-violet" />Ask my portfolio</button>
              <NavLink href={resolve("#contact")} onClick={() => setOpen(false)} data-tap className="press font-poppins rounded-full bg-violet py-4 text-center text-[13px] font-bold tracking-[0.12em] text-white uppercase">Start a conversation</NavLink>
              <p className="font-sora text-center text-[11px] text-white/35">© 2026 {profile.name}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
