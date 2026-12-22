import type { Metadata } from "next";
import Grain from "@/components/Grain";
import s from "./research.module.css";

export const metadata: Metadata = {
  title: "hypersymmetry research: reproducible quantitative finance",
  description:
    "hypersymmetry research replicates arXiv quantitative finance papers as clean, reproducible Python, then stress-tests them out of sample.",
  alternates: { canonical: "https://research.hypersymmetry.io" },
};

const MAIN_URL = "https://hypersymmetry.io";

// Real arXiv q-fin subject classes.
const CATEGORIES = [
  ["q-fin.PM", "portfolio management"],
  ["q-fin.TR", "trading & market microstructure"],
  ["q-fin.ST", "statistical finance"],
  ["q-fin.RM", "risk management"],
  ["q-fin.CP", "computational finance"],
  ["q-fin.MF", "mathematical finance"],
  ["q-fin.PR", "pricing of securities"],
  ["q-fin.GN", "general finance"],
];

const PIPELINE = [
  ["01", "Ingest", "We track new arXiv q-fin papers and shortlist the ones with testable, data-driven claims."],
  ["02", "Extract", "Models, equations, data requirements and assumptions are pulled out of each paper, with machine assistance and a human check."],
  ["03", "Replicate", "Each paper is rebuilt as clean, documented Python in a standard repository: same data, same method, same numbers."],
  ["04", "Stress-test", "Then we push it further: new time periods, other markets, transaction costs, and regime diagnostics. Does the result survive?"],
];

const OUTPUTS = [
  ["Open replications", "Code repositories for each paper, built to a standard template so anyone can rerun them end to end."],
  ["Research write-ups", "Plain-language breakdowns of what a paper claims, what we found, and where it breaks."],
  ["Out-of-sample signals", "Models submitted to public, timestamped tournaments such as Numerai and CrunchDAO, so the track record is verified by a third party."],
];

const PRINCIPLES = [
  ["Reproducible or it didn't happen.", "Every number we publish comes with the code and data path to regenerate it."],
  ["Out of sample is the only sample.", "A backtest is a hypothesis. We judge results on data the model never touched."],
  ["Costs are part of the strategy.", "Slippage, fees and capacity are modeled, not footnoted."],
];

export default function Research() {
  return (
    <div className="relative flex-1 bg-[#07070a] font-sans text-white">
      <div aria-hidden className={s.field}>
        <div className={`${s.blob} ${s.b1}`} />
        <div className={`${s.blob} ${s.b2}`} />
        <div className={`${s.blob} ${s.b3}`} />
        <div className={`${s.blob} ${s.b4}`} />
      </div>
      <div aria-hidden className={s.vignette} />
      <Grain opacity={0.32} />

      <div className="relative z-10">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <span className="font-mono text-lg font-bold tracking-tight">
            hypersymmetry <span className="font-normal text-white/60">research</span>
          </span>
          <a href={MAIN_URL} className="font-mono text-sm text-white/70 hover:text-white">hypersymmetry.io ↗</a>
        </header>

        <main>
          <section className="mx-auto max-w-6xl px-6 pb-20 pt-24 sm:pt-36">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/70">reproducible quantitative finance</p>
            <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.95] tracking-tighter sm:text-7xl lg:text-8xl">
              We replicate the papers.<br />
              <span className="text-white/55">Then we try to break them.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/80">
              hypersymmetry research turns arXiv quantitative finance papers into clean, reproducible
              code and tests whether their results hold up out of sample.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#pipeline" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black hover:bg-white/85">How it works</a>
              <a href="mailto:team@hypersymmetry.io" className={`${s.glass} rounded-full px-6 py-3 text-sm hover:bg-white/10`}>Get in touch</a>
            </div>
          </section>

          <div className="overflow-hidden border-y border-white/10 py-4">
            <div className={s.marquee}>
              {[...CATEGORIES, ...CATEGORIES].map(([code, name], i) => (
                <span key={i} className="mx-8 whitespace-nowrap font-mono text-sm text-white/70">
                  <span className="text-white">{code}</span> <span className="text-white/45">{name}</span>
                </span>
              ))}
            </div>
          </div>

          <section id="pipeline" className="mx-auto max-w-6xl scroll-mt-8 px-6 py-28">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/60">the pipeline</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">From PDF to verdict, the same way every time.</h2>
            <div className="mt-14 grid gap-4 md:grid-cols-4">
              {PIPELINE.map(([n, title, body]) => (
                <div key={n} className={`${s.glass} rounded-2xl p-6`}>
                  <span className="font-mono text-sm text-white/50">{n}</span>
                  <h3 className="mt-6 text-xl font-medium">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-6 pb-28">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/60">what we publish</p>
            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {OUTPUTS.map(([title, body]) => (
                <div key={title} className="grid gap-2 py-8 md:grid-cols-[1fr_2fr] md:gap-10">
                  <h3 className="text-2xl font-medium tracking-tight">{title}</h3>
                  <p className="leading-relaxed text-white/70">{body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-6 pb-32">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/60">principles</p>
            <div className="mt-8 grid gap-10 md:grid-cols-3">
              {PRINCIPLES.map(([title, body]) => (
                <div key={title}>
                  <h3 className="text-xl font-medium leading-snug">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-6 pb-24">
            <div className={`${s.glass} rounded-3xl px-8 py-14 text-center sm:px-16`}>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Have a paper you want tested?</h2>
              <p className="mx-auto mt-4 max-w-xl text-white/70">
                Suggestions, collaborations and data partnerships are welcome.
              </p>
              <a href="mailto:team@hypersymmetry.io" className="mt-8 inline-block rounded-full bg-white px-6 py-3 text-sm font-medium text-black hover:bg-white/85">
                team@hypersymmetry.io
              </a>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 font-mono text-xs text-white/50 sm:flex-row">
            <span>© {new Date().getFullYear()} hypersymmetry</span>
            <span>Research only. Nothing here is investment advice.</span>
            <a href="https://x.com/hypersymmetryio" target="_blank" rel="noopener noreferrer" className="hover:text-white">@hypersymmetryio</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
