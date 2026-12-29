import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const topBleed = getComputedStyle(document.body).getPropertyValue('--top-bleed')
if (topBleed) {
  window.scrollTo(0, parseFloat(topBleed))
}

async function startPortfolio() {
  const opening = document.getElementById('opening')!
  const bonsai = opening.querySelector('img')!
  if (document.documentElement.dataset.theme === 'light') {
    opening.querySelector('source')!.srcset = '/bonsai_16-9.png'
    bonsai.src = '/bonsai_9-16.jpg'
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const sunrise = opening.querySelector('span')!.getAnimations()[0]?.finished ?? wait(500)

  await Promise.race([
    Promise.allSettled([reducedMotion ? null : sunrise, bonsai.decode()]),
    wait(2000),
  ])

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )

  if (!reducedMotion) {
    const fade = opening.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 450,
      easing: 'ease-in-out',
    })
    await Promise.race([fade.finished, wait(450)])
  }
  opening.remove()
}

void startPortfolio()
