import Link from 'next/link'

export function TechnicalBlogHeader() {
  return (
    <header className="flex items-center justify-between border-b border-stroke/60 py-8 sm:py-10">
      <Link href="/" className="font-mono text-xs tracking-[0.15em] text-amber transition-colors hover:text-amber-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-4 focus-visible:ring-offset-bg">
        ELIAS_
      </Link>
      <nav aria-label="Navegación del log técnico" className="flex items-center gap-4 font-mono text-xs tracking-[0.08em] sm:gap-8">
        <Link href="/portfolio" className="text-muted transition-colors hover:text-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber">PORTFOLIO</Link>
        <Link href="/technical-blog" className="text-amber transition-colors hover:text-amber-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber">LOG</Link>
        <Link href="/portfolio#contacto" className="hidden text-muted transition-colors hover:text-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber sm:inline">CONTACTO</Link>
      </nav>
    </header>
  )
}