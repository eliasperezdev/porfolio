import Nav from '@/components/portfolio/Nav'
import Hero from '@/components/portfolio/Hero'
import Projects from '@/components/portfolio/Projects'
import Skills from '@/components/portfolio/Skills'
import Experience from '@/components/portfolio/Experience'
import Contact from '@/components/portfolio/Contact'
import Footer from '@/components/portfolio/Footer'

export default function PortfolioPage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}