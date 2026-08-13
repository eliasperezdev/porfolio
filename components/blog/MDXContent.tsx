import Image from 'next/image'
import { compileMDX } from 'next-mdx-remote/rsc'
import type { ComponentType } from 'react'
import rehypePrettyCode from 'rehype-pretty-code'
import { CopyCodeButtonWithVariant } from './CopyCodeButton'

type MDXContentProps = {
  source: string
  components?: Record<string, ComponentType<any>>
  variant?: 'editorial' | 'technical'
}

export async function MDXContent({ source, components = {}, variant = 'editorial' }: MDXContentProps) {
  const technical = variant === 'technical'

  const { content } = await compileMDX({
    source,
    options: {
      mdxOptions: {
        rehypePlugins: [
          [
            rehypePrettyCode,
            {
              theme: 'github-dark',
              keepBackground: false,
            },
          ],
        ],
      },
    },
    components: {
      blockquote: ({ children }) => (
        <blockquote className={technical
          ? 'my-10 border-l-[3px] border-amber bg-transparent py-1 pl-6 pr-4 text-xl leading-snug text-snow/90'
          : 'my-10 border-l-4 border-ideas-accent py-2 pl-5 text-xl italic leading-relaxed text-cream/90'}>
          {children}
        </blockquote>
      ),
      h3: ({ children }) => technical
        ? <h3 className="mb-4 mt-10 font-syne text-[1.3rem] font-bold text-snow">{children}</h3>
        : <h2 className="mb-5 mt-12 font-fraunces text-2xl text-cream">{children}</h2>,
      img: ({ src, alt }) => (
          <Image
            src={src as string}
            alt={alt || 'Imagen del artículo'}
            width={1200}
            height={800}
            sizes="(max-width: 680px) 100vw, 680px"
            className={technical
              ? 'my-3 h-auto w-full rounded-sm border border-stroke'
              : 'my-3 h-auto w-full rounded-sm border border-ideas-border'}
          />
      ),
      pre: ({ children, ...props }) => {
        const language = (props as { 'data-language'?: unknown })['data-language']
        const languageLabel = typeof language === 'string' ? language : undefined

        return (
          <div data-code-block className="relative my-8 max-w-full">
            {languageLabel && (
              <div className={technical
                ? 'rounded-t-sm border border-b-0 border-stroke bg-surface px-5 py-2 font-mono text-[11px] uppercase tracking-wider text-muted'
                : 'rounded-t-sm border border-b-0 border-ideas-border bg-ideas-surface px-5 py-2 font-mono text-[11px] uppercase tracking-wider text-cream/50'}>
                {languageLabel}
              </div>
            )}
            <pre
              {...props}
              tabIndex={0}
              aria-label={languageLabel ? `Código ${languageLabel}` : 'Bloque de código'}
              className={technical
                ? 'max-w-full overflow-x-auto rounded-sm border border-stroke bg-surface p-5 pr-24 font-mono text-sm leading-relaxed text-cream/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber data-[language]:rounded-t-none'
                : 'max-w-full overflow-x-auto rounded-sm border border-ideas-border bg-ideas-surface p-5 pr-24 text-sm leading-relaxed text-cream/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent data-[language]:rounded-t-none'}
            >
              {children}
            </pre>
            <CopyCodeButtonWithVariant variant={variant} />
            <span className="sr-only" aria-live="polite">
              El código puede copiarse al portapapeles.
            </span>
          </div>
        )
      },
      p: ({ children }) => <p className={technical
        ? 'my-5 text-base leading-[1.85] text-cream'
        : 'my-6 leading-[1.75] text-cream/85'}>{children}</p>,
      a: ({ href, children }) => (
        <a
          href={href}
          className={technical
            ? 'text-amber underline decoration-amber/40 underline-offset-4 transition-colors hover:text-amber-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber'
            : 'text-ideas-accent underline decoration-ideas-accent/40 underline-offset-4 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent'}
        >
          {children}
        </a>
      ),
      ...components,
    },
  })

  return <div className={technical ? 'prose-technical max-w-[680px] text-base' : 'max-w-[680px] text-base'}>{content}</div>
}