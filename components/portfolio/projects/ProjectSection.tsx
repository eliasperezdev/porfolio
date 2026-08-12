import type { ReactNode } from 'react'

export function ProjectSection({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return (
    <section className="mb-24" aria-labelledby={`project-section-${number}`}>
      <div className="mb-10 flex items-center gap-6">
        <span className="whitespace-nowrap font-mono text-[0.7rem] tracking-[0.15em] text-amber">// {number}</span>
        <div className="h-px flex-1 bg-stroke" />
        <h2 id={`project-section-${number}`} className="font-syne text-2xl font-extrabold text-snow">{title}</h2>
      </div>
      {children}
    </section>
  )
}