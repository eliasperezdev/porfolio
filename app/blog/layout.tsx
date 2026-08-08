import type { ReactNode } from 'react'
import { BlogFooter } from '@/components/blog/BlogFooter'
import { BlogHeader } from '@/components/blog/BlogHeader'

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[680px] flex-col px-6">
      <BlogHeader />
      <main className="flex-1 py-10 sm:py-12">{children}</main>
      <BlogFooter />
    </div>
  )
}