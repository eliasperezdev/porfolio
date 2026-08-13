import type { Project } from '@/lib/projects/types'

export function Resources({ project }: { project: Project }) {
  const resources = [project.demoUrl && { label: 'DEMO', name: 'Ver demo en vivo', href: project.demoUrl, icon: '↗' }, project.repositoryUrl && { label: project.repositoryLabel || 'REPOSITORIO', name: project.repositoryLabel || 'Código fuente', href: project.repositoryUrl, icon: '⌘' }].filter(Boolean) as { label: string; name: string; href: string; icon: string }[]
  if (!resources.length) return null
  return <section className="mb-24 border border-stroke bg-surface p-6 sm:p-12" aria-labelledby="resources-title"><h2 id="resources-title" className="mb-8 font-syne text-xl font-bold text-snow">Recursos</h2><div className="grid gap-4 sm:grid-cols-2">{resources.map((resource) => <a key={resource.href} href={resource.href} target="_blank" rel="noopener noreferrer" className="case-resource"><span className="font-mono text-amber">{resource.icon}</span><span><span className="block font-mono text-[0.65rem] tracking-[0.08em] text-muted">{resource.label}</span><span className="text-sm text-snow">{resource.name}</span></span></a>)}</div></section>
}