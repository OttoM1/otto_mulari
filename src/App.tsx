import { useEffect, useRef, useState } from 'react'
import { useEscape, useMenuTransition } from '@functions'
import './App.css'
import './hero-intro.css'
import About from './react/About'
import Contact from './react/Contact'
import Designs from './react/Designs'
import Hero from './react/Hero'
import Menu, { type Section } from './react/Menu'
import Nav from './react/Nav'
import Privacy from './react/Privacy'
import ThemeToggle from './react/ThemeToggle'

function App() {
  const menuButton = useRef<HTMLButtonElement>(null)
  const [intro, setIntro] = useState(true)
  const [section, setSection] = useState<Section | null>(null)
  const [sectionOut, setSectionOut] = useState(false)
  const { phase, selected, menuOpen, toggleMenu, openSection } = useMenuTransition(setSection)

  const openMenu = () => {
    if (sectionOut) {
      setSection(null)
      setSectionOut(false)
    }
    setIntro(false)
    toggleMenu()
  }

  const closeSection = () => {
    if (sectionOut) return
    menuButton.current?.focus()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSection(null)
      return
    }
    setSectionOut(true)
  }

  useEffect(() => {
    if (section) document.getElementById(`${section}-title`)?.focus({ preventScroll: true })
  }, [section])

  useEscape(menuOpen || Boolean(section), () => {
    if (menuOpen) {
      menuButton.current?.focus()
      toggleMenu()
    } else {
      closeSection()
    }
  })

  useEffect(() => {
    if (!sectionOut) return
    const exit = setTimeout(() => {
      setSection(null)
      setSectionOut(false)
    }, 1150)
    return () => clearTimeout(exit)
  }, [sectionOut])

  return (
    <>
      <div className="lap-gradient" />
      <main className="page">
        <ThemeToggle />
        <Nav
          ref={menuButton}
          intro={intro}
          menuOpen={menuOpen}
          onOpenMenu={openMenu}
          onIntroEnd={() => setIntro(false)}
        />
        {phase !== 'closed' && <Menu phase={phase} selected={selected} onOpenSection={openSection} />}

        <Hero away={Boolean(section && !sectionOut)} />

        <div inert={menuOpen || sectionOut}>
          {section === 'about' && <About out={sectionOut} onClose={closeSection} />}
          {section === 'privacy' && <Privacy out={sectionOut} onClose={closeSection} />}
          {section === 'contact' && <Contact out={sectionOut} onClose={closeSection} />}
          {section === 'designs' && <Designs out={sectionOut} onClose={closeSection} />}
        </div>
      </main>
    </>
  )
}

export default App
