import { useEffect, useState } from 'react'
import { preloadTheme, toggleTheme } from '@functions'

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  // Warm the opposite scene so the first switch has both images ready.
  useEffect(() => preloadTheme(dark), [dark])

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Dark mode"
      aria-pressed={dark}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => toggleTheme(dark, setDark)}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </>
        ) : (
          <path d="M20.8 14.2A9.2 9.2 0 0 1 9.8 3.2a9.2 9.2 0 1 0 11 11Z" />
        )}
      </svg>
    </button>
  )
}
