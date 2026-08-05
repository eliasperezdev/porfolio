export default function Page() {
  return (
    <main className="relative z-[1] min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-[0.75rem] text-amber tracking-[0.15em] mb-6">
        ELIAS DANIEL PEREZ
      </p>
      <h1 className="font-syne font-extrabold text-[clamp(2.5rem,7vw,5.5rem)] text-snow leading-none mb-6">
        Arquitecto de Sistemas<span className="text-amber">.</span>
      </h1>
      <p className="max-w-[520px] text-base text-muted leading-[1.8] mb-10">
        Nueva home en construcción. Mientras tanto, podés conocer mi trabajo técnico.
      </p>
      <a
        href="/portfolio"
        className="font-mono text-[0.8rem] tracking-[0.08em] bg-amber text-bg px-8 py-3 font-bold no-underline transition-[background,transform] duration-200 hover:bg-amber-2 hover:-translate-y-0.5"
      >
        ver portfolio →
      </a>
    </main>
  )
}
