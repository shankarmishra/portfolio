import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeUp from "@/components/FadeUp";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Experience",
  description: "Internships: building BrahmAI and GIVARA Care at Vizilare Technology, and the DocNish app at Nish E-Service.",
  alternates: { canonical: "/experience/" },
};

export default function ExperiencePage() {
  return (
    <main id="main" className="relative min-h-screen w-full overflow-x-clip bg-paper">
      <Navbar />
      <section id="experience" className="relative px-5 md:px-10" style={{ paddingTop: "calc(var(--nav-h) + 4rem)" }}>
        <div className="grid-rules pointer-events-none absolute inset-0 z-0" />
        <div className="relative z-10 mx-auto max-w-6xl pb-[clamp(72px,10vw,140px)]">
          <FadeUp>
            <span className="mark">02 · Experience</span>
            <h1 className="mt-6 flex flex-col">
              <span className="font-instrument text-[clamp(30px,5vw,64px)] leading-[1.1] text-violet italic">Currently in</span>
              <span className="font-bricolage text-[clamp(56px,12vw,170px)] leading-[0.85] font-extrabold tracking-tighter text-ink uppercase">Production</span>
            </h1>
            <p className="font-sora mt-6 max-w-[52ch] text-[15px] leading-[1.75] text-muted">
              Where the code meets real teachers, real patients and real payments. Two internships, three products, all of them live.
            </p>
          </FadeUp>

          <div className="mt-[clamp(48px,7vw,96px)] space-y-8">
            {experience.map((job, n) => (
              <FadeUp key={job.company} delay={n * 0.05}>
                <article className="overflow-hidden rounded-[28px] bg-ink text-white shadow-[0_30px_80px_-40px_rgba(0,0,0,.6)]">
                  <div className="relative p-6 md:p-12">
                    <div className="grid-rules-inverse pointer-events-none absolute inset-0" />
                    <div className="relative flex flex-wrap items-center justify-between gap-3">
                      <span className="font-poppins text-[11px] font-bold tracking-[0.16em] text-violet uppercase">{job.period}</span>
                      <span className="font-poppins rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-zinc-400 uppercase">{job.tag}</span>
                    </div>
                    <h2 className="font-bricolage relative mt-5 text-[clamp(30px,4.6vw,56px)] leading-[1.02] font-extrabold tracking-tight">{job.role}</h2>
                    <p className="font-instrument relative mt-2 text-[clamp(22px,2.6vw,32px)] text-zinc-400 italic">{job.company}</p>
                    <p className="font-sora relative mt-6 max-w-[62ch] text-[15px] leading-[1.8] text-[#9B9B9B]">{job.summary}</p>

                    <div className="relative mt-10 grid gap-6 border-t border-zinc-800 pt-8 md:grid-cols-3 md:gap-10">
                      {job.stats.map((s) => (
                        <div key={s.value}>
                          <p className="font-bricolage text-[clamp(40px,5vw,64px)] leading-none font-extrabold text-white tabular-nums">{s.value}</p>
                          <p className="font-sora mt-3 text-[13px] leading-relaxed text-zinc-500">{s.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-px bg-zinc-800 md:grid-cols-2">
                    {job.products.map((p) => (
                      <div key={p.name} className={`bg-[#141414] p-6 md:p-10 ${job.products.length === 1 ? "md:col-span-2" : ""}`}>
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                          <h3 className="font-bricolage text-[24px] font-bold tracking-tight">{p.name}</h3>
                          <div className="flex items-center gap-4">
                            {p.period && <span className="font-poppins text-[10px] font-bold tracking-[0.14em] text-zinc-500 uppercase">{p.period}</span>}
                            {p.link && (
                              <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="font-poppins underline-grow inline-flex items-center gap-1 py-1 text-[10px] font-bold tracking-[0.14em] text-violet uppercase">
                                {p.link.label}<ArrowUpRight size={12} />
                              </a>
                            )}
                          </div>
                        </div>
                        <ul className="mt-5 space-y-3">
                          {p.points.map((pt) => (
                            <li key={pt} className="font-sora flex gap-3 text-[14px] leading-[1.7] text-zinc-400">
                              <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />{pt}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6 flex flex-wrap gap-2">
                          {p.stack.map((s) => <span key={s} className="font-poppins rounded-full border border-zinc-800 px-3 py-1 text-[10px] font-bold tracking-[0.1em] text-zinc-400 uppercase">{s}</span>)}
                        </div>
                        {p.caseStudy && (
                          <Link href={`/work/${p.caseStudy}/`} className="press font-poppins mt-7 inline-flex items-center gap-2 rounded-full bg-violet px-5 py-2.5 text-[10px] font-bold tracking-[0.14em] text-white uppercase">
                            Read the case study <ArrowUpRight size={14} />
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-zinc-800 px-6 py-5 md:px-12">
                    {job.badges?.map((b) => (
                      <a key={b.label} href={b.href} target="_blank" rel="noopener noreferrer" className="press font-poppins inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[10px] font-bold tracking-[0.14em] text-ink uppercase">
                        Get it on {b.label} <ArrowUpRight size={13} />
                      </a>
                    ))}
                    <a href={job.certificate} target="_blank" rel="noopener noreferrer" className="font-poppins underline-grow ml-auto inline-flex items-center gap-1 py-1 text-[10px] font-bold tracking-[0.14em] text-zinc-400 uppercase hover:text-white">
                      Internship certificate <ArrowUpRight size={12} />
                    </a>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>

          <FadeUp className="mt-14 flex flex-wrap items-center gap-4">
            <Link href="/#projects" className="press font-poppins inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-[12px] font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-violet">
              See the work <ArrowUpRight size={15} />
            </Link>
            <a href={profile.resume} download="Shankar_Mishra_Resume.pdf" className="press font-poppins inline-flex items-center gap-2 rounded-full border border-ink px-8 py-4 text-[12px] font-bold tracking-[0.12em] text-ink uppercase transition-colors hover:bg-ink hover:text-white">
              Download résumé <Download size={15} />
            </a>
          </FadeUp>
        </div>
      </section>
      <Footer />
    </main>
  );
}
