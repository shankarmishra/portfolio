export const SITE_URL = "https://shankarmishra.vercel.app";

export const profile = {
  name: "Shankar Mishra",
  role: "Python & AI Backend Engineer",
  headline: ["I build LLM systems,", "APIs and products", "that actually ship."],
  intro:
    "Python and AI backend engineer from India. I turn messy real-world input, like scanned exam papers, sales-rep notes and restaurant menus, into reliable software with tests that prove it works.",
  location: "Mumbai, India",
  timezone: "Asia/Kolkata",
  availability: "Open to full-time roles",
  relocation: "Mumbai first, then Noida / Delhi NCR. Open to relocation and remote.",
  email: "xshankarmishra@gmail.com",
  phone: "+91 8591095483",
  github: "https://github.com/shankarmishra",
  linkedin: "https://www.linkedin.com/in/shankar-mishra-583aba298/",
  resume: "/Shankar_Mishra_Resume.pdf",
  about: [
    "I like the part of engineering where the input is unpredictable. A crooked phone photo of a handwritten answer sheet. A sales rep typing half a sentence into a chat box. A restaurant owner uploading a PDF menu that was never meant to be parsed.",
    "My work sits between Python backends and LLMs: retrieval, agents with tools, vision pipelines, and the boring but critical parts around them, such as migrations, kill switches, payments and CI. I care about shipping, and about being able to prove that what I shipped works.",
    "Right now I'm finishing my BCA and looking for a full-time role where I can own backend and AI features end to end.",
  ],
  stats: [
    { value: "1,144", label: "pytest tests written on one production codebase" },
    { value: "79", label: "Flask API routes built solo" },
    { value: "1,000+", label: "downloads on the DocNish app I built" },
    { value: "325", label: "commits on menusqr.in, a full SaaS I built" },
  ],
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "KCC Institute of Technology and Management, Greater Noida",
    years: "2023 – 2026",
  },
};

export const marquee = [
  "Python",
  "FastAPI",
  "Flask",
  "Django",
  "LangGraph",
  "RAG",
  "FAISS",
  "OpenCV",
  "PostgreSQL",
  "React",
  "TypeScript",
  "Node.js",
  "Docker",
  "GitHub Actions",
  "AWS Textract",
  "Playwright",
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "PHP", "Kotlin"] },
  {
    group: "AI & LLM",
    items: ["LangGraph agents", "Tool calling", "RAG", "FAISS", "Sentence Transformers", "Vision LLMs", "Prompt & JSON-schema design", "Groq"],
  },
  {
    group: "Backend",
    items: ["FastAPI", "Flask", "Django / DRF", "Node.js / Express", "SQLAlchemy", "Alembic", "REST APIs", "Server-Sent Events", "WebSockets"],
  },
  { group: "Computer vision & docs", items: ["OpenCV", "ONNX Runtime", "AWS Textract", "PaddleOCR", "PyMuPDF", "Pillow"] },
  { group: "Frontend & mobile", items: ["React 19", "Next.js", "Redux Toolkit", "Tailwind CSS", "React Native", "Expo"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Convex", "Firebase"] },
  {
    group: "DevOps & testing",
    items: ["Docker", "GitHub Actions", "Vercel", "Oracle Cloud", "Cloudflare Tunnel", "pytest", "Playwright", "Vitest"],
  },
];
