import RevealSection from './RevealSection'
import SectionHeader from './SectionHeader'

function Tag({ children }: { children: string }) {
  return (
    <span className="font-mono text-[0.65rem] text-cream/70 bg-surface border border-stroke px-2 py-1 tracking-[0.05em]">
      {children}
    </span>
  )
}

function LinkBtn({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-mono text-[0.65rem] text-amber border border-amber px-3 py-1 tracking-[0.08em] hover:bg-amber hover:text-bg transition-colors duration-150"
    >
      {children}
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative z-[1] max-w-[1100px] mx-auto px-4 sm:px-12 min-w-0">
      <RevealSection>
        <SectionHeader tag="// 01" title="Proyectos" />
      </RevealSection>

      <RevealSection className="mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-stroke">

          {/* FEATURED — NutriIA */}
          <div className="project-card bg-surface p-6 sm:p-10 md:col-span-2 grid md:grid-cols-2 gap-12 items-center hover:bg-[#17172a] transition-colors duration-200 min-w-0">
            <div>
              <div className="flex flex-wrap justify-between items-center gap-2 mb-6">
                <span className="font-mono text-[0.7rem] text-muted tracking-[0.1em]">2026</span>
                <span className="font-mono text-[0.65rem] text-amber border border-amber px-2 py-0.5 opacity-70 tracking-[0.1em]">SaaS · IA</span>
              </div>
              <h3 className="font-syne font-bold text-[1.4rem] text-snow leading-tight mb-3">
                NutriIA — Recipe Adaptation System
              </h3>
              <p className="text-[0.9rem] text-muted leading-[1.7] mb-5">
                Plataforma experimental de generación y adaptación de recetas mediante un motor nutricional determinístico asistido por IA. Catálogo estructurado de ingredientes con macros, validación de reglas médicas en backend y arquitectura híbrida IA + lógica de dominio.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {['Node.js', 'Fastify', 'TypeScript', 'Next.js', 'React', 'Tailwind', 'Redis', 'Google Gemini'].map(t => <Tag key={t}>{t}</Tag>)}
              </div>
              <div className="flex flex-wrap gap-3">
                <LinkBtn href="https://conaiisi.vercel.app">Demo</LinkBtn>
                <LinkBtn href="https://github.com/eliasperezdev/api-nutriia">GitHub Backend</LinkBtn>
              </div>
            </div>
            <div className="bg-surface border border-stroke p-6 font-mono text-[0.75rem] text-muted leading-[1.8] min-h-[200px]">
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

          {/* CARD 2 — Booking System */}
          <div className="project-card bg-surface p-6 sm:p-10 hover:bg-[#17172a] transition-colors duration-200 min-w-0">
            <div className="flex flex-wrap justify-between items-center gap-2 mb-6">
              <span className="font-mono text-[0.7rem] text-muted tracking-[0.1em]">2026</span>
              <span className="font-mono text-[0.65rem] text-amber border border-amber px-2 py-0.5 opacity-70 tracking-[0.1em]">API · GraphQL</span>
            </div>
            <h3 className="font-syne font-bold text-[1.4rem] text-snow leading-tight mb-3">
              Booking System API
            </h3>
            <p className="text-[0.9rem] text-muted leading-[1.7] mb-5">
              API GraphQL para gestión de reservas con autenticación de usuarios, control de disponibilidad y prevención de conflictos de horario. Cache con Redis para optimización de consultas.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {['Node.js', 'TypeScript', 'GraphQL', 'TypeORM', 'PostgreSQL', 'Redis'].map(t => <Tag key={t}>{t}</Tag>)}
            </div>
            <div className="flex flex-wrap gap-3">
              <LinkBtn href="https://github.com/eliasperezdev/system-booking-redis">GitHub</LinkBtn>
            </div>
          </div>

          {/* CARD 3 — Ecommerce */}
          <div className="project-card bg-surface p-6 sm:p-10 hover:bg-[#17172a] transition-colors duration-200 min-w-0">
            <div className="flex flex-wrap justify-between items-center gap-2 mb-6">
              <span className="font-mono text-[0.7rem] text-muted tracking-[0.1em]">2026</span>
              <span className="font-mono text-[0.65rem] text-amber border border-amber px-2 py-0.5 opacity-70 tracking-[0.1em]">Ecommerce · Full-stack</span>
            </div>
            <h3 className="font-syne font-bold text-[1.4rem] text-snow leading-tight mb-3">
              Ecommerce Platform
            </h3>
            <p className="text-[0.9rem] text-muted leading-[1.7] mb-5">
              Aplicación de ecommerce full-stack con catálogo de productos, carrito de compras y procesamiento de pagos online via MercadoPago. Backend API con Fastify y Prisma ORM.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {['Next.js', 'Node.js', 'Fastify', 'Prisma', 'MySQL', 'MercadoPago'].map(t => <Tag key={t}>{t}</Tag>)}
            </div>
            <div className="flex flex-wrap gap-3">
              <LinkBtn href="https://store.eliasperez.com.ar">Demo</LinkBtn>
              <LinkBtn href="https://github.com/eliasperezdev/api-store">GitHub Backend</LinkBtn>
              <LinkBtn href="https://github.com/eliasperezdev/nextjs-store">GitHub Frontend</LinkBtn>
            </div>
          </div>

        </div>
      </RevealSection>
    </section>
  )
}
