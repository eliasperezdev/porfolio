import type { Metadata } from 'next'
import { Fraunces, Inter, JetBrains_Mono, Syne, Syne_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400'],
  variable: '--font-inter',
})

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '700', '800'],
  variable: '--font-syne',
})

const syneMono = Syne_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-syne-mono',
})

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
})

const BASE_URL = 'https://eliasperez.com.ar'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: 'Elias Daniel Perez — Full-Stack Developer & System Design',
  description:
    'Full-Stack Developer especializado en React, Next.js y arquitectura de sistemas. Construyo aplicaciones web escalables con TypeScript, Node.js y diseño orientado al producto.',
  keywords: [
    'Full-Stack Developer',
    'React',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Fastify',
    'Python',
    'Django',
    'Redis',
    'PostgreSQL',
    'GraphQL',
    'REST API',
    'Tailwind CSS',
    'Vite',
    'System Design',
    'LLM Integration',
    'AI Workflows',
    'Prompt Engineering',
    'DevOps',
    'VPS',
    'Web Developer Argentina',
    'Elias Daniel Perez',
  ],
  authors: [{ name: 'Elias Daniel Perez', url: BASE_URL }],
  creator: 'Elias Daniel Perez',

  alternates: {
    canonical: BASE_URL,
  },

  // ── Verificación de búsqueda ──────────────────────────────────────────────
  // Reemplazá el valor con el código que te da Google Search Console
  verification: {
    google: 'PEGAR_CODIGO_AQUI',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    type: 'website',
    url: BASE_URL,
    title: 'Elias Daniel Perez — Full-Stack Developer & System Design',
    description:
      'Full-Stack Developer especializado en React, Next.js y arquitectura de sistemas. Construyo aplicaciones web escalables con TypeScript, Node.js y diseño orientado al producto.',
    siteName: 'Elias Daniel Perez Portfolio',
    locale: 'es_AR',
    images: [
      {
        url: `${BASE_URL}/api/og`,
        width: 1200,
        height: 630,
        alt: 'Elias Daniel Perez — Full-Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Elias Daniel Perez — Full-Stack Developer & System Design',
    description:
      'Full-Stack Developer especializado en React, Next.js y arquitectura de sistemas.',
    images: [`${BASE_URL}/api/og`],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${BASE_URL}/#person`,
      name: 'Elias Daniel Perez',
      url: BASE_URL,
      jobTitle: 'Full-Stack Developer',
      description:
        'Full-Stack Developer especializado en React, Next.js y arquitectura de sistemas. Construyo aplicaciones web escalables con TypeScript, Node.js y diseño orientado al producto.',
      knowsAbout: [
        'React',
        'Next.js',
        'TypeScript',
        'JavaScript',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'Express',
        'Fastify',
        'Python',
        'Django',
        'Redis',
        'PostgreSQL',
        'MySQL',
        'REST API',
        'GraphQL',
        'System Design',
        'LLM Integration',
        'Prompt Engineering',
        'AI Workflows',
        'DevOps',
        'VPS',
        'Coolify',
        'Git',
      ],
      sameAs: [
        'https://github.com/eliasperezdev',
        'https://www.linkedin.com/in/elias-daniel-perez-8a0756145/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      url: BASE_URL,
      name: 'Elias Daniel Perez — Portfolio',
      description: 'Portfolio de Elias Daniel Perez, Full-Stack Developer.',
      author: { '@id': `${BASE_URL}/#person` },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${inter.variable} ${syne.variable} ${syneMono.variable} ${fraunces.variable} ${jetBrainsMono.variable} bg-bg text-cream font-sans font-light leading-[1.7] overflow-x-hidden`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
