import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MDXContent } from '@/components/blog/MDXContent'
import { TechnicalPostHeader } from '@/components/blog-technology/TechnicalPostHeader'
import { TechnicalRelatedPosts } from '@/components/blog-technology/TechnicalRelatedPosts'
import { getAllTechnicalPosts, getTechnicalPostBySlug } from '@/lib/blog-technology/posts'

type TechnicalPostPageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getAllTechnicalPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: TechnicalPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getTechnicalPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/technical-blog/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt, type: 'article', publishedTime: post.date, url: `/technical-blog/${post.slug}` },
  }
}

export default async function TechnicalPostPage({ params }: TechnicalPostPageProps) {
  const { slug } = await params
  const post = getTechnicalPostBySlug(slug)
  if (!post) notFound()

  const relatedPosts = getAllTechnicalPosts()
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => ({ post: candidate, score: candidate.tags.filter((tag) => post.tags.includes(tag)).length }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.post.date.localeCompare(a.post.date))
    .slice(0, 3)
    .map(({ post: candidate }) => candidate)

  return (
    <article>
      <TechnicalPostHeader post={post} />
      <MDXContent source={post.content} variant="technical" />
      <footer className="mt-16 border-t border-stroke pt-8 text-sm leading-relaxed text-muted">
        ¿Encontraste un problema o querés conversar sobre esta decisión? <a className="text-amber underline underline-offset-4" href="/portfolio#contacto">Escribime →</a>
      </footer>
      <TechnicalRelatedPosts posts={relatedPosts} />
    </article>
  )
}