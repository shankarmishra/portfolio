import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/content/projects";
import Cover from "@/components/Cover";
import FadeUp from "@/components/FadeUp";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = caseStudies.find((c) => c.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title} case study`,
    description: p.tagline,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: { title: `${p.title} · case study by Shankar Mishra`, description: p.tagline, url: `/work/${p.slug}/`, type: "article" },
  };
}

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <FadeUp className="grid gap-6 border-t border-ink/10 py-14 md:grid-cols-[240px_1fr] md:gap-12 md:py-20">
      <div className="md:sticky md:top-28 md:self-start">
        <span className="font-instrument text-[44px] leading-none text-ink/20 italic">{n}</span>
        <p className="mark mt-2">{title}</p>
      </div>
      <div>{children}</div>
    </FadeUp>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = caseStudies.findIndex((c) => c.slug === slug);
  if (i < 0) notFound();
  const p = caseStudies[i];
  const accent = p.color.accent;
  const next = caseStudies[(i + 1) % caseStudies.length];
  const prev = caseStudies[(i - 1 + caseStudies.length) % caseStudies.length];

  return (
    <main id="main" className="relative min-h-screen w-full overflow-x-clip bg-paper">
      <Navbar onDark />

      <header className="on-dark relative overflow-hidden rounded-b-[32px] bg-ink px-5 pb-16 text-white md:rounded-b-[90px] md:px-10 md:pb-24" style={{ paddingTop: "calc(var(--nav-h) + 3rem)" }}>
        <div className="grid-rules-inverse pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl">
          <Link href="/#projects" className="font-poppins underline-grow inline-flex items-center gap-2 py-1 text-[10px] font-bold tracking-[0.16em] text-zinc-400 uppercase hover:text-white">
            <ArrowLeft size={13} /> All work
          </Link>
          <FadeUp className="mt-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-poppins text-[11px] font-bold tracking-[0.16em] uppercase" style={{ color: accent }}>{p.year}</span>
              <span className="h-px w-6 bg-zinc-600" />
              <span className="mark !text-zinc-500">{p.context ?? p.category}</span>
            </div>
            <h1 className="font-bricolage mt-5 text-[clamp(48px,9vw,128px)] leading-[0.88] font-extrabold tracking-tighter uppercase">{p.title}</h1>
            <p className="font-instrument mt-6 max-w-[34ch] text-[clamp(22px,2.6vw,34px)] leading-[1.25] text-zinc-300 italic">{p.tagline}</p>
          </FadeUp>

          <FadeUp delay={0.08} className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2 lg:grid-cols-4">
            {p.results.map((r) => (
              <div key={r.label} className="bg-[#141414] p-6">
                <p className="font-bricolage text-[clamp(32px,4vw,48px)] leading-none font-extrabold tabular-nums">{r.value}</p>
                <p className="font-poppins mt-3 text-[10px] leading-snug font-bold tracking-[0.12em] text-zinc-500 uppercase">{r.label}</p>
              </div>
            ))}
          </FadeUp>

          <FadeUp delay={0.12} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            <span className="font-sora text-[13px] text-zinc-500">Role: <span className="text-zinc-300">{p.role}</span></span>
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="press font-poppins inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[10px] font-bold tracking-[0.14em] text-white uppercase" style={{ backgroundColor: accent }}>
                {l.label} <ArrowUpRight size={14} />
              </a>
            ))}
          </FadeUp>
        </div>
      </header>

      <div className="relative px-5 md:px-10">
        <div className="grid-rules pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl">
          <FadeUp className="-mt-2 pt-14 md:pt-20">
            <div className="relative aspect-[16/8] overflow-hidden rounded-2xl shadow-[0_28px_56px_-20px_rgba(0,0,0,0.35)]" style={{ boxShadow: `0 28px 56px -16px ${accent}40, 0 0 0 1px ${accent}25` }}>
              <Cover title={p.title} motif={p.motif} bg={p.color.bg} ink={p.color.ink} accent={accent} index={p.index} className="absolute inset-0 h-full w-full" />
            </div>
          </FadeUp>

          <div className="mt-10">
            <Block n="01" title="The problem">
              <p className="font-instrument text-[clamp(24px,2.8vw,36px)] leading-[1.3] text-ink italic">{p.problem}</p>
            </Block>

            <Block n="02" title="Constraints">
              <ul className="grid gap-4 sm:grid-cols-2">
                {p.constraints.map((c, k) => (
                  <li key={c} className="hover-lift rounded-2xl border border-ink/10 bg-white/55 p-5">
                    <span className="font-poppins text-[10px] font-bold tracking-[0.16em]" style={{ color: accent }}>{String(k + 1).padStart(2, "0")}</span>
                    <p className="font-sora mt-2 text-[14.5px] leading-[1.7] text-ink/80">{c}</p>
                  </li>
                ))}
              </ul>
            </Block>

            <Block n="03" title="Architecture">
              <ol className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-0">
                {p.architecture.map((a, k) => (
                  <li key={a.label} className="flex flex-col lg:flex-1 lg:flex-row lg:items-center">
                    <div className="flex-1 rounded-2xl border bg-white/60 p-4" style={{ borderColor: k === 0 ? accent : "rgba(14,14,14,0.1)" }}>
                      <p className="font-poppins text-[10px] font-bold tracking-[0.16em]" style={{ color: accent }}>{String(k + 1).padStart(2, "0")}</p>
                      <p className="font-bricolage mt-1 text-[16px] leading-tight font-bold">{a.label}</p>
                      <p className="font-sora mt-1.5 text-[12.5px] leading-snug text-muted">{a.detail}</p>
                    </div>
                    {k < p.architecture.length - 1 && (
                      <ArrowRight size={18} className="mx-auto my-1 shrink-0 rotate-90 text-muted lg:mx-1 lg:my-0 lg:rotate-0" aria-hidden="true" />
                    )}
                  </li>
                ))}
              </ol>
            </Block>

            <Block n="04" title="What it does">
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="font-sora flex gap-3 text-[15px] leading-[1.7] text-ink/80">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent }} />{f}
                  </li>
                ))}
              </ul>
            </Block>

            <Block n="05" title="Key decisions">
              <div className="space-y-10">
                {p.decisions.map((d) => (
                  <div key={d.title}>
                    <h3 className="font-bricolage text-[clamp(22px,2.4vw,28px)] leading-tight font-extrabold tracking-tight">{d.title}</h3>
                    <p className="font-sora mt-3 max-w-[64ch] text-[15px] leading-[1.8] text-muted">{d.body}</p>
                  </div>
                ))}
              </div>
            </Block>

            <Block n="06" title="Hard parts">
              <div className="grid gap-5 md:grid-cols-2">
                {p.hardParts.map((h) => (
                  <div key={h.title} className="on-dark rounded-2xl bg-ink p-7 text-white">
                    <span className="block h-1 w-10 rounded-full" style={{ background: accent }} />
                    <h3 className="font-bricolage mt-5 text-[20px] leading-tight font-bold">{h.title}</h3>
                    <p className="font-sora mt-3 text-[14px] leading-[1.75] text-zinc-400">{h.body}</p>
                  </div>
                ))}
              </div>
            </Block>

            <Block n="07" title="Stack">
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span key={s} className="font-poppins rounded-full border px-4 py-1.5 text-[11px] font-bold tracking-[0.1em] uppercase" style={{ borderColor: `${accent}55`, backgroundColor: `${accent}12`, color: accent }}>{s}</span>
                ))}
              </div>
            </Block>
          </div>

          <nav className="grid gap-4 border-t border-ink/10 py-14 md:grid-cols-2" aria-label="More case studies">
            <Link href={`/work/${prev.slug}/`} className="hover-lift group rounded-2xl border border-ink/10 bg-white/55 p-7">
              <span className="mark inline-flex items-center gap-2"><ArrowLeft size={12} /> Previous</span>
              <p className="font-bricolage mt-3 text-[clamp(26px,3vw,36px)] font-extrabold tracking-tight">{prev.title}</p>
            </Link>
            <Link href={`/work/${next.slug}/`} className="hover-lift group rounded-2xl bg-ink p-7 text-right text-white">
              <span className="mark inline-flex items-center gap-2 !text-zinc-500">Next <ArrowRight size={12} /></span>
              <p className="font-bricolage mt-3 text-[clamp(26px,3vw,36px)] font-extrabold tracking-tight">{next.title}</p>
            </Link>
          </nav>
        </div>
      </div>
      <Footer />
    </main>
  );
}
