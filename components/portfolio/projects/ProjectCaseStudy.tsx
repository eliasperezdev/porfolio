import type { ReactNode } from 'react'
import Link from 'next/link'
import type { Project } from '@/lib/projects/types'
import { ProjectHero } from './ProjectHero'
import { Resources } from './Resources'
import { ProjectNavigation } from './ProjectNavigation'

export function ProjectCaseStudy({ project, previous, next, content }: { project: Project; previous?: Project; next?: Project; content: ReactNode }) {
  return <><nav className="fixed inset-x-0 top-0 z-10 flex items-center justify-between border-b border-stroke bg-bg/90 px-6 py-4 backdrop-blur-md sm:px-16"><span className="font-mono text-sm tracking-[0.05em] text-amber">ELI.DEV_</span><Link href="/portfolio#projects" className="font-mono text-xs tracking-[0.08em] text-muted transition-colors hover:text-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber">← volver a proyectos</Link></nav><main className="relative z-[1] mx-auto max-w-[900px] px-6 sm:px-12"><ProjectHero project={project} /><article className="case-study-content">{content}</article><Resources project={project} /><ProjectNavigation previous={previous} next={next} /></main><footer className="relative z-[1] flex flex-wrap justify-between gap-4 border-t border-stroke px-6 py-8 font-mono text-[0.7rem] tracking-[0.08em] text-dim sm:px-16"><span>ELI.DEV_ — CASE STUDY</span><span>DISEÑADO Y CONSTRUIDO DESDE CERO_</span></footer></>
}