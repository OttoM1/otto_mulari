import type { Ref } from 'react'

export default function Nav({
  ref,
  intro,
  menuOpen,
  onOpenMenu,
  onIntroEnd,
}: {
  ref: Ref<HTMLButtonElement>
  intro: boolean
  menuOpen: boolean
  onOpenMenu: () => void
  onIntroEnd: () => void
}) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={menuOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={menuOpen}
      className={`nav${intro ? ' intro' : ' ready'}${menuOpen ? ' open' : ''}`}
      onClick={onOpenMenu}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget.lastElementChild) onIntroEnd()
      }}
    >
      <span />
      <span />
      <span />
    </button>
  )
}
