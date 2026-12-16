import { BriefcaseBusiness } from 'lucide-react'
import { about } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="About & Career Progression"
          title="Eight years of building, learning, and shipping."
          description="A career shaped by strong engineering fundamentals and a steady move toward intelligent, production-ready systems."
        />

        <div id="experience" className="mt-14 grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6 text-base leading-8 text-slate-600">
            <p>{about.introduction}</p>
            <p>{about.progression}</p>
            <div className="rounded-2xl border border-teal-100 bg-mist p-6">
              <div className="flex items-center gap-3 text-ink">
                <BriefcaseBusiness className="text-teal-700" size={22} />
                <span className="font-display font-bold">2018 – Present</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Progressive experience across backend development, data engineering, machine learning, and generative AI.
              </p>
            </div>
          </div>

          <div className="relative border-l border-slate-200 pl-8">
            {about.timeline.map((item, index) => (
              <article key={item.period} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[2.4rem] top-1 h-4 w-4 rounded-full border-4 border-white bg-teal-600 shadow-[0_0_0_1px_#99f6e4]" />
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
                  {item.period}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-ink">{item.role}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.description}</p>
                {index < about.timeline.length - 1 && (
                  <div className="mt-8 h-px w-full bg-slate-100" />
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
