import type { MenuPhase, Section } from '../react/Menu'

export function createOpenSection(
  phase: MenuPhase,
  setPhase: (phase: MenuPhase) => void,
  setSelected: (section: Section) => void,
  setSection: (section: Section) => void,
) {
  return (next: Section) => {
    if (phase === 'closing' || phase === 'closed') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSection(next)
      setPhase('closed')
      return
    }
    setSelected(next)
    setPhase('closing')
  }
}
