import { type CSSProperties } from 'react'

// Each word has its own rhythm. Angles point back along the ink trail.
export default function FlyInWord({ word, cues }: { word: string; cues: [delayMs: number, angle: number][] }) {
  return [...word].map((letter, i) => {
    const [delay, angle] = cues[i]
    const style = { '--delay': `${delay}ms`, '--angle': `${angle}deg` } as CSSProperties
    return <span className="hero-letter" key={i} aria-hidden="true" style={style}>{letter}</span>
  })
}
