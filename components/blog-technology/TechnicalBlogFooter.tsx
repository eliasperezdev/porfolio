export function TechnicalBlogFooter() {
  return (
    <footer className="flex justify-between border-t border-stroke px-0 py-10 font-mono text-[0.65rem] tracking-[0.08em] text-dim">
      <span>ELIAS — LOG TÉCNICO</span>
      <span>{new Date().getFullYear()}</span>
    </footer>
  )
}