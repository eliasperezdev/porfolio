import Hero from '@/components/brand/Hero'
import ContactCTA from '@/components/brand/ContactCTA'
import LevelBlock from '@/components/brand/LevelBlock'
import SocialLinks from '@/components/shared/SocialLinks'

const levels = [
  {
    title: 'Sistemas',
    description:
      'Diseño APIs, productos e infraestructura para sistemas claros, mantenibles y preparados para crecer.',
    accent: 'tech' as const,
    href: '/portfolio',
  },
  {
    title: 'Blog',
    description:
      'Escribo sobre sistemas, decisiones técnicas y patrones que aparecen también fuera del código.',
    accent: 'ideas' as const,
    href: '/blog',
  },
  {
    title: 'Log técnico',
    description: 'Notas de arquitectura, debugging e infraestructura escritas desde problemas reales.',
    accent: 'tech' as const,
    href: '/technical-blog',
  },
  {
    title: 'Hobbies',
    description: 'Origami y cocina, compartidos directamente desde Instagram.',
    accent: 'creative' as const,
    href: 'https://www.instagram.com/craftman.elias/',
  },
]

export default function Page() {
  return (
    <>
      <nav className="relative z-[1] mx-auto flex max-w-6xl items-center justify-between px-6 py-10 md:px-12">
        <a
          href="/"
          aria-label="Elias Daniel Perez, inicio"
          className="font-syne text-xl font-extrabold tracking-tight text-snow no-underline"
        >
          PEREZ ELIAS DANIEL
        </a>
        <a
          href="/portfolio#contacto"
          className="font-mono text-[0.7rem] tracking-[0.12em] text-muted no-underline transition-colors duration-200 hover:text-cream focus-visible:text-cream"
        >
          Contacto
        </a>
      </nav>

      <main>
        <Hero />

        <section
          aria-labelledby="levels-title"
          className="relative z-[1] mx-auto max-w-6xl px-6 pb-8 md:px-12 md:pb-16"
        >
          <h2 id="levels-title" className="sr-only">
            Explorar el trabajo y los intereses de Elias
          </h2>
          <div className="flex flex-col gap-6">
            {levels.map((level) => (
              <LevelBlock key={level.title} {...level} />
            ))}
          </div>
        </section>
        <ContactCTA />
      </main>

      <footer className="relative z-[1] mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-stroke/50 px-6 py-10 text-sm text-muted md:flex-row md:px-12">
        <p>© {new Date().getFullYear()} Perez Elias Daniel. Todos los derechos reservados.</p>
        <SocialLinks />
      </footer>
    </>
  )
}
