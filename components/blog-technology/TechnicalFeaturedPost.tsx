import Link from 'next/link'
import type { TechnicalPost } from '@/lib/blog-technology/types'

export function TechnicalFeaturedPost({ post }: { post: TechnicalPost }) {
  return (
    <Link href={`/technical-blog/${post.slug}`} className="group block border border-stroke bg-surface transition-colors hover:border-amber/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber">
      <div className="p-8 sm:p-10">
        <div className="mb-5 flex flex-wrap items-center gap-3 font-mono text-xs text-muted"><span className="border border-amber/50 px-2.5 py-1 uppercase tracking-[0.1em] text-amber">{post.tags[0]}</span><span aria-hidden="true">•</span><time dateTime={post.date}>{post.date}</time><span aria-hidden="true">•</span><span>{post.readingTime.label}</span></div>
        <h2 className="font-syne text-2xl font-bold leading-tight text-snow transition-colors group-hover:text-amber sm:text-3xl">{post.title}</h2>
        <p className="mt-4 max-w-[600px] leading-[1.75] text-cream/80">{post.excerpt}</p>
      </div>
    </Link>
  )
}