import { flushSync } from 'react-dom'

export function toggleTheme(dark: boolean, setDark: (dark: boolean) => void) {
  const theme = dark ? 'light' : 'dark'
  function applyTheme() {
    document.documentElement.dataset.theme = theme
    flushSync(() => setDark(!dark))
  }

  if (document.startViewTransition && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    document.startViewTransition(applyTheme)
  } else {
    applyTheme()
  }

  try {
    localStorage.setItem('portfolio-theme', theme)
  } catch {
    // The switch still works when storage is disabled.
  }
}
