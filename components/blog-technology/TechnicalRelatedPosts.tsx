import Link from 'next/link'
import type { TechnicalPost } from '@/lib/blog-technology/types'

export function TechnicalRelatedPosts({ posts }: { posts: TechnicalPost[] }) {
  if (posts.length === 0) return null
  return <section className="mt-20"><div className="mb-8 flex items-center gap-4"><span className="whitespace-nowrap font-mono text-xs tracking-[0.15em] text-amber">// RELACIONADOS</span><div className="h-px flex-1 bg-stroke" /></div><div className="grid grid-cols-1 gap-5 sm:grid-cols-2">{posts.map((post) => <Link key={post.slug} href={`/technical-blog/${post.slug}`} className="group block border border-stroke bg-bg/70 p-5 transition-colors hover:border-amber/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"><div className="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-amber">{post.tags[0]}</div><h3 className="font-syne text-lg text-snow transition-colors group-hover:text-amber">{post.title}</h3><time dateTime={post.date} className="mt-2 block font-mono text-xs text-muted">{post.date}</time></Link>)}</div></section>
}