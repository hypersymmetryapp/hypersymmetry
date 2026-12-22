import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Lightbulb, Target, ListChecks, Workflow, Repeat, Users, ArrowRight, ArrowUpRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import Grain from "@/components/Grain";

export const metadata: Metadata = {
  title: "hypersymmetry: a planning workspace and a quantitative research lab",
  description:
    "hypersymmetry builds a planning workspace that connects ideas to goals to tasks, and runs a research lab that replicates quantitative finance papers as reproducible code.",
};

const RESEARCH_URL = "https://research.hypersymmetry.io";

const FEATURES = [
  { icon: Lightbulb, title: "Capture ideas", body: "Drop every idea in one place. Star the ones worth pursuing and they move onto your plan." },
  { icon: Target, title: "Turn them into goals", body: "Break an idea into goals and sub-goals, so every task traces back to the reason it exists." },
  { icon: ListChecks, title: "Ship the tasks", body: "Tasks and subtasks with due dates, times, priorities, tags and assignees, plus reminders when they're due." },
  { icon: Workflow, title: "See the whole plan", body: "A zoomable canvas lays out ideas, goals and tasks as one connected map of what you're working toward." },
  { icon: Repeat, title: "Type it, done", body: "Quick-add reads plain text: “draft memo fri 3pm #work @sam !!” becomes a dated, tagged, assigned, high-priority task." },
  { icon: Users, title: "Plan together", body: "Shared project boards with invites and live updates, and a home view that rolls up everything assigned to you." },
];

export default async function Landing() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect("/app");

  return (
    <div className="relative flex-1 overflow-hidden bg-black font-sans text-stone-200">
      <Grain opacity={0.14} />
      {/* soft glow behind the hero */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[-20rem] h-[40rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(120,113,108,0.35),transparent)] blur-2xl" />

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" className="font-mono text-lg font-bold tracking-tight text-white">hypersymmetry</Link>
        <nav className="flex items-center gap-5 text-sm">
          <a href="#workspace" className="hidden text-stone-400 hover:text-white sm:inline">workspace</a>
          <a href={RESEARCH_URL} className="hidden text-stone-400 hover:text-white sm:inline">research</a>
          <Link href="/login" className="text-stone-400 hover:text-white">sign in</Link>
          <Link href="/signup" className="rounded-md bg-white px-4 py-1.5 font-medium text-black hover:bg-stone-200">get started</Link>
        </nav>
      </header>

      <main className="relative z-10">
        <section className="mx-auto max-w-4xl px-6 pb-24 pt-20 text-center sm:pt-28">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
            From idea to done,<br className="hidden sm:block" /> in one connected plan.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-stone-400 sm:text-lg">
            hypersymmetry is a planning workspace that links your ideas to your goals to the tasks
            that get them done, for yourself or with your team. Alongside it, hypersymmetry research
            replicates quantitative finance papers as clean, reproducible code.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link href="/signup" className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-stone-200">
              Start planning <ArrowRight size={16} />
            </Link>
            <a href={RESEARCH_URL} className="inline-flex items-center gap-2 rounded-md border border-stone-700 px-5 py-2.5 text-sm text-stone-200 hover:bg-stone-900">
              Explore research <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        <section id="workspace" className="mx-auto max-w-6xl scroll-mt-10 px-6 pb-28">
          <p className="font-mono text-xs uppercase tracking-widest text-stone-500">the workspace</p>
          <h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Ideas, goals and tasks, kept in one structure instead of five apps.
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-stone-800 bg-stone-800 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <div key={title} className="bg-black p-7">
                <Icon size={20} className="text-stone-300" />
                <h3 className="mt-4 font-medium text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-28">
          <a
            href={RESEARCH_URL}
            className="group relative block overflow-hidden rounded-2xl border border-stone-800 p-10 sm:p-14"
          >
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,#4338ca_0%,transparent_55%),radial-gradient(ellipse_at_85%_80%,#c2410c_0%,transparent_55%),radial-gradient(ellipse_at_60%_10%,#0f766e_0%,transparent_50%)] opacity-70 transition-opacity group-hover:opacity-90" />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-widest text-white/70">hypersymmetry research</p>
              <h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                Quantitative finance papers, replicated and tested out of sample.
              </h2>
              <p className="mt-4 max-w-xl text-white/80">
                We take published arXiv q-fin research, rebuild it as clean Python, and stress-test
                whether the results hold up on data the authors never saw.
              </p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white">
                research.hypersymmetry.io <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>
        </section>
      </main>

      <footer className="relative z-10 border-t border-stone-900">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 font-mono text-xs text-stone-500 sm:flex-row">
          <span>© {new Date().getFullYear()} hypersymmetry</span>
          <div className="flex items-center gap-4">
            <a href="mailto:team@hypersymmetry.io" className="hover:text-stone-300">team@hypersymmetry.io</a>
            <a href="https://x.com/hypersymmetryio" target="_blank" rel="noopener noreferrer" className="hover:text-stone-300">@hypersymmetryio</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
