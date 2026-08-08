import Image from 'next/image'
import { compileMDX } from 'next-mdx-remote/rsc'

type MDXContentProps = { source: string }

export async function MDXContent({ source }: MDXContentProps) {
  const { content } = await compileMDX({
    source,
    components: {
      blockquote: ({ children }) => (
        <blockquote className="my-10 border-l-4 border-ideas-accent py-2 pl-5 text-xl italic leading-relaxed text-cream/90">
          {children}
        </blockquote>
      ),
      h3: ({ children }) => <h2 className="mb-5 mt-12 font-fraunces text-2xl text-cream">{children}</h2>,
      img: ({ src, alt }) => (
        <Image
          src={src as string}
          alt={alt as string}
          width={1200}
          height={800}
          className="my-3 h-auto w-full rounded-sm border border-ideas-border"
        />
      ),
      pre: ({ children }) => (
        <pre className="my-8 max-w-full overflow-x-auto rounded-sm border border-ideas-border bg-ideas-surface p-5 text-sm leading-relaxed text-cream/90">
          {children}
        </pre>
      ),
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