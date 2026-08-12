import Image from 'next/image'
import { compileMDX } from 'next-mdx-remote/rsc'
import type { ComponentType } from 'react'
import rehypePrettyCode from 'rehype-pretty-code'
import { CopyCodeButton } from './CopyCodeButton'

type MDXContentProps = { source: string; components?: Record<string, ComponentType<any>> }

export async function MDXContent({ source, components = {} }: MDXContentProps) {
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
      ...components,
      blockquote: ({ children }) => (
        <blockquote className="my-10 border-l-4 border-ideas-accent py-2 pl-5 text-xl italic leading-relaxed text-cream/90">
          {children}
        </blockquote>
      ),
      h3: ({ children }) => <h2 className="mb-5 mt-12 font-fraunces text-2xl text-cream">{children}</h2>,
      img: ({ src, alt }) => (
          <Image
            src={src as string}
            alt={alt || 'Imagen del artículo'}
            width={1200}
            height={800}
            sizes="(max-width: 680px) 100vw, 680px"
            className="my-3 h-auto w-full rounded-sm border border-ideas-border"
          />
      ),
      pre: ({ children, ...props }) => {
        const language = (props as { 'data-language'?: unknown })['data-language']
        const languageLabel = typeof language === 'string' ? language : undefined

        return (
          <div data-code-block className="relative my-8 max-w-full">
            {languageLabel && (
              <div className="rounded-t-sm border border-b-0 border-ideas-border bg-ideas-surface px-5 py-2 font-mono text-[11px] uppercase tracking-wider text-cream/50">
                {languageLabel}
              </div>
            )}
            <pre
              {...props}
              tabIndex={0}
              aria-label={languageLabel ? `Código ${languageLabel}` : 'Bloque de código'}
              className="max-w-full overflow-x-auto rounded-sm border border-ideas-border bg-ideas-surface p-5 pr-24 text-sm leading-relaxed text-cream/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent data-[language]:rounded-t-none"
            >
              {children}
            </pre>
            <CopyCodeButton />
            <span className="sr-only" aria-live="polite">
              El código puede copiarse al portapapeles.
            </span>
          </div>
        )
      },
      p: ({ children }) => <p className="my-6 leading-[1.75] text-cream/85">{children}</p>,
      a: ({ href, children }) => (
        <a
          href={href}
          className="text-ideas-accent underline decoration-ideas-accent/40 underline-offset-4 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ideas-accent"
        >
          {children}
        </a>
      ),
    },
  })

  return <div className="max-w-[680px] text-base">{content}</div>
}