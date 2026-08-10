import Link from 'next/link'
import type { BlogPost } from '@/lib/blog/types'

type PostListProps = {
  posts: BlogPost[]
  limit?: number
}

const dateFormatter = new Intl.DateTimeFormat('es-AR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
})

export function PostList({ posts, limit = 5 }: PostListProps) {
  if (posts.length === 0) {
    return <p className="text-sm text-cream/60">Todavía no hay publicaciones disponibles.</p>
  }

  return (
    <div className="flex flex-col gap-8">
      {posts.slice(0, limit).map((post) => (
        <article key={post.slug} className="group relative flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3 text-sm text-cream/50">
            <time dateTime={post.date}>{dateFormatter.format(new Date(`${post.date}T00:00:00`))}</time>
            <span aria-hidden="true">•</span>
            <span>{post.readingTime.label}</span>
          </div>

          <h3 className="font-fraunces text-lg leading-snug text-cream transition-colors duration-150 group-hover:text-ideas-accent">
            <Link
              href={`/blog/${post.slug}`}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
            >
              <span aria-hidden="true" className="mr-2 text-sm text-ideas-accent opacity-0 transition-opacity group-hover:opacity-100">
                →
              </span>
              {post.title}
            </Link>
          </h3>

          <div className="flex flex-wrap gap-2" aria-label={`Etiquetas de ${post.title}`}>
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog/tags/${encodeURIComponent(tag)}`}
                className="rounded-full border border-ideas-accent/20 bg-ideas-surface px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-ideas-accent transition-colors hover:border-ideas-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent"
              >
                {tag}
              </Link>
            ))}
          </div>
        </article>
      ))}
    </div>
  )
}