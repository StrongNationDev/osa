export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink py-8 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 text-sm sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p>© {new Date().getFullYear()} Ogundijo Stephen Abiodun.</p>
        <p>Python · Machine Learning · Generative AI</p>
      </div>
    </footer>
  )
}
