export type ProjectFrontmatter = {
  title: string
  year: string
  category: string
  excerpt: string
  tags: string[]
  featured: boolean
  order: number
  cover?: string
  repositoryUrl?: string
  repositoryLabel?: string
  demoUrl?: string
  status?: string
  canonicalUrl?: string
}

export type ReadingTime = {
  minutes: number
  label: string
  words: number
}

export type Project = ProjectFrontmatter & {
  slug: string
  content: string
  readingTime: ReadingTime
}