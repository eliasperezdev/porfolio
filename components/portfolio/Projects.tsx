import Link from 'next/link'
import type { ReactNode } from 'react'
import { getAllProjects } from '@/lib/projects/projects'
import RevealSection from './RevealSection'
import SectionHeader from './SectionHeader'

function Tag({ children }: { children: string }) {
  return <span className="border border-stroke bg-surface px-2 py-1 font-mono text-[0.65rem] tracking-[0.05em] text-cream/70">{children}</span>
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="font-mono text-[0.65rem] tracking-[0.08em] text-amber transition-colors hover:bg-amber hover:text-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber">{children}</a>
}

export default function Projects() {
  const projects = getAllProjects()

  return <section id="projects" className="relative z-[1] mx-auto min-w-0 max-w-[1100px] px-4 sm:px-12"><RevealSection><SectionHeader tag="// 01" title="Proyectos" /></RevealSection><RevealSection className="mb-24"><div className="grid grid-cols-1 gap-px bg-stroke md:grid-cols-2">{projects.map((project) => <article key={project.slug} className={`project-card min-w-0 bg-surface p-6 transition-colors duration-200 hover:bg-[#17172a] sm:p-10 ${project.featured ? 'md:col-span-2 md:grid md:grid-cols-2 md:items-center md:gap-12' : ''}`}><div><div className="mb-6 flex flex-wrap items-center justify-between gap-2"><span className="font-mono text-[0.7rem] tracking-[0.1em] text-muted">{project.year}</span><span className="border border-amber px-2 py-0.5 font-mono text-[0.65rem] tracking-[0.1em] text-amber opacity-70">{project.category}</span></div><h3 className="mb-3 font-syne text-[1.4rem] font-bold leading-tight text-snow">{project.title}</h3><p className="mb-5 text-[0.9rem] leading-[1.7] text-muted">{project.excerpt}</p><div className="mb-6 flex flex-wrap gap-2">{project.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div><div className="flex flex-wrap items-center gap-4"><Link href={`/portfolio/proyectos/${project.slug}`} className="font-mono text-[0.7rem] tracking-[0.08em] text-snow underline decoration-amber underline-offset-4 transition-colors hover:text-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber">Ver case study →</Link>{project.demoUrl && <ExternalLink href={project.demoUrl}>Demo ↗</ExternalLink>}{project.repositoryUrl && <ExternalLink href={project.repositoryUrl}>{project.repositoryLabel || 'GitHub'} ↗</ExternalLink>}</div></div>{project.featured && <div className="mt-8 min-h-[200px] border border-stroke bg-surface p-6 font-mono text-[0.75rem] leading-[1.8] text-muted md:mt-0"><span className="text-dim">// case-study.md</span><br />&gt; problema<br />&gt; decisiones<br />&gt; evidencia<br />&gt; impacto</div>}</article>)}</div></RevealSection></section>
}