import Link from 'next/link'
import { TechnicalFeaturedPost } from '@/components/blog-technology/TechnicalFeaturedPost'
import { TechnicalPostList } from '@/components/blog-technology/TechnicalPostList'
import { getAllTechnicalPosts, getAvailableTechnicalTags } from '@/lib/blog-technology/posts'

export default function TechnicalBlogIndexPage() {
  const posts = getAllTechnicalPosts()
  const featuredPost = posts[0]
  const recentPosts = posts.slice(1)
  const tags = getAvailableTechnicalTags()

  return (
    <>
      <section className="pb-14 pt-12 sm:pt-16">
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-amber">// LOG TÉCNICO</p>
        <h1 className="max-w-[680px] font-syne text-3xl font-extrabold leading-tight text-snow sm:text-5xl">
          Notas de arquitectura, debugging y decisiones<span className="text-amber">.</span>
        </h1>
        <p className="mt-6 max-w-[580px] text-lg leading-relaxed text-muted">
          Problemas reales, sistemas en producción y las decisiones que explican cómo se llegó a una solución.
        </p>
      </section>

      {featuredPost ? (
        <section aria-labelledby="featured-title" className="mb-14">
          <div className="mb-5 flex items-center gap-4">
            <h2 id="featured-title" className="font-mono text-xs tracking-[0.15em] text-amber">// DESTACADO</h2>
            <div className="h-px flex-1 bg-stroke" />
          </div>
          <TechnicalFeaturedPost post={featuredPost} />
        </section>
      ) : (
        <p className="border-l-[3px] border-amber py-2 pl-5 text-muted">Todavía no hay entradas técnicas publicadas.</p>
      )}

      {recentPosts.length > 0 && (
        <section aria-labelledby="recent-title" className="mb-14">
          <div className="mb-2 flex items-center gap-4">
            <h2 id="recent-title" className="font-mono text-xs tracking-[0.15em] text-amber">// RECIENTES</h2>
            <div className="h-px flex-1 bg-stroke" />
          </div>
          <TechnicalPostList posts={recentPosts} />
        </section>
      )}

      <section className="mb-14 border border-stroke bg-surface/60 p-7 sm:p-8" aria-labelledby="about-log">
        <h2 id="about-log" className="mb-3 font-syne text-xl font-bold text-snow">Sobre este log</h2>
        <p className="text-sm leading-relaxed text-muted">
          Un registro independiente del blog editorial. Acá documento infraestructura, APIs, networking,
          seguridad y herramientas de IA desde la práctica cotidiana.
        </p>
        {tags.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2" aria-label="Filtrar por etiqueta">
            {tags.map((tag) => <Link key={tag} href={`/technical-blog/tags/${encodeURIComponent(tag)}`} className="border border-stroke px-3 py-1.5 font-mono text-xs text-amber transition-colors hover:border-amber hover:bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber">{tag}</Link>)}
          </div>
        )}
      </section>
    </>
  )
}