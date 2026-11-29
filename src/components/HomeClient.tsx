"use client";
import { useEffect, useState } from "react";
import Preloader from "./Preloader";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Marquee from "./Marquee";
import About from "./About";
import Capabilities from "./Capabilities";
import Projects from "./Projects";
import Archive from "./Archive";
import Terminal from "./Terminal";
import Timeline from "./Timeline";
import Contact from "./Contact";
import Footer from "./Footer";

const FOCUS = ["LLM Agents", "RAG Systems", "Backend APIs", "Computer Vision", "Python", "Full-stack Products", "Testing & CI"];

export default function HomeClient() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (!loaded || !window.location.hash) return;
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
  }, [loaded]);
  return (
    <main id="main" className="relative min-h-screen w-full overflow-x-clip bg-paper">
      <Preloader onComplete={() => setLoaded(true)} />
      <Navbar />
      <Hero loaded={loaded} />
      <div className="relative z-20 border-y border-ink/10 bg-paper py-3 md:py-4">
        <Marquee items={FOCUS} className="text-ink/85" />
      </div>
      <About />
      <Capabilities />
      <Projects />
      <Archive />
      <Timeline />
      <Terminal />
      <Contact />
      <Footer />
    </main>
  );
}
