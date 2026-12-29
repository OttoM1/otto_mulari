import { useEffect, useEffectEvent } from 'react'

export function useEscape(active: boolean, onEscape: () => void) {
  const close = useEffectEvent(onEscape)

  useEffect(() => {
    if (!active) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])
}
