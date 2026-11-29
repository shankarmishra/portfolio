import { caseStudies, archive } from "@/content/projects";
import { experience } from "@/content/experience";
import { profile, skills } from "@/content/profile";

export type Chunk = { id: string; title: string; text: string; answer: string; href?: string };
export type Hit = { chunk: Chunk; score: number };

/* ---------- build the knowledge base from the site's own content ---------- */
const chunks: Chunk[] = [
  {
    id: "about",
    title: "About Shankar",
    text: `who are you about yourself introduce shankar mishra ${profile.role} python ai backend engineer developer ${profile.intro} ${profile.about.join(" ")}`,
    answer: `${profile.name} is a ${profile.role}. ${profile.intro}`,
    href: "/#about",
  },
  {
    id: "availability",
    title: "Availability & location",
    text: `available hire hiring open job role full-time fulltime location where based mumbai relocate relocation remote noida delhi ncr notice joining ${profile.relocation} ${profile.availability}`,
    answer: `Yes, he is ${profile.availability.toLowerCase()}. Based in ${profile.location}. ${profile.relocation}`,
    href: "/#contact",
  },
  {
    id: "contact",
    title: "Contact",
    text: `contact email mail phone call reach linkedin github resume cv ${profile.email} ${profile.phone}`,
    answer: `Email ${profile.email}, phone ${profile.phone}. GitHub and LinkedIn are linked in the footer, and the résumé is one click away in the navbar.`,
    href: "/#contact",
  },
  {
    id: "education",
    title: "Education",
    text: `education degree college university study studied bca graduate graduation ${profile.education.degree} ${profile.education.school} ${profile.education.years}`,
    answer: `${profile.education.degree} at ${profile.education.school}, ${profile.education.years}.`,
  },
  ...skills.map((g) => ({
    id: `skills-${g.group}`,
    title: `Skills · ${g.group}`,
    text: `skills stack tools know knows experience with technologies ${g.group} ${g.items.join(" ")}`,
    answer: `${g.group}: ${g.items.join(", ")}.`,
    href: "/#capabilities",
  })),
  ...experience.map((e) => ({
    id: `exp-${e.company}`,
    title: `${e.role} · ${e.company}`,
    text: `experience internship intern work worked job company ${e.company} ${e.role} ${e.period} ${e.summary} ${e.products.map((p) => `${p.name} ${p.points.join(" ")} ${p.stack.join(" ")}`).join(" ")}`,
    answer: `${e.role} at ${e.company} (${e.period}). ${e.summary} Products: ${e.products.map((p) => p.name).join(", ")}.`,
    href: "/experience/",
  })),
  ...caseStudies.map((p) => ({
    id: `cs-${p.slug}`,
    title: p.title,
    text: `project projects built build ${p.category} ${p.title} ${p.slug} ${p.tagline} ${p.problem} ${p.features.join(" ")} ${p.stack.join(" ")} ${p.decisions.map((d) => d.title).join(" ")}`,
    answer: `${p.title}: ${p.tagline} Built with ${p.stack.slice(0, 6).join(", ")}. Key numbers: ${p.results.map((r) => `${r.value} ${r.label}`).slice(0, 3).join(" · ")}.`,
    href: `/work/${p.slug}/`,
  })),
  ...archive.map((a) => ({
    id: `ar-${a.title}`,
    title: a.title,
    text: `project projects built ${a.category} ${a.title} ${a.description} ${a.stack.join(" ")}`,
    answer: `${a.title}: ${a.description}`,
    href: a.links[0]?.href,
  })),
];

/* ---------- tiny retrieval: tokenize, expand synonyms, BM25-lite score ---------- */
const STOP = new Set("a an the is are was were do does did you your yours i me my of to in on for with and or what which who how can could have has had be been it its this that at by from as about tell show any some please".split(" "));
const SYN: Record<string, string[]> = {
  ai: ["llm", "agent", "agents", "rag", "langgraph", "vision"],
  llm: ["ai", "langgraph", "groq", "rag"],
  ml: ["ai", "llm"],
  rag: ["retrieval", "faiss", "embeddings"],
  backend: ["api", "fastapi", "flask", "django", "node", "postgresql"],
  frontend: ["react", "nextjs", "typescript", "tailwind"],
  mobile: ["react", "native", "expo", "android", "app"],
  app: ["mobile", "expo", "native"],
  database: ["postgresql", "mysql", "mongodb", "sqlite"],
  db: ["postgresql", "mysql", "mongodb"],
  devops: ["docker", "actions", "ci"],
  test: ["pytest", "playwright", "tests", "ci"],
  testing: ["pytest", "playwright", "tests"],
  relocate: ["relocation", "remote"],
  salary: [],
  hire: ["available", "open", "role"],
  job: ["role", "available", "open"],
  internship: ["intern", "experience"],
  vizilare: ["brahmai", "givara"],
  wind: ["turbine", "givara"],
  payments: ["razorpay", "cashfree", "wallet"],
  cv: ["resume"],
};
const norm = (w: string) => w.replace(/[^a-z0-9.+#]/g, "").replace(/\.$/, "");
const tokens = (s: string) => s.toLowerCase().split(/[\s,/·:()]+/).map(norm).filter((w) => w.length > 1 && !STOP.has(w));

const docTokens = chunks.map((c) => tokens(`${c.title} ${c.text}`));
const df = new Map<string, number>();
docTokens.forEach((d) => new Set(d).forEach((t) => df.set(t, (df.get(t) ?? 0) + 1)));
const N = chunks.length;
const avgLen = docTokens.reduce((s, d) => s + d.length, 0) / N;

export const GATE = 2.2;

export function retrieve(query: string, k = 3): { hits: Hit[]; grounded: boolean } {
  const base = tokens(query);
  const q = new Map<string, number>();
  base.forEach((t) => q.set(t, 1));
  base.forEach((t) => (SYN[t] ?? []).forEach((s) => { if (!q.has(s)) q.set(s, 0.5); }));
  const scored = chunks.map((chunk, i) => {
    const d = docTokens[i];
    let score = 0;
    q.forEach((w, term) => {
      const tf = d.filter((t) => t === term || (term.length > 4 && t.startsWith(term))).length;
      if (!tf) return;
      const idf = Math.log(1 + (N - (df.get(term) ?? 0) + 0.5) / ((df.get(term) ?? 0) + 0.5));
      score += w * idf * ((tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * (d.length / avgLen))));
    });
    return { chunk, score };
  });
  const hits = scored.sort((a, b) => b.score - a.score).slice(0, k);
  return { hits, grounded: (hits[0]?.score ?? 0) >= GATE };
}
