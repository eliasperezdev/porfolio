import SocialLinks from '@/components/shared/SocialLinks'

export default function Footer() {
  return (
    <footer className="relative z-[1] border-t border-stroke px-16 py-6 flex flex-col md:flex-row justify-between items-center gap-2 text-center">
      <span className="font-mono text-[0.65rem] text-muted tracking-[0.08em]">
        ELIAS DANIEL PEREZ — PORTFOLIO {new Date().getFullYear()}
      </span>
      <SocialLinks />
    </footer>
  )
}
