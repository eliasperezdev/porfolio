import RevealSection from './RevealSection'
import SectionHeader from './SectionHeader'

const experiences = [
  {
    period: '2022 — presente',
    company: 'Empresa XYZ',
    role: 'Senior Full-Stack Engineer',
    desc: 'Lideré el rediseño arquitectónico del backend principal, migrando de un monolito a una arquitectura en capas con DDD. Implementé sistemas de caché con Redis que redujeron la latencia en un 60%.',
  },
  {
    period: '2020 — 2022',
    company: 'Startup ABC',
    role: 'Frontend Developer',
    desc: 'Desarrollé la interfaz principal del producto en React con animaciones complejas y un sistema de design tokens. Colaboré en la definición de contratos de API compartidos con el equipo de backend.',
  },
  {
    period: '2019 — 2020',
    company: 'Freelance',
    role: 'Desarrollador independiente',
    desc: 'Proyectos de producto web para clientes en Argentina y España. Entrega de MVPs completos en ciclos cortos, con foco en código mantenible y documentación viva.',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="relative z-[1] max-w-[1100px] mx-auto px-12">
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
                <p className="text-[0.9rem] text-muted leading-[1.7]">{exp.desc}</p>
              </div>
            </div>
          </RevealSection>
        ))}
      </div>
    </section>
  )
}
