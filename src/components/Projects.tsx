import { useMemo, useState } from 'react'
import { projectCategories, projects } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function Projects() {
  const [category, setCategory] = useState('All')
  const filteredProjects = useMemo(
    () => projects.filter((project) => category === 'All' || project.category === category),
    [category],
  )

  return (
    <section id="projects" className="bg-cream-soft py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Selected Works"
          title="Case studies built around real-world constraints."
          description="A selection of production-minded systems spanning generative AI, predictive analytics, computer vision, and data engineering."
        />

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {projectCategories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                category === item
                  ? 'bg-ink text-white'
                  : 'border border-slate-200 bg-cream text-slate-600 hover:border-teal-500 hover:text-teal-700'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col rounded-3xl border border-slate-200 bg-cream p-6 shadow-soft sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
                    {project.category} · {project.year}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold text-ink">{project.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-slate-500">{project.subtitle}</p>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-mist font-display text-xs font-bold text-teal-700">
                  {project.year.slice(-2)}
                </span>
              </div>

              <div className="mt-7 space-y-5 text-sm leading-6 text-slate-600">
                <div>
                  <h4 className="font-bold text-ink">Problem</h4>
                  <p className="mt-1">{project.problem}</p>
                </div>
                <div>
                  <h4 className="font-bold text-ink">Architecture</h4>
                  <p className="mt-1">{project.architecture}</p>
                </div>
                <div className="rounded-xl border border-teal-100 bg-teal-50/60 p-4">
                  <h4 className="font-bold text-teal-900">Measurable outcome</h4>
                  <p className="mt-1 text-teal-900/80">{project.outcome}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((technology) => (
                  <span key={technology} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
