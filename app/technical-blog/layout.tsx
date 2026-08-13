import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { TechnicalBlogShell } from '@/components/blog-technology/TechnicalBlogShell'

export const metadata: Metadata = {
  title: {
    default: 'Log técnico — Elias Perez',
    template: '%s — Log técnico',
  },
  description: 'Notas de arquitectura, debugging y decisiones técnicas de Elias Perez.',
  alternates: { canonical: '/technical-blog' },
  openGraph: {
    title: 'Log técnico — Elias Perez',
    description: 'Notas de arquitectura, debugging y decisiones técnicas.',
    type: 'website',
    url: '/technical-blog',
  },
}

export default function TechnicalBlogLayout({ children }: { children: ReactNode }) {
  return <TechnicalBlogShell>{children}</TechnicalBlogShell>
}