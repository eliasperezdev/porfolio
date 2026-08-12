import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MDXContent } from '@/components/blog/MDXContent'
import { AIUsage } from '@/components/portfolio/projects/AIUsage'
import { DecisionList } from '@/components/portfolio/projects/DecisionList'
import { EvidenceGrid } from '@/components/portfolio/projects/EvidenceGrid'
import { ImpactGrid } from '@/components/portfolio/projects/ImpactGrid'
import { ProjectSection } from '@/components/portfolio/projects/ProjectSection'
import { ProjectCaseStudy } from '@/components/portfolio/projects/ProjectCaseStudy'
import { getAllProjects, getProjectBySlug } from '@/lib/projects/projects'

type ProjectPageProps = { params: Promise<{ slug: string }> }
const SITE_URL = 'https://eliasperez.com.ar'

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}
  const url = project.canonicalUrl || `${SITE_URL}/portfolio/proyectos/${project.slug}`
  return { title: `${project.title} — Case Study`, description: project.excerpt, alternates: { canonical: url }, openGraph: { type: 'article', url, title: `${project.title} — Case Study`, description: project.excerpt, ...(project.cover ? { images: [project.cover] } : {}) }, twitter: { card: 'summary_large_image', title: `${project.title} — Case Study`, description: project.excerpt, ...(project.cover ? { images: [project.cover] } : {}) } }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()
  const projects = getAllProjects()
  const index = projects.findIndex((candidate) => candidate.slug === project.slug)
  return <ProjectCaseStudy project={project} previous={index > 0 ? projects[index - 1] : undefined} next={index < projects.length - 1 ? projects[index + 1] : undefined} content={<MDXContent source={project.content} components={{ AIUsage, DecisionList, EvidenceGrid, ImpactGrid, ProjectSection }} />} />
}