'use client'

import { useState } from 'react'
import RevealSection from './RevealSection'
import SectionHeader from './SectionHeader'

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')

    const form = e.currentTarget
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    }

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    if (res.ok) {
      setStatus('success')
      form.reset()
    } else {
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className="relative z-[1] max-w-[1100px] mx-auto px-4 sm:px-12 pb-32 min-w-0">
      <RevealSection>
        <SectionHeader tag="// 04" title="Contacto" />
      </RevealSection>

      <RevealSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <h3 className="font-syne font-extrabold text-[clamp(2.25rem,8vw,3rem)] text-snow leading-[1.1] mb-6 break-words">
              Trabajemos<br />
              <span className="text-amber">juntos.</span>
            </h3>
            <p className="text-[0.95rem] text-muted leading-[1.8] mb-8">
              Abierto a proyectos interesantes, roles de ingeniería, o simplemente una buena conversación sobre arquitectura de software.
            </p>
            <div className="flex flex-col gap-3">
              {[
                { href: 'mailto:eliasdaniperez@gmail.com', label: 'eliasdaniperez@gmail.com' },
                { href: 'https://github.com/eliasperezdev', label: 'https://github.com/eliasperezdev' },
                { href: 'https://www.linkedin.com/in/elias-daniel-perez-8a0756145/', label: 'https://www.linkedin.com/in/elias-daniel-perez-8a0756145/' },
              ].map(({ href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="contact-link font-mono text-[0.8rem] text-muted no-underline tracking-[0.05em] flex items-start gap-3 min-w-0 break-all transition-colors duration-200 hover:text-snow"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {[
              { id: 'name', label: 'NOMBRE', type: 'text', placeholder: 'Tu nombre' },
              { id: 'email', label: 'EMAIL', type: 'email', placeholder: 'tu@email.com' },
            ].map(({ id, label, type, placeholder }) => (
              <div key={id} className="flex flex-col gap-1.5">
                <label htmlFor={id} className="font-mono text-[0.65rem] text-muted tracking-[0.12em]">
                  {label}
                </label>
                <input
                  id={id}
                  name={id}
                  type={type}
                  placeholder={placeholder}
                  required
                  className="bg-surface border border-stroke text-snow px-4 py-3 font-sans text-[0.9rem] font-light outline-none w-full transition-colors duration-200 focus:border-amber placeholder:text-muted/50"
                />
              </div>
            ))}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="font-mono text-[0.65rem] text-muted tracking-[0.12em]">
                MENSAJE
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Cuéntame en qué estás trabajando..."
                rows={5}
                required
                className="bg-surface border border-stroke text-snow px-4 py-3 font-sans text-[0.9rem] font-light outline-none w-full resize-none transition-colors duration-200 focus:border-amber placeholder:text-muted/50"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="font-mono text-[0.8rem] tracking-[0.08em] bg-amber text-bg px-8 py-3 font-bold text-center transition-[background,transform,opacity] duration-200 hover:bg-amber-2 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0"
            >
              {status === 'loading' ? 'enviando...' : 'enviar mensaje'}
            </button>

            {status === 'success' && (
              <p className="font-mono text-[0.75rem] text-[#80c080] tracking-[0.05em]">
                ✓ Mensaje enviado. Te respondo pronto.
              </p>
            )}
            {status === 'error' && (
              <p className="font-mono text-[0.75rem] text-red-400 tracking-[0.05em]">
                ✗ Error al enviar. Intentá de nuevo o escribime directo.
              </p>
            )}
          </form>
        </div>
      </RevealSection>
    </section>
  )
}
