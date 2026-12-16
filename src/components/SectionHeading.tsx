interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  light?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className={`mb-3 text-xs font-bold uppercase tracking-[0.24em] ${light ? 'text-cyan' : 'text-teal-700'}`}>
        {eyebrow}
      </p>
      <h2 className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${light ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-7 sm:text-lg ${light ? 'text-slate-300' : 'text-slate-600'}`}>
          {description}
        </p>
      )}
    </div>
  )
}
