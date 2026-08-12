import Link from 'next/link'
import type { Project } from '@/lib/projects/types'

export function ProjectHero({ project }: { project: Project }) {
  return (
    <header className="flex min-h-[70vh] flex-col justify-center pt-28 pb-20">
      <div className="anim-fade-up-1 mb-6 flex flex-wrap items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.15em] text-amber">
        <span>{project.year}</span><span className="text-dim">/</span><span>{project.category}</span>
      </div>
      <h1 className="anim-fade-up-2 max-w-4xl font-syne text-[clamp(2.4rem,6vw,4.2rem)] font-extrabold leading-[1.05] text-snow">
        {project.title}
      </h1>
      <p className="anim-fade-up-3 mt-5 max-w-2xl text-lg leading-[1.8] text-muted">{project.excerpt}</p>
      <div className="anim-fade-up-4 mt-8 flex flex-wrap gap-2">
        {project.tags.map((tag) => <span key={tag} className="border border-stroke bg-bg2 px-3 py-1 font-mono text-[0.65rem] tracking-[0.05em] text-cream/80">{tag}</span>)}
      </div>
      <div className="anim-fade-up-5 mt-8 flex flex-wrap gap-3">
        {project.repositoryUrl && <a className="case-btn case-btn-primary" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">{project.repositoryLabel || 'Ver repositorio'} ↗</a>}
        {project.demoUrl && <a className="case-btn case-btn-ghost" href={project.demoUrl} target="_blank" rel="noopener noreferrer">Ver demo ↗</a>}
        <Link className="case-btn case-btn-ghost" href="/portfolio#projects">← Volver a proyectos</Link>
      </div>
    </header>
  )
}