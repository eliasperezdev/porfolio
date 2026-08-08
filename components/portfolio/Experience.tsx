import RevealSection from './RevealSection'
import SectionHeader from './SectionHeader'

const experiences = [
  {
    period: '2024 — presente',
    company: 'Freelance',
    role: 'Desarrollador Backend / Full-Stack',
    desc: 'Desarrollo de APIs y aplicaciones web enfocadas en arquitectura backend, integración de servicios externos y despliegue de aplicaciones.',
    techs: 'Node.js, TypeScript, Fastify, Next.js, PostgreSQL, MySQL, Redis, GraphQL',
    bullets: [
      'Desarrollo de APIs REST y GraphQL',
      'Diseño de modelos de datos y bases de datos relacionales',
      'Integración de servicios externos (pagos, APIs de IA)',
      'Implementación de autenticación y control de acceso',
      'Despliegue y configuración de servicios en servidores (Linux, Docker, Coolify)',
      'Gestión de dominios, variables de entorno y configuración de infraestructura básica',
      'Uso de Redis para cache y optimización de rendimiento',
    ],
  },
  {
    period: '2022 — 2 meses',
    company: 'Programa Alkemy',
    role: 'Desarrollador Full-Stack',
    desc: 'Participación en un equipo de desarrollo trabajando bajo metodología ágil para construir una aplicación web completa.',
    techs: '',
    bullets: [
      'Trabajo colaborativo con Git y GitHub',
      'Desarrollo de funcionalidades backend con TypeScript',
      'Integración de APIs y manejo de estado',
      'Participación en planificación y revisión de código',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="relative z-[1] max-w-[1100px] mx-auto px-4 sm:px-12 min-w-0">
      <RevealSection>
        <SectionHeader tag="// 03" title="Experiencia" />
      </RevealSection>

      <div className="mb-24">
        {experiences.map((exp, i) => (
          <RevealSection key={exp.company} delay={i * 80}>
            <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-12 py-10 border-b border-stroke">
              <div className="pt-1">
                <div className="font-mono text-[0.7rem] text-muted tracking-[0.08em] mb-2">
                  {exp.period}
                </div>
                <div className="font-syne font-bold text-[0.9rem] text-amber">
                  {exp.company}
                </div>
              </div>
              <div>
                <div className="font-syne font-bold text-[1.1rem] text-snow leading-tight mb-3">
                  {exp.role}
                </div>
                <p className="text-[0.9rem] text-muted leading-[1.7] mb-3">{exp.desc}</p>
                {exp.techs && (
                  <p className="font-mono text-[0.75rem] text-amber mb-3">{exp.techs}</p>
                )}
                {exp.bullets.length > 0 && (
                  <ul className="space-y-1">
                    {exp.bullets.map((b) => (
                      <li key={b} className="text-[0.85rem] text-muted leading-[1.6] flex gap-2">
                        <span className="text-amber mt-[0.35em] shrink-0">›</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </RevealSection>
        ))}
      </div>
    </section>
  )
}
