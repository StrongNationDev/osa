import { BrainCircuit, Braces, Database, Layers3 } from 'lucide-react'
import { skills } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

const icons = [Braces, BrainCircuit, Layers3, Database]

export function Skills() {
  return (
    <section id="skills" className="bg-ink py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Technical Expertise"
          title="A practical stack for intelligent products."
          description="Tools and practices selected for building reliable pipelines, useful models, and maintainable deployments."
          light
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {skills.map((skill, index) => {
            const Icon = icons[index]
            return (
              <article key={skill.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan/10 text-cyan">
                    <Icon size={21} />
                  </span>
                  <h3 className="font-display text-xl font-bold">{skill.title}</h3>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-300">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
