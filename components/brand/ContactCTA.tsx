export default function ContactCTA() {
  return (
    <section
      aria-labelledby="contact-cta-title"
      className="relative z-[1] mx-auto max-w-6xl border-t border-stroke px-6 py-24 text-center md:px-12"
    >
      <h2 id="contact-cta-title" className="mb-8 font-syne text-3xl font-extrabold text-cream md:text-4xl">
        ¿Listo para el próximo proyecto?
      </h2>
      <a
        href="/portfolio#contacto"
        className="inline-block bg-cream px-10 py-5 font-syne text-lg font-extrabold text-bg no-underline transition-colors duration-300 hover:bg-snow"
      >
        ¿Trabajamos juntos? <span aria-hidden="true">→</span>
      </a>
    </section>
  )
}