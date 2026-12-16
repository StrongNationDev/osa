import { ArrowDown, Download, Sparkles } from 'lucide-react'
import { hero, resumePath } from '../data/portfolioData'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-white">
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan/10 blur-3xl" />
      <div className="absolute -bottom-48 left-1/3 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:py-28 lg:px-8 lg:py-36">
        <div className="max-w-5xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan">
            <Sparkles size={14} /> Available for high-impact AI projects
          </div>
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            {hero.name}
          </h1>
          <p className="mt-7 max-w-4xl text-xl font-semibold leading-8 text-slate-200 sm:text-2xl">
            {hero.title} <span className="text-cyan">|</span> {hero.subtitle}
          </p>
          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
            {hero.summary}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan px-6 py-3.5 text-sm font-bold text-ink transition hover:bg-teal-300"
            >
              View Selected Works <ArrowDown size={17} />
            </a>
            <a
              href={resumePath}
              download
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition hover:border-white/50 hover:bg-white/5"
            >
              <Download size={17} /> Download Resume (PDF)
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
          {hero.metrics.map((metric) => (
            <div key={metric} className="bg-ink/80 px-6 py-5 text-sm font-semibold text-slate-200">
              <span className="mr-2 text-cyan">•</span>
              {metric}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
