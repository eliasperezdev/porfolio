import Link from 'next/link'
import { TechnicalPostList } from '@/components/blog-technology/TechnicalPostList'
import { getAvailableTechnicalTags, getTechnicalPostsByTag } from '@/lib/blog-technology/posts'

type TechnicalTagPageProps = { params: Promise<{ tag: string }> }

function decodeTag(value: string) {
  try { return decodeURIComponent(value) } catch { return value }
}

export function generateStaticParams() {
  return getAvailableTechnicalTags().map((tag) => ({ tag }))
}

export default async function TechnicalTagPage({ params }: TechnicalTagPageProps) {
  const tag = decodeTag((await params).tag)
  const posts = getTechnicalPostsByTag(tag)
  const exists = getAvailableTechnicalTags().includes(tag)
  return (
    <section className="py-12 sm:py-16">
      <Link href="/technical-blog" className="font-mono text-xs text-amber underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber">← Todas las entradas</Link>
      <header className="mb-10 mt-10 border-b border-stroke pb-8">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-amber">// ETIQUETA</p>
        <h1 className="font-syne text-3xl font-bold text-snow sm:text-4xl">{tag}</h1>
        <p className="mt-4 text-sm text-muted">{exists ? `Entradas técnicas sobre ${tag}.` : 'No encontramos entradas con esta etiqueta.'}</p>
      </header>
      {posts.length > 0 ? <TechnicalPostList posts={posts} /> : <p className="text-muted">No hay publicaciones para mostrar.</p>}
    </section>
  )
}