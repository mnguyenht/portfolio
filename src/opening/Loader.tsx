import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

const FONTS = [
  '700 1em "Clash Display"',
  '800 1em Unbounded',
  '900 1em Doto',
  '600 1em Fraunces',
  'italic 1em "Instrument Serif"',
  '1em "Pirata One"',
  '1em "Tilt Warp"',
  '1em Gloock',
  '1em Yellowtail',
  '600 1em Fredoka',
  '500 1em "Paper Mono"',
]
const MIN_MS = 400 // never a flash
const MAX_MS = 3000 // never block longer than this
const FADE_MS = 300

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const windowLoaded = () =>
  document.readyState === 'complete' ? Promise.resolve() : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }))

export function Loader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion()
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    let cancelled = false
    const ready = Promise.all([...FONTS.map((f) => document.fonts.load(f)), windowLoaded()])
    // A failed font load must not trap the visitor behind the spinner.
    const settled = Promise.race([ready.catch(() => {}), pause(MAX_MS)])
    Promise.all([settled, pause(MIN_MS)]).then(() => !cancelled && setLeaving(true))
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!leaving) return
    const id = setTimeout(onDone, FADE_MS)
    return () => clearTimeout(id)
  }, [leaving, onDone])

  return (
    <div
      role="status"
      // Same paper colour as the page behind it, so loading never flashes to black.
      className="fixed inset-0 z-50 flex items-center justify-center bg-paper"
      style={{ opacity: leaving ? 0 : 1, transition: `opacity ${FADE_MS}ms ease-out` }}
    >
      <style>{'@keyframes loader-tick { from { opacity: 1 } to { opacity: 0.15 } }'}</style>
      <span className="sr-only">Loading</span>
      <div aria-hidden="true" className="relative size-0">
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            className="absolute left-0 top-0 -ml-[1.25px] -mt-[4.5px] h-[9px] w-[2.5px] rounded-full bg-ink"
            style={{
              transform: `rotate(${i * 30}deg) translateY(-14px)`,
              // Reduced motion: hold a static fade; otherwise each tick starts a twelfth of a second later.
              opacity: reduce ? 1 - (i / 12) * 0.85 : undefined,
              animation: reduce ? 'none' : `loader-tick 1s linear ${i / 12 - 1}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
