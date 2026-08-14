import { useEffect, useState } from 'react'
import { Navigation } from './components/Navigation'
import { About } from './components/sections/About'
import { Academics } from './components/sections/Academics'
import { Activities } from './components/sections/Activities'
import { Contact } from './components/sections/Contact'
import { Honors } from './components/sections/Honors'
import { Introduction } from './components/sections/Introduction'
import { IntroductionVideo } from './components/sections/IntroductionVideo'
import { Projects } from './components/sections/Projects'
import { Research } from './components/sections/Research'
import { Volunteership } from './components/sections/Volunteership'

function App() {
  const [activeSection, setActiveSection] = useState('intro')

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('.section-observed')
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActiveSection(visible.target.id)
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.15, 0.35, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navigation activeSection={activeSection} />
      <main>
        <Introduction />
        <About />
        <IntroductionVideo />
        <Academics />
        <Activities />
        <Projects />
        <Volunteership />
        <Research />
        <Honors />
        <Contact />
      </main>
    </>
  )
}

export default App
