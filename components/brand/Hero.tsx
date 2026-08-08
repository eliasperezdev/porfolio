import Image from 'next/image'

export default function Hero() {
  return (
    <section
      aria-labelledby="brand-hero-title"
      className="relative z-[1] mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 pb-28 pt-16 md:flex-row md:gap-12 md:pt-20 lg:gap-20 lg:pb-32"
    >
      <div className="w-full md:w-2/5">
        <div className="relative aspect-[4/5] overflow-hidden border border-stroke bg-surface">
          <Image
            src="/photo.png"
            alt="Elias Daniel Perez junto a la coautora del paper presentado en CONAIISI"
            fill
            priority
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover grayscale-[0.2] sepia-[0.12] contrast-110"
          />
        </div>
      </div>

      <div className="w-full md:w-3/5">
        <h1
          id="brand-hero-title"
          className="mb-8 max-w-3xl font-syne text-[clamp(3rem,7vw,5.5rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-cream"
        >
          Elias Daniel Perez
        </h1>

        <p className="mb-10 max-w-lg text-lg font-light leading-relaxed text-muted">
          Arquitecto de sistemas y desarrollador backend/full-stack. Diseño APIs, productos web e
          infraestructura con foco en que cada pieza tenga un lugar claro y pueda crecer sin
          perder legibilidad.
        </p>

        <div className="border-l-[3px] border-muted pl-6 py-1">
          <p className="max-w-xl font-sans text-xl font-light leading-snug text-cream md:text-2xl">
            “Adaptación Nutricional Asistida por IA: Un Enfoque Práctico para la Adherencia
            Alimentaria - 2025”
          </p>
          <span className="mt-3 block font-mono text-xs uppercase tracking-[0.2em] text-muted">
            — CONAIISI
          </span>
        </div>
      </div>
    </section>
  )
}