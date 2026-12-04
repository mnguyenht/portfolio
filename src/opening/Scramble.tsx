import { useEffect, useState } from 'react'
import { tune } from '../tune/tune.ts'

const GLYPHS = '01#@$%&*+=?<>/'
const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]

// Letters settle left to right; the rest still flicker as random glyphs.
function mix(text: string, settled: number) {
  return [...text].map((ch, i) => (i < settled || ch === ' ' ? ch : randomGlyph())).join('')
}

/** Decrypt effect. Plays once when it mounts, so mount it when its preset becomes active. */
export function Scramble({ text, still = false, duration = tune.scrambleMs }: { text: string; still?: boolean; duration?: number }) {
  // Start already scrambled so the plain name never flashes first.
  const [shown, setShown] = useState(() => (still ? text : mix(text, 0)))

  useEffect(() => {
    if (still) return
    const start = performance.now()
    const id = setInterval(() => {
      const progress = Math.min((performance.now() - start) / duration, 1)
      setShown(mix(text, Math.floor(progress * text.length)))
      if (progress === 1) clearInterval(id)
    }, 30)
    return () => clearInterval(id)
  }, [text, still, duration])

  return <>{shown}</>
}
