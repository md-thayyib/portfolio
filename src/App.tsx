import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Projects } from '@/components/sections/projects'
import { Skills } from '@/components/sections/skills'
import { Experience } from '@/components/sections/experience'
import { Blog } from '@/components/sections/blog'
import { Contact } from '@/components/sections/contact'
import { Separator } from '@/components/ui/separator'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="container">
          <Separator />
        </div>
        <About />
        <div className="container">
          <Separator />
        </div>
        <Projects />
        <div className="container">
          <Separator />
        </div>
        <Skills />
        <div className="container">
          <Separator />
        </div>
        <Experience />
        <div className="container">
          <Separator />
        </div>
        <Blog />
        <div className="container">
          <Separator />
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
