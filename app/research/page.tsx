import type { Metadata } from "next";
import Grain from "@/components/Grain";
import s from "./research.module.css";

export const metadata: Metadata = {
  title: "hypersymmetry research",
  description: "AI-driven proprietary research in quantitative finance.",
  alternates: { canonical: "https://research.hypersymmetry.io" },
};

export default function Research() {
  return (
    <div className="relative flex flex-1 flex-col bg-[#07070a] font-sans text-white">
      <div aria-hidden className={s.field}>
        <div className={`${s.blob} ${s.b1}`} />
        <div className={`${s.blob} ${s.b2}`} />
        <div className={`${s.blob} ${s.b3}`} />
        <div className={`${s.blob} ${s.b4}`} />
      </div>
      <div aria-hidden className={s.vignette} />
      <Grain opacity={0.32} />

      <main className="relative z-10 flex min-h-screen flex-1 flex-col justify-between px-6 py-8 sm:px-10">
        <span className="font-mono text-sm font-bold tracking-tight">
          hypersymmetry <span className="font-normal text-white/60">research</span>
        </span>

        <div>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tighter sm:text-7xl">
            AI-driven proprietary research.
          </h1>
          <p className="mt-6 font-mono text-sm text-white/70">More coming soon.</p>
        </div>

        <div className="flex items-center justify-between font-mono text-xs text-white/60">
          <a href="mailto:team@hypersymmetry.io" className="hover:text-white">team@hypersymmetry.io</a>
          <a href="https://hypersymmetry.io" className="hover:text-white">hypersymmetry.io ↗</a>
        </div>
      </main>
    </div>
  );
}
