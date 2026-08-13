import Link from 'next/link'
import type { TechnicalPost } from '@/lib/blog-technology/types'

const dateFormatter = new Intl.DateTimeFormat('es-AR', { day: '2-digit', month: 'short', year: 'numeric' })

export function TechnicalPostHeader({ post }: { post: TechnicalPost }) {
  return (
    <header className="mb-12 pt-4">
      <div className="mb-6 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
        <Link href={`/technical-blog/tags/${encodeURIComponent(post.tags[0])}`} className="border border-amber/50 px-2.5 py-1 uppercase tracking-[0.1em] text-amber hover:text-amber-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber">{post.tags[0]}</Link>
        <span aria-hidden="true">•</span><time dateTime={post.date}>{dateFormatter.format(new Date(`${post.date}T00:00:00Z`))}</time><span aria-hidden="true">•</span><span>{post.readingTime.label}</span>
      </div>
      <h1 className="font-syne text-[2rem] font-extrabold leading-[1.15] text-snow sm:text-[2.6rem]">{post.title}</h1>
      <p className="mt-6 text-lg font-light leading-relaxed text-muted">{post.excerpt}</p>
    </header>
  )
}