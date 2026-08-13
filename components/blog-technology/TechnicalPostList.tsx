import Link from 'next/link'
import type { TechnicalPost } from '@/lib/blog-technology/types'

export function TechnicalPostList({ posts }: { posts: TechnicalPost[] }) {
  return <div className="flex flex-col">{posts.map((post) => <article key={post.slug} className="group border-b border-stroke/60 py-6"><Link href={`/technical-blog/${post.slug}`} className="flex flex-col gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber sm:flex-row sm:items-baseline sm:justify-between"><div className="flex-1"><span className="mr-3 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-amber">{post.tags[0]}</span><span className="font-syne text-lg text-snow transition-colors group-hover:text-amber">{post.title}</span></div><time dateTime={post.date} className="whitespace-nowrap font-mono text-xs text-muted">{post.date}</time></Link></article>)}</div>
}