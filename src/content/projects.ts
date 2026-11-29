export type Category = "AI / Python" | "Full-stack" | "Mobile";
export type Motif = "browser" | "phone" | "terminal" | "graph" | "boxes" | "doc" | "turbine";

export type Link = { label: string; href: string };

export type CaseStudy = {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  year: string;
  category: Category;
  role: string;
  context?: string;
  color: { bg: string; ink: string; accent: string };
  motif: Motif;
  problem: string;
  constraints: string[];
  architecture: { label: string; detail: string }[];
  features: string[];
  decisions: { title: string; body: string }[];
  hardParts: { title: string; body: string }[];
  results: { value: string; label: string }[];
  stack: string[];
  links: Link[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "menusqr",
    index: "01",
    title: "menusqr.in",
    tagline: "A QR menu, ordering and billing SaaS for restaurants, built end to end.",
    year: "2026",
    category: "Full-stack",
    role: "Sole engineer: product, frontend, backend, payments, infra",
    color: { bg: "#FFF1E6", ink: "#3B1F0E", accent: "#E8590C" },
    motif: "phone",
    problem:
      "Small restaurants in India want guests to scan a QR code, browse the menu, order from the table and pay, without buying a POS system. They also need GST-compliant billing and a subscription that renews without anyone chasing invoices.",
    constraints: [
      "Restaurant owners upload menus as PDFs and Excel sheets, not clean data.",
      "Kitchen and cashier screens must see orders the moment they are placed.",
      "Payments and invoices have to be correct every time: GST, financial-year numbering, renewals.",
      "Runs on a tight budget, so infrastructure had to be cheap and boring.",
    ],
    architecture: [
      { label: "Guest scans QR", detail: "React 19 + TypeScript app on Vercel" },
      { label: "Node.js 22 API", detail: "JWT + TOTP auth, tenant-scoped routes" },
      { label: "PostgreSQL", detail: "25 versioned SQL migrations" },
      { label: "SSE streams", detail: "Live orders to kitchen and cashier" },
      { label: "Razorpay / Cashfree", detail: "Payments, webhooks, GST invoices" },
    ],
    features: [
      "QR menus with menu import from PDF and Excel",
      "Table tokens with a 6-stage lifecycle, from issued to closed",
      "Live orders on kitchen and cashier screens via Server-Sent Events",
      "Razorpay and Cashfree payments with subscription billing",
      "GST invoices as PDFs with financial-year sequence numbers",
      "JWT login with TOTP two-factor auth for staff",
    ],
    decisions: [
      {
        title: "Server-Sent Events instead of WebSockets",
        body: "Order updates only flow server to client, so SSE gives live screens with plain HTTP, automatic reconnects and nothing extra to run. I split it into two streams: a staff stream per restaurant and a guest stream scoped to a single table token, so one table can never see another table's orders.",
      },
      {
        title: "Row locks on every token state change",
        body: "Two cashiers settling the same bill is a real race. Each transition runs inside a transaction with SELECT ... FOR UPDATE, and a second attempt gets a clean 409 Conflict instead of a double settlement.",
      },
      {
        title: "Docker on one ARM VM behind a Cloudflare Tunnel",
        body: "The API runs in Docker on an Oracle Cloud ARM VM with no open inbound ports; Cloudflare Tunnel handles TLS and exposure. GitHub Actions deploys over SSH on every push. Cheap, simple, and easy to reason about.",
      },
    ],
    hardParts: [
      {
        title: "Billing that accountants accept",
        body: "Invoices use Indian financial-year numbering (MQR/YYYY-YY/XXXXX) from an atomic sequence, split CGST + SGST or IGST correctly, and renewals stack on the current expiry so a customer who renews early never loses days.",
      },
      {
        title: "Emails that are sent exactly once",
        body: "Payment confirmations go through an outbox table with an idempotency key and a background worker, so a retried webhook never sends a duplicate invoice email.",
      },
    ],
    results: [
      { value: "325", label: "of 379 commits are mine" },
      { value: "25", label: "PostgreSQL migrations" },
      { value: "~258", label: "backend tests + Playwright checks" },
      { value: "Live", label: "in production at menusqr.in" },
    ],
    stack: ["React 19", "TypeScript", "Node.js 22", "PostgreSQL", "SSE", "Razorpay", "Cashfree", "Docker", "Oracle Cloud", "Cloudflare Tunnel", "GitHub Actions", "Playwright"],
    links: [{ label: "Live site", href: "https://menusqr.in" }],
  },
  {
    slug: "givara-care",
    index: "02",
    title: "GIVARA Care",
    tagline: "The operating platform for small wind turbines: app, admin console, backend and website.",
    year: "2026",
    category: "Full-stack",
    role: "Top committer during my Vizilare internship (Jun to Aug 2026)",
    context: "Internship product at Vizilare Technology Pvt Ltd",
    color: { bg: "#E6F6F1", ink: "#06281F", accent: "#0F9D7A" },
    motif: "turbine",
    problem:
      "People who own a small wind turbine need to see whether it is spinning, what it earned, and what they owe, while field partners need work orders and payouts. GIVARA Care puts monitoring, a prepaid wallet, invoicing, partner earnings and service in one platform.",
    constraints: [
      "Money rules are strict: every wallet deduction includes tax, and the month-end invoice must reconcile with the deductions.",
      "Historical tariffs, taxes and commissions are frozen snapshots that can never be silently rewritten.",
      "A low wallet must never automatically shut a turbine down.",
      "Customers, Business Partners and three kinds of admins each need their own view of the same data.",
    ],
    architecture: [
      { label: "Expo app", detail: "One React Native app, role-based screens" },
      { label: "Node + TypeScript API", detail: "Domain core, jobs, device simulator" },
      { label: "PostgreSQL", detail: "Wallet ledger, invoices, work orders" },
      { label: "Admin console", detail: "React, Super / Ops / Finance roles, TOTP" },
      { label: "Website", detail: "3D turbine hero, wind-to-wallet story" },
    ],
    features: [
      "Live turbine status, with a simulator that can silence a turbine to test dark-turbine alerts",
      "Prepaid wallet with tax-inclusive deductions and a passbook-style ledger",
      "Month-end invoices that reconcile with the wallet",
      "Business Partner earnings and territory management",
      "Service work orders and field operations",
      "Admin console with role-based access and TOTP two-factor login",
    ],
    decisions: [
      {
        title: "An append-only ledger",
        body: "Money is never edited in place. Every top-up and deduction is a new ledger entry, so any balance can be explained line by line and the month-end invoice can be checked against it.",
      },
      {
        title: "Freeze the numbers that were true at the time",
        body: "Tariff, tax, commission and tier values are stored as snapshots on each record. Changing a rate tomorrow can never rewrite what a customer was charged yesterday.",
      },
      {
        title: "Safety beats collections",
        body: "A turbine is never shut down automatically because a wallet runs low. The platform alerts and escalates instead, because stopping physical equipment needs a separate safety and legal decision.",
      },
    ],
    hardParts: [
      {
        title: "Four surfaces, one source of truth",
        body: "The customer app, partner screens, admin console and website all read the same domain rules from one TypeScript backend, so a business rule is written once, not four times.",
      },
      {
        title: "Testing hardware we did not have",
        body: "A device simulator streams fake turbine telemetry and can switch a single turbine off, so monitoring and alerts could be built and tested before real devices were connected.",
      },
    ],
    results: [
      { value: "112/194", label: "commits, the most on the team" },
      { value: "4", label: "surfaces: app, admin, API, website" },
      { value: "151", label: "backend test files" },
      { value: "TOTP", label: "two-factor login for admins" },
    ],
    stack: ["Expo", "React Native", "TypeScript", "Node.js", "Express", "PostgreSQL", "React", "TOTP", "Playwright"],
    links: [{ label: "givara.energy", href: "https://givara.energy" }],
  },
  {
    slug: "brahmai",
    index: "03",
    title: "BrahmAI Exam Checker",
    tagline: "Grades handwritten exam papers from phone scans, with partial marks and a teacher in the loop.",
    year: "2026",
    category: "AI / Python",
    role: "Built solo during my internship at Vizilare Technology",
    context: "Internship product at Vizilare Technology Pvt Ltd",
    color: { bg: "#EEF2FF", ink: "#1E1B4B", accent: "#4F46E5" },
    motif: "doc",
    problem:
      "Teachers spend days checking handwritten answer sheets. The input is a phone photo: tilted, shadowed, sometimes half off the page. The output has to be marks a teacher can trust and defend, including partial credit for maths working.",
    constraints: [
      "Scans are taken on ordinary phones in ordinary classrooms.",
      "A wrong mark is worse than no mark, so every grade must be reviewable.",
      "Student data needs consent, retention and deletion rules from day one.",
      "The school must be able to stop AI grading instantly if something looks wrong.",
    ],
    architecture: [
      { label: "Phone scan", detail: "ONNX page-corner model, contour fallback" },
      { label: "OpenCV clean-up", detail: "Warp, deskew, CLAHE, adaptive threshold" },
      { label: "OCR", detail: "AWS Textract, optional PaddleOCR fusion" },
      { label: "Vision-LLM grading", detail: "Answer key + rubric as JSON schema" },
      { label: "Teacher review", detail: "Review queue, annotated PDF export" },
    ],
    features: [
      "Page detection that survives bad phone photos",
      "Step-level partial marks for maths, key-point marks for theory",
      "Rubric extraction from the answer key into a strict JSON schema",
      "Teacher review queue and an in-app assistant",
      "Annotated PDF export of every graded paper",
      "Kill switches: grading freeze and review-only mode",
    ],
    decisions: [
      {
        title: "A learned model first, classic CV as the fallback",
        body: "An ONNX corner-detection model finds the page in most photos, and a contour-based detector takes over when it isn't confident. The pipeline never just gives up on a scan.",
      },
      {
        title: "Grade against a schema, not free text",
        body: "The answer key is turned into a rubric with a fixed JSON schema before grading. That makes the LLM's output checkable, and lets a teacher see exactly which key point earned which mark.",
      },
      {
        title: "Safety controls as first-class features",
        body: "A grading freeze and a review-only mode can be switched on without a deploy, and consent, retention and deletion are their own modules rather than an afterthought.",
      },
    ],
    hardParts: [
      {
        title: "Making a 79-route Flask app safe to change",
        body: "I backed the codebase with 1,144 pytest tests in 135 files plus 45 Playwright end-to-end tests, all running in GitHub Actions, so a change to the scanner can't silently break review or export.",
      },
      {
        title: "Moving from SQLite to PostgreSQL mid-flight",
        body: "The product outgrew SQLite, so I migrated it to PostgreSQL with Alembic migrations without throwing away the existing data model.",
      },
    ],
    results: [
      { value: "79", label: "API routes" },
      { value: "1,144", label: "pytest tests in 135 files" },
      { value: "45", label: "Playwright E2E tests" },
      { value: "CI", label: "on every push via GitHub Actions" },
    ],
    stack: ["Python 3.12", "Flask", "OpenCV", "ONNX Runtime", "AWS Textract", "PaddleOCR", "Vision LLM", "PostgreSQL", "Alembic", "PyMuPDF", "React 19", "Vite", "pytest", "Playwright"],
    links: [{ label: "brahmai.ai", href: "https://brahmai.ai" }],
  },
  {
    slug: "aivoa",
    index: "04",
    title: "AIVOA",
    tagline: "An AI-first CRM where a form and a chat box drive the same LangGraph agent.",
    year: "2026",
    category: "AI / Python",
    role: "Designed and built the full stack",
    color: { bg: "#ECFDF5", ink: "#052E2B", accent: "#0F766E" },
    motif: "graph",
    problem:
      "Pharma sales reps log every doctor visit into a CRM, and they hate it. Notes are typed in a hurry, names are misspelled, and follow-ups get lost. The goal: let reps log a visit by just describing it, without losing structured data.",
    constraints: [
      "Some reps want a form, some want to chat. Both must produce the same records.",
      "Doctor names arrive misspelled and must still resolve to the right person.",
      "Edits, search and summaries must work on data the agent wrote earlier.",
    ],
    architecture: [
      { label: "React + Redux", detail: "Form panel and chat panel side by side" },
      { label: "POST /agent/invoke", detail: "One FastAPI entry point for both" },
      { label: "LangGraph StateGraph", detail: "agent_node ⇄ ToolNode with 5 tools" },
      { label: "PostgreSQL 16", detail: "SQLAlchemy 2.0 + Alembic" },
      { label: "Groq LLM", detail: "Llama-3.3-70B" },
    ],
    features: [
      "log_interaction: fuzzy-matches the doctor and writes an AI meeting summary",
      "edit_interaction: patches any fields on an existing record",
      "search_interactions: by doctor, date range or topic",
      "summarize_hcp_history: sentiment trends and open follow-ups",
      "suggest_follow_ups: three ranked next-best actions with reasons",
    ],
    decisions: [
      {
        title: "One agent behind two interfaces",
        body: "The form doesn't get its own endpoint. It sends a structured FORM_SUBMIT payload to the same agent, which calls log_interaction directly. One code path means one set of validation and one set of bugs.",
      },
      {
        title: "Tools do the writing, the LLM does the choosing",
        body: "Database writes live in plain Python tools with typed inputs. The model only decides which tool to call and with what arguments, which keeps records consistent and testable.",
      },
      {
        title: "Works without an API key",
        body: "If the LLM key is missing, the app falls back to a canned response path instead of crashing, so the UI and data layer can be developed and demoed offline.",
      },
    ],
    hardParts: [
      {
        title: "Misspelled doctor names",
        body: "Reps type 'Dr Sharma' or 'sharmaa'. log_interaction fuzzy-resolves the name against the HCP table before inserting, so the record lands on the right doctor.",
      },
    ],
    results: [
      { value: "5", label: "agent tools" },
      { value: "1", label: "endpoint for form + chat" },
      { value: "13", label: "pytest tests incl. agent E2E" },
    ],
    stack: ["Python 3.12", "FastAPI", "LangGraph", "SQLAlchemy 2.0", "Alembic", "PostgreSQL 16", "Groq", "React", "Redux Toolkit", "TypeScript", "Tailwind"],
    links: [{ label: "Source", href: "https://github.com/shankarmishra/AIVOA" }],
  },
  {
    slug: "mini-rag-qa",
    index: "05",
    title: "Mini RAG Q&A",
    tagline: "Ask questions about any PDF and get streamed answers that refuse to make things up.",
    year: "2026",
    category: "AI / Python",
    role: "Designed and built",
    color: { bg: "#FEF9C3", ink: "#2B2105", accent: "#CA8A04" },
    motif: "terminal",
    problem:
      "LLMs answer confidently even when the document doesn't contain the answer. I wanted a small, honest RAG system: grounded only in the uploaded file, and willing to say 'not in the document'.",
    constraints: [
      "Must run locally with small, fast embeddings.",
      "Answers must be grounded in retrieved chunks only.",
      "Users should see why an answer was given.",
    ],
    architecture: [
      { label: "Load", detail: "PDF / TXT text extraction (pypdf)" },
      { label: "Chunk", detail: "400-word windows, 50-word overlap" },
      { label: "Embed", detail: "all-MiniLM-L6-v2" },
      { label: "Retrieve", detail: "FAISS IndexFlatL2, top-3 + distance cutoff" },
      { label: "Generate", detail: "Groq gpt-oss-20b, token streaming" },
    ],
    features: [
      "Upload a PDF or TXT and ask questions",
      "Document-specific suggested questions",
      "Token-by-token streaming answers",
      "Retrieval trace showing chunks and distances",
    ],
    decisions: [
      {
        title: "A relevance gate before the LLM",
        body: "If no chunk is close enough by L2 distance, the system answers 'not found' without calling the LLM at all. That kills the most common hallucination and saves a request.",
      },
      {
        title: "Exact search over approximate",
        body: "For a single document, FAISS IndexFlatL2 is exact and instant. Approximate indexes would add tuning with no real speed win at this size.",
      },
    ],
    hardParts: [
      {
        title: "Testing an LLM app without the LLM",
        body: "12 tests cover chunking, the relevance gate, the loader, the FAISS index and API validation, and none of them call the model. They're fast, free and deterministic.",
      },
    ],
    results: [
      { value: "12", label: "tests, zero LLM calls" },
      { value: "Top-3", label: "retrieval with a distance gate" },
      { value: "SSE", label: "streamed answers" },
    ],
    stack: ["Python", "FastAPI", "FAISS", "Sentence Transformers", "pypdf", "Groq", "Streaming"],
    links: [{ label: "Source", href: "https://github.com/shankarmishra/mini-rag-qa" }],
  },
  {
    slug: "box-selection",
    index: "06",
    title: "Box Selection API",
    tagline: "Picks the cheapest shipping box that can physically fit an order, using real 3D geometry.",
    year: "2026",
    category: "AI / Python",
    role: "Designed and built",
    color: { bg: "#F1F5F9", ink: "#0F172A", accent: "#475569" },
    motif: "boxes",
    problem:
      "Most box pickers just add up volumes. But a 300mm rod has less volume than a 32mm cube and still doesn't fit in it. A wrong 'fits' costs a warehouse a failed pack and a re-ship.",
    constraints: [
      "Never claim a fit that is physically impossible.",
      "Explain why every other box was rejected.",
      "Items marked 'this side up' can only rotate around the vertical axis.",
    ],
    architecture: [
      { label: "HTTP / CLI", detail: "DRF views, Swagger, management commands" },
      { label: "warehouse/services.py", detail: "The only seam between Django and the engine" },
      { label: "packing/", detail: "Pure Python, zero Django imports" },
      { label: "4-stage funnel", detail: "Weight → volume → item size → geometry" },
      { label: "Result + trace", detail: "Cheapest box, reasons, SVG view" },
    ],
    features: [
      "Real 3D fit check with item rotations",
      "A human-readable reason for every rejected box",
      "Multi-box fallback when nothing fits in one",
      "SVG packing visualisation and Swagger docs",
    ],
    decisions: [
      {
        title: "Cheap checks first",
        body: "Weight, volume and single-item size are O(1)/O(n) rejects. The expensive geometric simulation only runs on boxes that survive them.",
      },
      {
        title: "Bias toward the cheap error",
        body: "Suggesting one box too large is fine. Claiming an impossible fit is not. The greedy guillotine packer splits free space into 3 non-overlapping cuboids, so overlaps are impossible by construction, and a fuzz test over 200 random orders checks it.",
      },
      {
        title: "Keep the algorithm out of Django",
        body: "packing/ has no Django imports, so it tests in milliseconds and could move to a worker or serverless function unchanged.",
      },
    ],
    hardParts: [
      {
        title: "A real limitation, documented, not hidden",
        body: "A mug and a book get rejected from the smallest box even though their volume fits: the packer places the mug first and doesn't backtrack. I kept it reproducible and explained it, because knowing where a heuristic fails matters more than pretending it doesn't.",
      },
    ],
    results: [
      { value: "78", label: "tests" },
      { value: "200", label: "fuzzed orders per run" },
      { value: "3.11 + 3.12", label: "CI matrix" },
    ],
    stack: ["Python", "Django", "Django REST Framework", "pytest", "GitHub Actions", "SVG"],
    links: [{ label: "Source", href: "https://github.com/shankarmishra/box-selection-system" }],
  },
];

