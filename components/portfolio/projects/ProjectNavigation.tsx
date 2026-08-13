import Link from 'next/link'
import type { Project } from '@/lib/projects/types'

export function ProjectNavigation({ previous, next }: { previous?: Project; next?: Project }) {
  const project = next || previous
  if (!project) return null
  return <nav className="border-t border-stroke py-12" aria-label="Navegación entre proyectos"><Link href={`/portfolio/proyectos/${project.slug}`} className="group flex items-center justify-between gap-8"><span><span className="mb-2 block font-mono text-[0.65rem] tracking-[0.1em] text-muted">{next ? 'SIGUIENTE PROYECTO' : 'PROYECTO ANTERIOR'}</span><span className="font-syne text-xl font-bold text-snow transition-colors group-hover:text-amber">{project.title}</span></span><span className="font-mono text-2xl text-amber">{next ? '→' : '←'}</span></Link></nav>
}