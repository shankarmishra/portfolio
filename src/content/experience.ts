export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  certificate: string;
  summary: string;
  products: {
    name: string;
    link?: { label: string; href: string };
    period?: string;
    points: string[];
    stack: string[];
    caseStudy?: string;
  }[];
  badges?: { label: string; href: string }[];
  stats: { value: string; label: string }[];
  tag: string;
};

export const experience: Experience[] = [
  {
    company: "Vizilare Technology Pvt Ltd",
    role: "Software Engineering Intern",
    period: "Mar 2026 – Aug 2026",
    certificate: "https://drive.google.com/file/d/1emekyX1HL32qs-F9spw6O2rxCB6yi-Jy/view?usp=sharing",
    summary:
      "Built an AI exam-checking product solo, from the scan pipeline to the grading engine to the teacher portal, then joined a second product team as its top committer.",
    tag: "AI product engineering",
    stats: [
      { value: "79", label: "Flask API routes in the BrahmAI backend, built solo." },
      { value: "1,144", label: "pytest tests in 135 files, plus 45 Playwright E2E tests in CI." },
      { value: "112/194", label: "commits on GIVARA Care, the most of anyone on the team." },
    ],
    products: [
      {
        name: "BrahmAI exam checker",
        link: { label: "brahmai.ai", href: "https://brahmai.ai" },
        caseStudy: "brahmai",
        points: [
          "Python 3.12 + Flask backend with 79 API routes: teacher review, scanner, assistant, review queue, safety controls and evidence export.",
          "OpenCV scan pipeline: ONNX page-corner model with a contour fallback, perspective warp, deskew, CLAHE and adaptive threshold, then AWS Textract.",
          "Vision-LLM grading against the answer key: step-level partial marks for maths, key-point marks for theory, rubrics extracted to a JSON schema.",
          "1,144 pytest tests in 135 files, 45 Playwright E2E tests and GitHub Actions CI.",
          "Migrated SQLite to PostgreSQL with Alembic; added kill switches, annotated PDF export and consent, retention and deletion modules.",
        ],
        stack: ["Python", "Flask", "OpenCV", "ONNX", "AWS Textract", "PostgreSQL", "Alembic", "React 19", "Playwright"],
      },
      {
        name: "GIVARA Care",
        link: { label: "givara.energy", href: "https://givara.energy" },
        period: "Jun – Aug 2026",
        caseStudy: "givara-care",
        points: [
          "Top committer on the product: 112 of 194 commits.",
          "Built across all four surfaces: the customer and partner app, the admin console, the backend and the marketing website.",
          "Worked across the Expo / React Native partner app, the React admin console, the Node.js/Express + PostgreSQL backend and the marketing website.",
        ],
        stack: ["Expo", "React Native", "React", "Node.js", "Express", "PostgreSQL"],
      },
    ],
  },
  {
    company: "Nish E-Service OPC Pvt Ltd",
    role: "Mobile App Development Intern",
    period: "Sep 2025 – Jan 2026",
    certificate: "https://drive.google.com/file/d/1w31t2NyNeNbunDFSlgNedN7jV88v_mgU/view?usp=sharing",
    summary:
      "Built DocNish, a health-records app for patients, which is now live on both app stores with 1,000+ downloads and a 5.0 rating.",
    tag: "Mobile app development",
    stats: [
      { value: "1,000+", label: "downloads on Google Play." },
      { value: "5.0", label: "rating on both Google Play and the App Store." },
      { value: "2", label: "stores live: Android and iOS, from one React Native codebase." },
    ],
    products: [
      {
        name: "DocNish",
        points: [
          "Built the app in React Native with a Node.js/Express and MongoDB backend and Firebase Auth.",
          "Patient profiles, medical reports and document management in one place.",
          "Now live on Google Play (1,000+ downloads, rated 5.0) and the App Store (rated 5.0).",
        ],
        stack: ["React Native", "Node.js", "Express", "MongoDB", "Firebase Auth"],
      },
    ],
    badges: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.docnish.official" },
      { label: "App Store", href: "https://apps.apple.com/in/app/docnish/id6761616281" },
    ],
  },
];
