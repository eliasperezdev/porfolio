import Link from 'next/link'
import type { BlogPost } from '@/lib/blog/types'

type FeaturedPostProps = {
  post: BlogPost
}

const dateFormatter = new Intl.DateTimeFormat('es-AR', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export function FeaturedPost({ post }: FeaturedPostProps) {
  return (
    <article className="group border-l-4 border-ideas-accent py-2 pl-5 sm:-ml-6">
      <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-cream/60">
        <span className="rounded-full border border-ideas-accent/30 bg-ideas-surface px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ideas-accent">
          {post.tags[0]}
        </span>
        <time dateTime={post.date}>{dateFormatter.format(new Date(`${post.date}T00:00:00`))}</time>
        <span aria-hidden="true">•</span>
        <span>{post.readingTime.label}</span>
      </div>

      <h1 className="font-fraunces text-3xl leading-tight text-cream transition-colors duration-150 group-hover:text-ideas-accent sm:text-4xl">
        <Link href={`/blog/${post.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg">
          {post.title}
        </Link>
      </h1>
      <p className="mt-4 text-base leading-[1.75] text-cream/80">{post.excerpt}</p>

      <div className="mt-4 flex flex-wrap gap-2" aria-label="Etiquetas del post destacado">
        {post.tags.map((tag) => (
          <Link
            key={tag}
            href={`/blog/tags/${encodeURIComponent(tag)}`}
            className="text-xs text-ideas-accent underline decoration-ideas-accent/30 underline-offset-4 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent"
          >
            #{tag}
          </Link>
        ))}
      </div>
    </article>
  )
}