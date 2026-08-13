import type { ReactNode } from 'react'
import { TechnicalBlogFooter } from './TechnicalBlogFooter'
import { TechnicalBlogHeader } from './TechnicalBlogHeader'

export function TechnicalBlogShell({ children, article = false }: { children: ReactNode; article?: boolean }) {
  return (
    <div className="min-h-screen bg-bg text-cream antialiased">
      <div className={article ? 'mx-auto max-w-[720px] px-6' : 'mx-auto max-w-[760px] px-6'}>
        <TechnicalBlogHeader />
        <main className={article ? 'pb-20' : ''}>{children}</main>
        <TechnicalBlogFooter />
      </div>
    </div>
  )
}