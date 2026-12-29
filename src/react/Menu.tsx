const links = { about: 'About', designs: 'Designs', contact: 'Contact', privacy: 'Privacy & Legal' }
export type MenuPhase = 'closed' | 'opening' | 'open' | 'closing'
export type Section = keyof typeof links

export default function Menu({
  phase,
  selected,
  onOpenSection,
}: {
  phase: MenuPhase
  selected: Section | null
  onOpenSection: (next: Section) => void
}) {
  return (
    <nav
      aria-label="Portfolio"
      className={phase === 'open' ? 'blurfill in' : 'blurfill'}
      inert={phase === 'closing'}
    >
      {(Object.keys(links) as Section[]).map((key) => (
        <button
          key={key}
          type="button"
          className={selected === key ? 'selected' : undefined}
          onClick={() => onOpenSection(key)}
        >
          {links[key]}
        </button>
      ))}

      <div className="link-row">
        <a href="https://www.linkedin.com/in/otto-oliver-mulari/" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href="https://github.com/OttoM1" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </nav>
  )
}
