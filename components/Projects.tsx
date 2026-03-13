import RevealSection from './RevealSection'
import SectionHeader from './SectionHeader'

function Tag({ children }: { children: string }) {
  return (
    <span className="font-mono text-[0.65rem] text-cream/70 bg-bg2 border border-stroke px-2 py-1 tracking-[0.05em]">
      {children}
    </span>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative z-[1] max-w-[1100px] mx-auto px-12">
      <RevealSection>
        <SectionHeader tag="// 01" title="Proyectos" />
      </RevealSection>

      <RevealSection className="mb-24">
        {/* Grid wrapper — gaps via background color */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-stroke">

          {/* FEATURED */}
          <div className="project-card bg-surface p-10 md:col-span-2 grid md:grid-cols-2 gap-12 items-center hover:bg-[#17172a] transition-colors duration-200 cursor-pointer">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="font-mono text-[0.7rem] text-muted tracking-[0.1em]">2024</span>
                <span className="font-mono text-[0.65rem] text-amber border border-amber px-2 py-0.5 opacity-70 tracking-[0.1em]">SaaS · IA</span>
              </div>
              <h3 className="font-syne font-bold text-[1.4rem] text-snow leading-tight mb-3">
                Nutriia — Recipe Adaptation System
              </h3>
              <p className="text-[0.9rem] text-muted leading-[1.7] mb-6">
                Sistema de adaptación de recetas con LLM. Arquitectura en capas (application, domain, llm, redis, infrastructure) con frontend en Next.js. Diff visual de recetas original vs adaptada.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Next.js', 'TypeScript', 'Claude API', 'Redis', 'Node.js'].map(t => <Tag key={t}>{t}</Tag>)}
              </div>
            </div>
            <div className="bg-bg2 border border-stroke p-6 font-mono text-[0.75rem] text-muted leading-[1.8] min-h-[200px]">
              <span className="code-comment">// adapt-recipe.service.ts</span><br />
              <span className="code-keyword">async</span> <span className="code-func">adaptRecipe</span>(<br />
              &nbsp;&nbsp;recipe: <span className="code-keyword">Recipe</span>,<br />
              &nbsp;&nbsp;restrictions: <span className="code-keyword">DietaryRestriction</span>[]<br />
              ) {'{'}<br />
              &nbsp;&nbsp;<span className="code-keyword">const</span> cached = <span className="code-keyword">await</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-func">this.cache.get</span>(key);<br />
              &nbsp;&nbsp;<span className="code-keyword">if</span> (cached) <span className="code-keyword">return</span> cached;<br /><br />
              &nbsp;&nbsp;<span className="code-keyword">return</span> <span className="code-func">this.llm</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;.<span className="code-func">generate</span>(prompt);<br />
              {'}'}
            </div>
          </div>

          {/* CARD 2 */}
          <div className="project-card bg-surface p-10 hover:bg-[#17172a] transition-colors duration-200 cursor-pointer">
            <div className="flex justify-between items-center mb-6">
              <span className="font-mono text-[0.7rem] text-muted tracking-[0.1em]">2023</span>
              <span className="font-mono text-[0.65rem] text-amber border border-amber px-2 py-0.5 opacity-70 tracking-[0.1em]">Game · Multiplayer</span>
            </div>
            <h3 className="font-syne font-bold text-[1.4rem] text-snow leading-tight mb-3">
              Party Game — Jackbox Style
            </h3>
            <p className="text-[0.9rem] text-muted leading-[1.7] mb-6">
              Juego multijugador en tiempo real con Three.js para el host, Svelte SPA para el controller y Colyseus como backend.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Three.js', 'Svelte', 'Colyseus', 'Node.js'].map(t => <Tag key={t}>{t}</Tag>)}
            </div>
          </div>

          {/* CARD 3 */}
          <div className="project-card bg-surface p-10 hover:bg-[#17172a] transition-colors duration-200 cursor-pointer">
            <div className="flex justify-between items-center mb-6">
              <span className="font-mono text-[0.7rem] text-muted tracking-[0.1em]">2023</span>
              <span className="font-mono text-[0.65rem] text-amber border border-amber px-2 py-0.5 opacity-70 tracking-[0.1em]">Game · Casino Noir</span>
            </div>
            <h3 className="font-syne font-bold text-[1.4rem] text-snow leading-tight mb-3">
              Liar&apos;s Dice — Casino Noir
            </h3>
            <p className="text-[0.9rem] text-muted leading-[1.7] mb-6">
              Juego de dados con estética &quot;casino noir&quot;, animaciones de spring en dados 3D y lógica de CPU. Construido en Svelte con animaciones fluidas.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Svelte', 'CSS Spring', '3D Dice', 'CPU AI'].map(t => <Tag key={t}>{t}</Tag>)}
            </div>
          </div>

        </div>
      </RevealSection>
    </section>
  )
}
