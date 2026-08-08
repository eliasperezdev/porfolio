import RevealSection from './RevealSection'
import SectionHeader from './SectionHeader'

interface SkillGroup {
  title: string
  items: string[]
}

const groups: SkillGroup[] = [
  {
    title: 'FRONTEND',
    items: [
      'React / Next.js',
      'Vite',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
    ],
  },
  {
    title: 'BACKEND',
    items: [
      'Node.js / Express',
      'Fastify',
      'Python / Django',
      'Redis',
      'REST / GraphQL',
      'PostgreSQL / MySQL',
    ],
  },
  {
    title: 'INFRA & ARCH',
    items: [
      'LLM Integration',
      'Prompt Engineering',
      'AI Workflows',
      'System Design',
      'Git / Monorepos',
      'VPS / Coolify',
      'DevOps',
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="relative z-[1] max-w-[1100px] mx-auto px-4 sm:px-12 min-w-0">
      <RevealSection>
        <SectionHeader tag="// 02" title="Skills" />
      </RevealSection>

      <RevealSection className="mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-stroke">
          {groups.map((group) => (
            <div key={group.title} className="bg-surface p-8">
              <div className="font-mono text-[0.7rem] text-amber tracking-[0.12em] mb-6 pb-3 border-b border-stroke">
                {group.title}
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((name) => (
                  <span
                    key={name}
                    className="font-mono text-[0.72rem] text-cream border border-stroke px-3 py-1 hover:border-amber hover:text-amber transition-colors duration-200"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </RevealSection>
    </section>
  )
}
