import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Elias Daniel Perez — Links',
  description: 'Enlaces de Elias Daniel Perez.',
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
}

export default function LinksLayout({ children }: { children: React.ReactNode }) {
  return children
}