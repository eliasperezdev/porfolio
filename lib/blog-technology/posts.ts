import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import type { TechnicalPost, TechnicalPostFrontmatter, TechnicalReadingTime } from './types'

/** Deliberately separate: technical entries have their own dataset. */
export const TECHNICAL_POSTS_DIRECTORY = path.join(process.cwd(), 'content', 'technical-posts')
const WORDS_PER_MINUTE = 200

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}

function isTechnicalPostFrontmatter(
  value: matter.GrayMatterFile<string>['data'],
): value is TechnicalPostFrontmatter {
  return (
    typeof value.title === 'string' && value.title.trim().length > 0 &&
    typeof value.date === 'string' && isValidDate(value.date) &&
    Array.isArray(value.tags) && value.tags.length > 0 &&
    value.tags.every((tag: unknown) => typeof tag === 'string' && tag.trim().length > 0) &&
    typeof value.excerpt === 'string' && value.excerpt.trim().length > 0
  )
}

function calculateReadingTime(content: string): TechnicalReadingTime {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))

  return { minutes, label: `${minutes} min de lectura`, words }
}

function getTechnicalPostFilenames(): string[] {
  if (!fs.existsSync(TECHNICAL_POSTS_DIRECTORY)) return []

  return fs.readdirSync(TECHNICAL_POSTS_DIRECTORY)
    .filter((filename) => filename.endsWith('.mdx'))
    .sort()
}

function readTechnicalPostFile(filename: string): TechnicalPost {
  const source = fs.readFileSync(path.join(TECHNICAL_POSTS_DIRECTORY, filename), 'utf8')
  const { data, content } = matter(source)

  if (!isTechnicalPostFrontmatter(data)) {
    throw new Error(`Frontmatter técnico inválido en content/technical-posts/${filename}`)
  }

  return {
    ...data,
    slug: filename.replace(/\.mdx$/, ''),
    content,
    readingTime: calculateReadingTime(content),
  }
}

export function getAllTechnicalPosts(): TechnicalPost[] {
  return getTechnicalPostFilenames()
    .map(readTechnicalPostFile)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getTechnicalPostBySlug(slug: string): TechnicalPost | null {
  const filename = `${slug}.mdx`
  if (!getTechnicalPostFilenames().includes(filename)) return null
  return readTechnicalPostFile(filename)
}

export function getTechnicalPostOrThrow(slug: string): TechnicalPost {
  const post = getTechnicalPostBySlug(slug)
  if (!post) throw new Error(`No existe un post técnico con el slug "${slug}"`)
  return post
}

export function getAvailableTechnicalTags(): string[] {
  return [...new Set(getAllTechnicalPosts().flatMap((post) => post.tags))].sort((a, b) =>
    a.localeCompare(b, 'es'),
  )
}

export function getTechnicalPostsByTag(tag: string): TechnicalPost[] {
  return getAllTechnicalPosts().filter((post) => post.tags.includes(tag))
}

export function validateTechnicalPosts(): void {
  const slugs = getTechnicalPostFilenames().map((filename) => filename.replace(/\.mdx$/, ''))
  const duplicateSlugs = slugs.filter((slug, index) => slugs.indexOf(slug) !== index)
  if (duplicateSlugs.length > 0) {
    throw new Error(`Slugs técnicos duplicados: ${[...new Set(duplicateSlugs)].join(', ')}`)
  }
  getAllTechnicalPosts()
}