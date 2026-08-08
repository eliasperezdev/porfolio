import Link from 'next/link'

export function BlogFooter() {
  return (
    <footer className="border-t border-ideas-border/70 py-8 text-sm text-cream/60">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>Emergent. — Ver sistemas en todo.</p>
        <Link
          href="/"
          className="text-ideas-accent transition-colors duration-150 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
        >
          Volver a la marca →
        </Link>
      </div>
    </footer>
  )
}