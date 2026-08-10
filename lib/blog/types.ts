export type PostFrontmatter = {
  title: string
  date: string
  tags: string[]
  excerpt: string
}

export type ReadingTime = {
  minutes: number
  label: string
  words: number
}

export type BlogPost = PostFrontmatter & {
  slug: string
  content: string
  readingTime: ReadingTime
}