import Link from 'next/link'

export default function TechnicalPostNotFound() {
  return (
    <section className="py-20">
      <p className="mb-4 font-mono text-xs tracking-[0.15em] text-amber">404 // NO ENCONTRADO</p>
      <h1 className="font-syne text-3xl font-bold text-snow">Este registro no existe.</h1>
      <p className="mt-4 text-muted">El slug técnico que buscás no está publicado.</p>
      <Link href="/technical-blog" className="mt-8 inline-block text-amber underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber">Volver al log →</Link>
    </section>
  )
}