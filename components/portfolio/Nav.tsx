export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-16 py-5 bg-bg/85 backdrop-blur-md border-b border-stroke">
      <div className="font-mono text-[0.85rem] text-amber tracking-[0.05em]">
        ELI.DEV_
      </div>
      <ul className="hidden md:flex gap-10 list-none">
        {[
          ['proyectos', '#projects'],
          ['skills', '#skills'],
          ['experiencia', '#experience'],
          ['contacto', '#contacto'],
        ].map(([label, href]) => (
          <li key={href}>
            <a
              href={href}
              className="font-mono text-[0.75rem] text-muted tracking-[0.08em] no-underline transition-colors duration-200 hover:text-amber"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
