import type { Metadata } from 'next'

const PORTFOLIO_URL = 'https://eliasperez.com.ar/portfolio'
const PORTFOLIO_TITLE = 'Portfolio técnico — Elias Daniel Perez'
const PORTFOLIO_DESCRIPTION =
  'Portfolio técnico de Elias Daniel Perez: arquitectura de sistemas, desarrollo full-stack y productos web con React, Next.js, TypeScript y Node.js.'

export const metadata: Metadata = {
  title: PORTFOLIO_TITLE,
  description: PORTFOLIO_DESCRIPTION,
  alternates: {
    canonical: '/portfolio',
  },
  openGraph: {
    type: 'website',
    url: PORTFOLIO_URL,
    title: PORTFOLIO_TITLE,
    description: PORTFOLIO_DESCRIPTION,
    siteName: 'Elias Daniel Perez',
    locale: 'es_AR',
    images: [
      {
        url: '/api/og',
        width: 1200,
        height: 630,
        alt: 'Portfolio técnico de Elias Daniel Perez',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PORTFOLIO_TITLE,
    description: PORTFOLIO_DESCRIPTION,
    images: ['/api/og'],
  },
}

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children
}