import { Award, GraduationCap } from 'lucide-react'
import { credentials } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function Credentials() {
  return (
    <section id="credentials" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Education & Certifications"
          title="Formal foundations, continuously expanded."
          description="Academic training complemented by focused study in production AI engineering and applied machine learning."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {credentials.map((credential) => {
            const Icon = credential.type === 'Education' ? GraduationCap : Award
            return (
              <article key={credential.title} className="rounded-2xl border border-slate-200 p-6 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-mist text-teal-700">
                    <Icon size={21} />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                    {credential.period}
                  </span>
                </div>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                  {credential.type}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-ink">{credential.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{credential.organization}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
