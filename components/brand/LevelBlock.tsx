type LevelAccent = 'tech' | 'ideas' | 'creative'

type LevelBlockProps = {
  title: string
  description: string
  accent: LevelAccent
  href: string
}

const accentStyles: Record<
  LevelAccent,
  { surface: string; border: string; text: string; arrow: string; mockup: string }
> = {
  tech: {
    surface: 'bg-surface',
    border: 'border-stroke hover:border-amber',
    text: 'text-amber',
    arrow: 'text-amber',
    mockup: 'border-amber/40',
  },
  ideas: {
    surface: 'bg-ideas-surface',
    border: 'border-ideas-border hover:border-ideas-accent',
    text: 'text-ideas-accent',
    arrow: 'text-ideas-accent',
    mockup: 'bg-ideas-accent/40',
  },
  creative: {
    surface: 'bg-creative-surface',
    border: 'border-creative-border hover:border-creative-accent',
    text: 'text-creative-accent',
    arrow: 'text-creative-accent',
    mockup: 'bg-creative-accent/60',
  },
}

export default function LevelBlock({
  title,
  description,
  accent,
  href,
}: LevelBlockProps) {
  const styles = accentStyles[accent]

  return (
    <a
      href={href}
      className={`group flex flex-col gap-8 rounded-none border p-6 no-underline transition-colors duration-300 md:flex-row md:items-start md:p-8 ${styles.surface} ${styles.border}`}
    >
      <div className="w-full flex-shrink-0 md:w-64">
        <div className="flex items-center gap-1.5 rounded-t-md border border-stroke bg-bg px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-stroke" />
          <span className="h-2.5 w-2.5 rounded-full bg-stroke" />
          <span className="h-2.5 w-2.5 rounded-full bg-stroke" />
        </div>
        <div className="aspect-video rounded-b-md border-x border-b border-stroke bg-bg p-3">
          {accent === 'tech' && (
            <div className="grid h-full grid-cols-2 grid-rows-2 gap-2">
              {[1, 2, 3, 4].map((item) => (
                <span key={item} className={`rounded-sm border-[1.5px] ${styles.mockup}`} />
              ))}
            </div>
          )}
          {accent === 'ideas' && (
            <div className="flex h-full flex-col justify-center gap-2">
              <span className="h-1.5 w-3/4 rounded-sm bg-ideas-accent" />
              {[1, 2, 3, 4].map((item) => (
                <span key={item} className="h-[3px] rounded-sm bg-ideas-accent/40" />
              ))}
            </div>
          )}
          {accent === 'creative' && (
            <div className="grid h-full grid-cols-3 grid-rows-2 gap-1.5">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <span key={item} className={`rounded-sm ${styles.mockup}`} />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center md:mt-2">
        <div className="flex items-start justify-between gap-4">
          <h2 className={`mb-3 font-syne text-2xl tracking-wide ${styles.text}`}>{title}</h2>
          <span
            className={`text-xl transition-transform duration-200 group-hover:translate-x-1 ${styles.arrow}`}
            aria-hidden="true"
          >
            →
          </span>
        </div>
        <p className="max-w-3xl text-base font-light leading-relaxed text-muted">{description}</p>
      </div>
    </a>
  )
}