export type ArchiveItem = {
  title: string;
  year: string;
  category: Category;
  description: string;
  stack: string[];
  links: Link[];
  color: string;
  motif: Motif;
};

export const archive: ArchiveItem[] = [
  {
    title: "Pulse n Care",
    year: "2026",
    category: "Full-stack",
    description: "Home-nursing website: multi-role pages, a booking flow, a scheduling-conflict checker and a Leaflet coverage map of Delhi NCR. Frontend build.",
    stack: ["React 19", "TypeScript", "Tailwind 4", "Leaflet", "Framer Motion"],
    links: [{ label: "Live", href: "https://pulsencare.com" }],
    color: "#0EA5E9",
    motif: "browser",
  },
  {
    title: "OpenHinglish",
    year: "2026",
    category: "AI / Python",
    description: "Open-source, CPU-only engine that turns Roman-Hinglish into clean Devanagari for TTS. A 7-stage explainable pipeline with per-token traces, 51 tests and 0.92 exact-match on a 59-sentence benchmark.",
    stack: ["Python", "NLP", "REST API", "CLI", "MIT"],
    links: [
      { label: "Source", href: "https://github.com/shankarmishra/openhinglish" },
      { label: "Demo", href: "https://huggingface.co/spaces/shankarmishra/openhinglish-demo" },
    ],
    color: "#DB2777",
    motif: "terminal",
  },
  {
    title: "Tradescape Risk Dashboard",
    year: "2026",
    category: "Full-stack",
    description: "Answers one question for funded traders: am I about to breach my account rules? Drawdown and daily-loss gauges, a next-trade risk budget, and 23 unit tests over a pure calculation engine.",
    stack: ["React", "TypeScript", "Vite", "Vitest"],
    links: [
      { label: "Live", href: "https://tradescape-risk-dashboard.onrender.com" },
      { label: "Source", href: "https://github.com/shankarmishra/tradescape-risk-dashboard" },
    ],
    color: "#16A34A",
    motif: "browser",
  },
  {
    title: "SmartQueue AI",
    year: "2026",
    category: "Full-stack",
    description: "Digital queue system with QR tokens, live queue position over Socket.io, wait-time prediction that learns from real service times, and 'your turn is near' alerts. Web and mobile.",
    stack: ["React", "React Native", "Node.js", "Express", "MongoDB", "Socket.io"],
    links: [{ label: "Source", href: "https://github.com/shankarmishra/SmartQueue-AI" }],
    color: "#7C3AED",
    motif: "phone",
  },
  {
    title: "Tars Chat",
    year: "2026",
    category: "Full-stack",
    description: "Real-time chat with private conversations, online presence, typing indicators and unread counts.",
    stack: ["Next.js", "TypeScript", "Convex", "Clerk", "Tailwind"],
    links: [
      { label: "Live", href: "https://tars-chat-gamma.vercel.app" },
      { label: "Source", href: "https://github.com/shankarmishra/tars-chat" },
    ],
    color: "#2563EB",
    motif: "browser",
  },
  {
    title: "QuickBasket",
    year: "2026",
    category: "Full-stack",
    description: "Grocery delivery app with a Laravel REST API, a service layer for cart totals and delivery fees, stock validation, and a React frontend.",
    stack: ["Laravel", "PHP", "React", "MySQL"],
    links: [{ label: "Source", href: "https://github.com/shankarmishra/quickbasket" }],
    color: "#EA580C",
    motif: "browser",
  },
  {
    title: "Nearby Places (Zippee)",
    year: "2026",
    category: "Mobile",
    description: "Location app with strict MVVM: Kotlin native code owns all logic (location, permissions, distances) and React Native is UI only, joined by a native bridge.",
    stack: ["Kotlin", "Android", "React Native", "MVVM"],
    links: [{ label: "Source", href: "https://github.com/shankarmishra/Zippee" }],
    color: "#0D9488",
    motif: "phone",
  },
  {
    title: "PlayIndia",
    year: "2026",
    category: "Full-stack",
    description: "Gaming platform website and backend. Version 2 is fully Dockerised, with a deployment guide and architecture notes.",
    stack: ["TypeScript", "Docker"],
    links: [
      { label: "v2 source", href: "https://github.com/shankarmishra/PLAYINDIAA" },
      { label: "v1 source", href: "https://github.com/shankarmishra/PLAYINDIA" },
    ],
    color: "#DC2626",
    motif: "browser",
  },
  {
    title: "The Silent Server",
    year: "2026",
    category: "Full-stack",
    description: "Debugging exercise: an Express login + OTP + JWT flow that hung on every request. Found and fixed five root causes, each documented.",
    stack: ["Node.js", "Express", "JWT"],
    links: [{ label: "Source", href: "https://github.com/shankarmishra/ConversAIlabs" }],
    color: "#52525B",
    motif: "terminal",
  },
];
