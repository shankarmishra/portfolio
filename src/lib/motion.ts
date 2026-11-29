export const DUR = { press: 0.14, hover: 0.2, state: 0.26, overlay: 0.42, overlayExit: 0.28, focal: 0.72 };
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;
export const GSAP_EASE = { out: "power4.out", outSoft: "power3.out", inOut: "power2.inOut" };
export const SPRING = {
  magnetic: { stiffness: 170, damping: 15, mass: 0.12 },
  panel: { type: "spring" as const, duration: 0.5, bounce: 0.08 },
  playful: { type: "spring" as const, duration: 0.7, bounce: 0.22 },
};
export const STAGGER = { tight: 0.035, normal: 0.055, loose: 0.08 };
