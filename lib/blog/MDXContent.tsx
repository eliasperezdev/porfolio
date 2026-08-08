import { compileMDX } from 'next-mdx-remote/rsc'
import type { ReactNode } from 'react'

type MDXContentProps = {
  source: string
}

/** Compila MDX exclusivamente en servidor para que las rutas puedan renderizar contenido local. */
export async function MDXContent({ source }: MDXContentProps): Promise<ReactNode> {
  const { content } = await compileMDX({
    source,
    options: { parseFrontmatter: false },
  })

  return content
}