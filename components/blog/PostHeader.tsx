import Link from 'next/link'
import type { BlogPost } from '@/lib/blog/types'

type PostHeaderProps = { post: BlogPost }

const dateFormatter = new Intl.DateTimeFormat('es-AR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export function PostHeader({ post }: PostHeaderProps) {
  return (
    <header className="mb-12">
      <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-cream/60">
        <Link
          href={`/blog/tags/${encodeURIComponent(post.tags[0])}`}
          className="rounded-full border border-ideas-accent/30 bg-ideas-surface px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ideas-accent transition-colors hover:border-ideas-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent"
        >
          {post.tags[0]}
        </Link>
        <time dateTime={post.date}>{dateFormatter.format(new Date(`${post.date}T00:00:00`))}</time>
        <span aria-hidden="true">•</span>
        <span>{post.readingTime.label}</span>
      </div>
      <h1 className="font-fraunces text-4xl leading-tight text-cream sm:text-[42px]">{post.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-cream/70">{post.excerpt}</p>
    </header>
  )
}