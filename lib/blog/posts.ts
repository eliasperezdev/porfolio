import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import type { BlogPost, PostFrontmatter, ReadingTime } from './types'

const POSTS_DIRECTORY = path.join(process.cwd(), 'content', 'posts')
const WORDS_PER_MINUTE = 200

function isPostFrontmatter(value: matter.GrayMatterFile<string>['data']): value is PostFrontmatter {
  return (
    typeof value.title === 'string' &&
    typeof value.date === 'string' &&
    Array.isArray(value.tags) &&
    value.tags.every((tag: unknown) => typeof tag === 'string') &&
    typeof value.excerpt === 'string'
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

function readPostFile(filename: string): BlogPost {
  const source = fs.readFileSync(path.join(POSTS_DIRECTORY, filename), 'utf8')
  const { data, content } = matter(source)

  if (!isPostFrontmatter(data)) {
    throw new Error(`Frontmatter inválido en content/posts/${filename}`)
  }

  const slug = filename.replace(/\.mdx$/, '')

  return {
    ...data,
    slug,
    content,
    readingTime: calculateReadingTime(content),
  }
}

function getPostFilenames() {
  if (!fs.existsSync(POSTS_DIRECTORY)) return []

  return fs
    .readdirSync(POSTS_DIRECTORY)
    .filter((filename) => filename.endsWith('.mdx'))
}

export function getAllPosts(): BlogPost[] {
  return getPostFilenames()
    .map(readPostFile)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getPostBySlug(slug: string): BlogPost | null {
  const filename = `${slug}.mdx`

  if (!getPostFilenames().includes(filename)) return null

  return readPostFile(filename)
}

export function getPostOrThrow(slug: string): BlogPost {
  const post = getPostBySlug(slug)

  if (!post) {
    throw new Error(`No existe un post con el slug "${slug}"`)
  }

  return post
}

export function getAvailableTags(): string[] {
  return [...new Set(getAllPosts().flatMap((post) => post.tags))].sort((a, b) =>
    a.localeCompare(b, 'es'),
  )
}

export function getPostsByTag(tag: string): BlogPost[] {
  return getAllPosts().filter((post) => post.tags.some((postTag) => postTag === tag))
}