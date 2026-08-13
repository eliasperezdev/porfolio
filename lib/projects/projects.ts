import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import type { Project, ProjectFrontmatter, ReadingTime } from './types'

const PROJECTS_DIRECTORY = path.join(process.cwd(), 'content', 'projects')
const WORDS_PER_MINUTE = 200

function isOptionalString(value: unknown): value is string | undefined {
  return value === undefined || typeof value === 'string'
}

function isProjectFrontmatter(value: matter.GrayMatterFile<string>['data']): value is ProjectFrontmatter {
  return (
    typeof value.title === 'string' &&
    typeof value.year === 'string' &&
    typeof value.category === 'string' &&
    typeof value.excerpt === 'string' &&
    Array.isArray(value.tags) &&
    value.tags.every((tag: unknown) => typeof tag === 'string') &&
    typeof value.featured === 'boolean' &&
    typeof value.order === 'number' &&
    Number.isFinite(value.order) &&
    isOptionalString(value.cover) &&
    isOptionalString(value.repositoryUrl) &&
    isOptionalString(value.repositoryLabel) &&
    isOptionalString(value.demoUrl) &&
    isOptionalString(value.status) &&
    isOptionalString(value.canonicalUrl)
  )
}

function calculateReadingTime(content: string): ReadingTime {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))

  return {
    minutes,
    label: `${minutes} min de lectura`,
    words,
  }
}

function readProjectFile(filename: string): Project {
  const source = fs.readFileSync(path.join(PROJECTS_DIRECTORY, filename), 'utf8')
  const { data, content } = matter(source)

  if (!isProjectFrontmatter(data)) {
    throw new Error(
      `Frontmatter inválido en content/projects/${filename}. ` +
        'Se requieren title, year, category, excerpt, tags, featured y order.',
    )
  }

  return {
    ...data,
    slug: filename.replace(/\.mdx$/, ''),
    content,
    readingTime: calculateReadingTime(content),
  }
}

function getProjectFilenames(): string[] {
  if (!fs.existsSync(PROJECTS_DIRECTORY)) return []

  return fs
    .readdirSync(PROJECTS_DIRECTORY, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.mdx'))
    .map((entry) => entry.name)
}

export function getAllProjects(): Project[] {
  return getProjectFilenames()
    .map(readProjectFile)
    .sort((a, b) => a.order - b.order || b.year.localeCompare(a.year) || a.slug.localeCompare(b.slug))
}

export function getProjectBySlug(slug: string): Project | null {
  const filename = `${slug}.mdx`

  if (!getProjectFilenames().includes(filename)) return null

  return readProjectFile(filename)
}

export function getProjectOrThrow(slug: string): Project {
  const project = getProjectBySlug(slug)

  if (!project) {
    throw new Error(`No existe un proyecto con el slug "${slug}"`)
  }

  return project
}