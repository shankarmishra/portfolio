export type Chapter = { id: string; title: string; category: string; tech: string; year: string; era: "past" | "now" | "ahead"; heat: number };

export const timeline: Chapter[] = [
  { id: "01", title: "Wrote my first real code", category: "BCA at KCC ITM", tech: "Programming fundamentals / DSA", year: "2023", era: "past", heat: 0.42 },
  { id: "02", title: "Shipped my first web projects", category: "Self-taught full-stack", tech: "React / Vite / Tailwind / Node.js", year: "2025", era: "past", heat: 0.56 },
  { id: "03", title: "First internship, first real app", category: "Nish E-Service · DocNish", tech: "React Native / Node.js / MongoDB", year: "2025", era: "past", heat: 0.7 },
  { id: "04", title: "Built an AI exam checker, solo", category: "Vizilare · BrahmAI", tech: "Python / Flask / OpenCV / LLMs", year: "2026", era: "past", heat: 0.84 },
  { id: "05", title: "Top committer on GIVARA Care", category: "Vizilare · 112 of 194 commits", tech: "Expo / React / PostgreSQL", year: "2026", era: "past", heat: 1 },
  { id: "06", title: "Put menusqr.in into production", category: "SaaS, payments, live orders", tech: "React 19 / Node.js 22 / Docker", year: "2026", era: "now", heat: 1 },
  { id: "07", title: "Graduating and job hunting", category: "Open to Python / AI roles", tech: "Agents / RAG / Backend", year: "2026", era: "now", heat: 1 },
  { id: "08", title: "Building AI that people rely on", category: "Where this is heading", tech: "Impact / Ownership / Craft", year: "Next", era: "ahead", heat: 1 },
];
