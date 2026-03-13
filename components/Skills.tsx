import RevealSection from './RevealSection'
import SectionHeader from './SectionHeader'

interface SkillItem {
  name: string
  pct: number
}

interface SkillGroup {
  title: string
  items: SkillItem[]
}

const groups: SkillGroup[] = [
  {
    title: 'FRONTEND',
    items: [
      { name: 'React / Next.js', pct: 92 },
      { name: 'Svelte', pct: 85 },
      { name: 'TypeScript', pct: 90 },
      { name: 'Three.js', pct: 75 },
      { name: 'CSS / Animation', pct: 88 },
    ],
  },
  {
    title: 'BACKEND',
    items: [
      { name: 'Node.js', pct: 90 },
      { name: 'Arquitectura por capas', pct: 88 },
      { name: 'Redis / Caching', pct: 82 },
      { name: 'REST / API Design', pct: 92 },
      { name: 'WebSockets', pct: 80 },
    ],
  },
  {
    title: 'AI / TOOLS',
    items: [
      { name: 'LLM Integration', pct: 88 },
      { name: 'Prompt Engineering', pct: 85 },
      { name: 'Claude Code / AI Workflows', pct: 82 },
      { name: 'System Design', pct: 90 },
      { name: 'Git / Monorepos', pct: 87 },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="relative z-[1] max-w-[1100px] mx-auto px-12">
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
              {group.items.map(({ name, pct }) => (
                <div key={name} className="flex justify-between items-center mb-4">
                  <span className="text-[0.85rem] text-cream">{name}</span>
                  <div className="w-20 h-[3px] bg-dim relative">
                    <div className="absolute inset-y-0 left-0 bg-amber" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </RevealSection>
    </section>
  )
}
