import Link from 'next/link'

type TagListProps = {
  tags: string[]
}

export function TagList({ tags }: TagListProps) {
  if (tags.length === 0) return null

  return (
    <section className="border-b border-ideas-border pb-6" aria-label="Filtrar por etiquetas">
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Link
            key={tag}
            href={`/blog/tags/${encodeURIComponent(tag)}`}
            className="rounded-md border border-ideas-border bg-ideas-surface px-3 py-1.5 text-xs font-medium text-cream/75 transition-colors hover:border-ideas-accent/50 hover:text-ideas-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent"
          >
            {tag}
          </Link>
        ))}
      </div>
    </section>
  )
}