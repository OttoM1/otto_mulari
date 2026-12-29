export function preloadTheme(dark: boolean) {
  const wide = matchMedia('(min-aspect-ratio: 4/3)')
  const image = new Image()
  image.fetchPriority = 'low'
  function preload() {
    image.src = dark
      ? wide.matches
        ? '/bonsai_16-9.png'
        : '/bonsai_9-16.jpg'
      : wide.matches
        ? '/bonsai-night_16-9.jpg'
        : '/bonsai-night_9-16.jpg'
    void image.decode().catch(() => {})
  }
  preload()
  wide.addEventListener('change', preload)
  return () => wide.removeEventListener('change', preload)
}
