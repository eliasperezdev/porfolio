import Link from 'next/link'

export function BlogHeader() {
  return (
    <header className="flex items-center justify-between border-b border-ideas-border/70 py-8 sm:py-10">
      <Link
        href="/"
        className="font-fraunces text-2xl font-semibold tracking-wide text-cream transition-colors duration-150 hover:text-ideas-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
      >
        Emergent.
      </Link>

      <nav aria-label="Navegación del blog" className="flex items-center gap-4 text-sm sm:gap-6">
        <Link
          href="/blog"
          className="font-medium text-ideas-accent transition-colors duration-150 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
        >
          Posts
        </Link>
        <Link
          href="/"
          className="text-cream/70 transition-colors duration-150 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
        >
          Sobre mí
        </Link>
      </nav>
    </header>
  )
}