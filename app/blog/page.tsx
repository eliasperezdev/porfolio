import Link from 'next/link'
import { FeaturedPost } from '@/components/blog/FeaturedPost'
import { PostList } from '@/components/blog/PostList'
import { TagList } from '@/components/blog/TagList'
import { getAllPosts, getAvailableTags } from '@/lib/blog/posts'

export default function BlogIndexPage() {
  const posts = getAllPosts()
  const featuredPost = posts[0]
  const tags = getAvailableTags()

  return (
    <>
      <section className="mb-14">
        <p className="mb-12 text-lg font-light leading-relaxed text-cream/80">
          Sistemas en todo. La lógica de los sistemas tal como aparece en lo cotidiano: en el jardín, en las manualidades, en los libros, en el código.
        </p>

        {featuredPost ? (
          <FeaturedPost post={featuredPost} />
        ) : (
          <p className="border-l-4 border-ideas-accent py-2 pl-5 text-cream/70">
            Todavía no hay publicaciones para mostrar.
          </p>
        )}
      </section>

      <div className="mb-14 text-center text-lg tracking-[0.5em] text-ideas-accent/40" aria-hidden="true">
        * * *
      </div>

      <section className="mb-12">
        <h2 className="mb-8 border-b border-ideas-border pb-3 font-fraunces text-2xl">
          Publicaciones recientes
        </h2>
        <PostList posts={posts} />
      </section>

      <TagList tags={tags} />

      <div className="mt-10">
        <Link
          href="/"
          className="text-sm font-medium text-ideas-accent underline decoration-ideas-accent/30 underline-offset-4 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent"
        >
          Volver a la marca →
        </Link>
      </div>
    </>
  )
}