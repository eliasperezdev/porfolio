const techLinks = [
  { label: 'Marca personal', href: '/', icon: '→' },
  { label: 'Portfolio / Proyectos', href: '/portfolio', icon: '→' },
  { label: 'GitHub', href: 'https://github.com/eliasperezdev', icon: '→' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/eliasdaniperez/', icon: '→' },
]

const ideasLinks = [{ label: 'Emergent (Blog)', href: '/blog', icon: '→' }]

const creativeLinks = [
  {
    label: 'Origami Archive (Instagram)',
    href: 'https://www.instagram.com/craftman.elias/',
    icon: '✦',
  },
]

function LinkButton({
  label,
  href,
  icon,
  variant,
}: {
  label: string
  href: string
  icon: string
  variant: 'tech' | 'ideas' | 'creative'
}) {
  const isExternal = href.startsWith('http')

  return (
    <a
      className={`links-link flex items-center justify-between px-5 py-4 text-[0.95rem] font-normal transition duration-200 ease-out hover:-translate-y-0.5 ${
        variant === 'tech'
          ? 'border border-stroke bg-surface hover:border-amber hover:text-amber hover:shadow-[0_4px_12px_rgba(232,160,48,0.05)]'
          : variant === 'ideas'
            ? 'rounded-[2px] border border-ideas-border bg-ideas-surface hover:border-ideas-accent hover:text-ideas-accent hover:shadow-[0_4px_12px_rgba(126,184,122,0.05)]'
            : 'rounded-xl border border-creative-border bg-creative-surface hover:border-creative-accent hover:text-creative-accent hover:shadow-[0_4px_12px_rgba(167,142,221,0.08)]'
      }`}
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
    >
      <span>{label}</span>
      <span aria-hidden="true" className="links-link-icon">
        {icon}
      </span>
    </a>
  )
}

export default function LinksPage() {
  return (
    <main className="links-page min-h-screen bg-bg px-6 py-12 text-cream sm:py-16">
      <div className="mx-auto flex w-full max-w-[420px] flex-col gap-12">
        <header className="flex flex-col items-center gap-2 text-center">
          <div className="mb-2 flex h-20 w-20 items-center justify-center rounded-full border border-stroke bg-surface font-mono text-xl text-amber">
            ELI_
          </div>
          <h1 className="font-syne text-[1.75rem] font-extrabold tracking-[-0.02em]">
            Elias Daniel Perez
          </h1>
          <p className="text-[0.85rem] font-light text-muted">Software Engineer &amp; System Thinker</p>
        </header>

        <section aria-labelledby="tech-title">
          <h2 id="tech-title" className="mb-4 border-b border-dashed border-stroke pb-2 font-mono text-[0.7rem] tracking-[0.15em] text-muted">
            // TECH &amp; WORK
          </h2>
          <div className="flex flex-col gap-3">
            {techLinks.map((link) => <LinkButton key={link.label} {...link} variant="tech" />)}
          </div>
        </section>

        <section aria-labelledby="ideas-title">
          <h2 id="ideas-title" className="mb-4 border-b border-ideas-border pb-2 font-fraunces text-[1.1rem] italic text-muted">
            Ideas &amp; Sistemas
          </h2>
          <div className="flex flex-col gap-3">
            {ideasLinks.map((link) => <LinkButton key={link.label} {...link} variant="ideas" />)}
          </div>
        </section>

        <div className="mx-auto h-px w-1/2 bg-gradient-to-r from-transparent via-muted to-transparent opacity-20" />

        <section aria-labelledby="creative-title">
          <h2 id="creative-title" className="mb-4 text-center font-syne text-[0.8rem] tracking-[0.05em] text-muted">
            CREATIVIDAD &amp; VIDA
          </h2>
          <div className="flex flex-col gap-3">
            {creativeLinks.map((link) => <LinkButton key={link.label} {...link} variant="creative" />)}
          </div>
        </section>
      </div>
    </main>
  )
}