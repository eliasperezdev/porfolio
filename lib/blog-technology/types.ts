export type TechnicalPostFrontmatter = {
  title: string
  date: string
  tags: string[]
  excerpt: string
}

export type TechnicalReadingTime = {
  minutes: number
  label: string
  words: number
}

export type TechnicalPost = TechnicalPostFrontmatter & {
  slug: string
  content: string
  readingTime: TechnicalReadingTime
}