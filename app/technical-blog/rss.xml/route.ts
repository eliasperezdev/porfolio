import { getAllTechnicalPosts } from '@/lib/blog-technology/posts'

const SITE_URL = 'https://eliasperez.com.ar'
const escapeXml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

export function GET() {
  const items = getAllTechnicalPosts().map((post) => {
    const url = `${SITE_URL}/technical-blog/${post.slug}`
    return `<item><title>${escapeXml(post.title)}</title><description>${escapeXml(post.excerpt)}</description><pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate><link>${url}</link><guid isPermaLink="true">${url}</guid></item>`
  }).join('')
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>ELIAS_ — Log técnico</title><description>Notas de arquitectura, debugging y decisiones técnicas.</description><link>${SITE_URL}/technical-blog</link><language>es-AR</language>${items}</channel></rss>`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } })
}