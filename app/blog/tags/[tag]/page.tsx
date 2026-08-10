import Link from 'next/link'
import { PostList } from '@/components/blog/PostList'
import { getAvailableTags, getPostsByTag } from '@/lib/blog/posts'

type BlogTagPageProps = {
  params: Promise<{ tag: string }>
}

function decodeTag(value: string): string {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export function generateStaticParams() {
  return getAvailableTags().map((tag) => ({ tag }))
}

export default async function BlogTagPage({ params }: BlogTagPageProps) {
  const { tag: encodedTag } = await params
  const tag = decodeTag(encodedTag)
  const posts = getPostsByTag(tag)
  const tagExists = getAvailableTags().includes(tag)

  return (
    <section>
      <Link
        href="/blog"
        className="mb-10 inline-block text-sm font-medium text-ideas-accent underline decoration-ideas-accent/30 underline-offset-4 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent"
      >
        ← Todas las publicaciones
      </Link>

      <header className="mb-10 border-b border-ideas-border pb-8">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-ideas-accent">
          Etiqueta
        </p>
        <h1 className="font-fraunces text-3xl leading-tight text-cream sm:text-4xl">{tag}</h1>
        <p className="mt-4 text-sm leading-relaxed text-cream/60">
          {tagExists
            ? `Publicaciones sobre ${tag}.`
            : 'No encontramos publicaciones con esta etiqueta.'}
        </p>
      </header>

      {posts.length > 0 ? (
        <PostList posts={posts} limit={posts.length} />
      ) : (
        <div className="border-l-4 border-ideas-accent py-2 pl-5 text-cream/70">
          <p>
            {tagExists
              ? 'Esta etiqueta todavía no tiene publicaciones disponibles.'
              : `La etiqueta “${tag}” no existe en el blog.`}
          </p>
          <Link
            href="/blog"
            className="mt-3 inline-block text-sm text-ideas-accent underline decoration-ideas-accent/30 underline-offset-4 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent"
          >
            Volver al índice del blog →
          </Link>
        </div>
      )}
    </section>
  )
}