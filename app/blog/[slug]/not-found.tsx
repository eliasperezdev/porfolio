import Link from 'next/link'

export default function BlogPostNotFound() {
  return (
    <section className="py-12" aria-labelledby="blog-post-not-found-title">
      <p className="mb-4 font-mono text-sm tracking-[0.2em] text-ideas-accent uppercase">Error 404</p>
      <h1
        id="blog-post-not-found-title"
        className="mb-5 font-fraunces text-4xl leading-tight text-cream sm:text-5xl"
      >
        Esta publicación no existe
      </h1>
      <p className="mb-8 max-w-xl text-lg leading-relaxed text-cream/70">
        El artículo que estás buscando no está disponible o puede haber cambiado de dirección.
      </p>
      <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
        <Link
          href="/blog"
          className="text-ideas-accent underline decoration-ideas-accent/30 underline-offset-4 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent"
        >
          Volver al índice del blog →
        </Link>
        <Link
          href="/"
          className="text-ideas-accent underline decoration-ideas-accent/30 underline-offset-4 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent"
        >
          Ir a la página principal →
        </Link>
      </div>
    </section>
  )
}