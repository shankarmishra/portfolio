import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Sora, Poppins, Caveat } from "next/font/google";
import "./globals.css";
import { profile, SITE_URL } from "@/content/profile";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import AskPortfolio from "@/components/AskPortfolio";
import RecruiterMode from "@/components/RecruiterMode";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-bricolage-v", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument-v", display: "swap" });
const sora = Sora({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sora-v", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-poppins-v", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["500"], variable: "--font-caveat-v", display: "swap" });

const description =
  "Shankar Mishra is a Python and AI backend engineer. LLM agents, RAG, computer vision pipelines and production APIs, with case studies and code.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${profile.name} · ${profile.role}`, template: `%s · ${profile.name}` },
  description,
  keywords: ["Shankar Mishra", "Python developer", "AI engineer", "Backend developer", "FastAPI", "LangGraph", "RAG", "Mumbai", "portfolio"],
  authors: [{ name: profile.name, url: SITE_URL }],
  openGraph: { type: "website", url: SITE_URL, siteName: profile.name, title: `${profile.name} · ${profile.role}`, description, locale: "en_IN", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image", title: `${profile.name} · ${profile.role}`, description, images: ["/og.jpg"] },
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#e4e4e4", colorScheme: "light" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: SITE_URL,
  image: `${SITE_URL}/photos/portrait-800.webp`,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: profile.education.school },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: ["Python", "FastAPI", "Flask", "Django", "LangGraph", "Retrieval-augmented generation", "OpenCV", "PostgreSQL", "React"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable} ${sora.variable} ${poppins.variable} ${caveat.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="font-poppins sr-only z-[100000] bg-ink px-4 py-3 text-[11px] tracking-[0.1em] text-white uppercase focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <div className="grain" aria-hidden="true" />
        <SmoothScroll />
        <Cursor />
        {children}
        <AskPortfolio />
        <RecruiterMode />
      </body>
    </html>
  );
}
