'use client'

import { useState } from 'react'

export function CopyCodeButton() {
  return <CopyCodeButtonWithVariant />
}

export function CopyCodeButtonWithVariant({ variant = 'editorial' }: { variant?: 'editorial' | 'technical' }) {
  const [copied, setCopied] = useState(false)

  async function copyCode(event: React.MouseEvent<HTMLButtonElement>) {
    const container = event.currentTarget.closest('[data-code-block]')
    const code = container?.querySelector('code')?.textContent ?? ''

    if (!code) return

    try {
      await navigator.clipboard.writeText(code)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = code
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      const copiedWithFallback = document.execCommand('copy')
      textarea.remove()

      if (!copiedWithFallback) return
    }

    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const technical = variant === 'technical'

  return (
    <button
      type="button"
      onClick={copyCode}
      aria-label={copied ? 'Código copiado' : 'Copiar código'}
      aria-live="polite"
      className={technical
        ? 'absolute right-3 top-2 rounded border border-stroke bg-bg px-2.5 py-1 font-mono text-xs text-cream/70 transition-colors hover:border-amber hover:text-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber'
        : 'absolute right-3 top-2 rounded border border-ideas-border bg-ideas-surface px-2.5 py-1 text-xs text-cream/70 transition-colors hover:border-ideas-accent hover:text-ideas-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent'}
    >
      {copied ? 'Copiado' : 'Copiar'}
    </button>
  )
}