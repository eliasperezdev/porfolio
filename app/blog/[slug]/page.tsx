import { notFound } from 'next/navigation'
import { MDXContent } from '@/components/blog/MDXContent'
import { PostHeader } from '@/components/blog/PostHeader'
import { RelatedPosts } from '@/components/blog/RelatedPosts'
import { getAllPosts, getPostBySlug } from '@/lib/blog/posts'

type BlogPostPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) notFound()

  const relatedPosts = getAllPosts()
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => ({
      post: candidate,
      score: candidate.tags.filter((tag) => post.tags.includes(tag)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.post.date.localeCompare(a.post.date))
    .slice(0, 3)
    .map(({ post: candidate }) => candidate)

  return (
    <article>
      <PostHeader post={post} />
      <MDXContent source={post.content} />
      <RelatedPosts posts={relatedPosts} />
    </article>
  )
}