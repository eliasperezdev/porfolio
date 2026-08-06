const links = [
  { label: 'GitHub', href: 'https://github.com/eliasperezdev' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/elias-daniel-perez-8a0756145/' },
]

export default function SocialLinks() {
  return (
    <nav aria-label="Redes profesionales" className="flex gap-6">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-muted no-underline transition-colors hover:text-cream focus-visible:text-cream"
        >
          {link.label}
        </a>
      ))}
    </nav>
  )
}