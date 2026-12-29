import { useEffect, useState } from 'react'
import type { MenuPhase, Section } from '../react/Menu'
import { createOpenSection } from './createOpenSection'

export function useMenuTransition(setSection: (section: Section) => void) {
  const [phase, setPhase] = useState<MenuPhase>('closed')
  const [selected, setSelected] = useState<Section | null>(null)
  const menuOpen = phase === 'opening' || phase === 'open'
  const openSection = createOpenSection(phase, setPhase, setSelected, setSection)

  function toggleMenu() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (phase === 'closed') {
      setPhase(reduced ? 'open' : 'opening')
    } else if (menuOpen) {
      setPhase(reduced ? 'closed' : 'closing')
    }
  }

  useEffect(() => {
    if (phase === 'opening') {
      let inner = 0
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => setPhase('open'))
      })
      return () => {
        cancelAnimationFrame(outer)
        cancelAnimationFrame(inner)
      }
    }
    if (phase === 'closing') {
      // Mount the section after the selected link finishes fading.
      const reveal = selected ? setTimeout(() => setSection(selected), 720) : undefined
      const finish = setTimeout(() => {
        setPhase('closed')
        setSelected(null)
      }, 1400)
      return () => {
        clearTimeout(reveal)
        clearTimeout(finish)
      }
    }
  }, [phase, selected, setSection])

  return { phase, selected, menuOpen, toggleMenu, openSection }
}
