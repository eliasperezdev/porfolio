import Link from 'next/link'

export default function ProjectNotFound() {
  return <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center"><p className="mb-4 font-mono text-sm text-amber">404 / PROYECTO NO ENCONTRADO</p><h1 className="font-syne text-4xl font-extrabold text-snow">Esta publicación no existe.</h1><Link href="/portfolio#projects" className="mt-8 border border-amber px-5 py-3 font-mono text-sm text-amber transition-colors hover:bg-amber hover:text-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber">Volver al portfolio</Link></main>
}