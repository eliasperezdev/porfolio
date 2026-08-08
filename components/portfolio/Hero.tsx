export default function Hero() {
  return (
    <div id="hero" className="relative min-h-screen flex flex-col justify-center px-6 sm:px-16 z-[1] min-w-0">
      <div className="font-mono text-[0.75rem] text-amber tracking-[0.15em] mb-6 anim-fade-up-1">
        // software engineer &amp; architect
      </div>

      <h1 className="font-syne font-extrabold leading-none text-snow mb-1 anim-fade-up-2 text-[clamp(2.75rem,8vw,7rem)] break-words">
        Elias Daniel<br />
        <span className="text-amber">Perez.</span>
      </h1>

      <p className="font-syne font-normal text-muted mb-10 tracking-[0.02em] anim-fade-up-3 text-[clamp(1rem,2.5vw,1.4rem)]">
        Full-Stack Developer 
      </p>

      <p className="max-w-[520px] text-base text-cream mb-12 leading-[1.8] anim-fade-up-4">
        Construyo sistemas que escalan y experiencias que importan.
        Arquitectura limpia, código que se puede leer, software que dura.
      </p>

      <div className="flex gap-4 anim-fade-up-5">
        <a
          href="#projects"
          className="font-mono text-[0.8rem] tracking-[0.08em] bg-amber text-bg px-8 py-3 font-bold no-underline transition-[background,transform] duration-200 hover:bg-amber-2 hover:-translate-y-0.5"
        >
          ver proyectos
        </a>
        <a
          href="#contacto"
          className="font-mono text-[0.8rem] tracking-[0.08em] text-muted px-8 py-3 no-underline border border-dim transition-[color,border-color,transform] duration-200 hover:text-amber hover:border-amber hover:-translate-y-0.5"
        >
          hablemos
        </a>
      </div>
    </div>
  )
}
