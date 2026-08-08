import Link from 'next/link'
import type { BlogPost } from '@/lib/blog/types'

type RelatedPostsProps = { posts: BlogPost[] }

export function RelatedPosts({ posts }: RelatedPostsProps) {
  return (
    <aside className="mt-16 border-t border-ideas-border pt-8" aria-labelledby="related-posts-title">
      <h2 id="related-posts-title" className="mb-5 font-fraunces text-2xl text-cream">
        Seguir leyendo
      </h2>
      {posts.length > 0 ? (
        <ul className="space-y-4">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="font-fraunces text-lg text-ideas-accent underline decoration-ideas-accent/30 underline-offset-4 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent"
              >
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-cream/70">Podés continuar explorando las publicaciones del blog.</p>
      )}
      <Link
        href="/blog"
        className="mt-8 inline-block text-sm text-ideas-accent underline decoration-ideas-accent/30 underline-offset-4 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent"
      >
        ← Todas las publicaciones
      </Link>
    </aside>
  )
}