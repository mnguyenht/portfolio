import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import { person, profiles } from '../content.ts'
import { openReveals } from '../revealGate.ts'
import { LinkItem } from '../ui.tsx'
import { Loader } from './Loader.tsx'
import { NameIn } from './NameIn.tsx'
import { Scramble } from './Scramble.tsx'
import { presets } from './presets.tsx'
import { tune } from '../tune/tune.ts'

const COUNT = presets.length

// Light film grain: an SVG noise filter as a data URI, so there is no image file to load.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

export function Opening() {
  const reduce = useReducedMotion()
  const section = useRef<HTMLElement>(null)
  const [loaded, setLoaded] = useState(false)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [onScreen, setOnScreen] = useState(true)
  const [tabHidden, setTabHidden] = useState(document.hidden)

  const finishLoading = useCallback(() => {
    setLoaded(true)
    openReveals()
  }, [])

  // Effects play whenever the opening can be seen; Pause only stops the automatic cuts.
  const live = loaded && onScreen && !tabHidden && !reduce
  const cycling = live && !paused

  useEffect(() => {
    const el = section.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onChange = () => setTabHidden(document.hidden)
    document.addEventListener('visibilitychange', onChange)
    return () => document.removeEventListener('visibilitychange', onChange)
  }, [])

  // The timer restarts whenever index changes, so Next and clicks reset it too.
  useEffect(() => {
    if (!cycling) return
    const id = setTimeout(() => setIndex((i) => (i + 1) % COUNT), tune.cutMs)
    return () => clearTimeout(id)
  }, [cycling, index])

  // Dev only: the ?tune panel can jump straight to a preset (to replay the scramble).
  useEffect(() => {
    if (!import.meta.env.DEV) return
    const onJump = (e: Event) => setIndex((e as CustomEvent<number>).detail)
    window.addEventListener('tune-jump', onJump)
    return () => window.removeEventListener('tune-jump', onJump)
  }, [])

  const next = () => setIndex((i) => (i + 1) % COUNT)
  const onClick = (e: MouseEvent) => {
    if (!(e.target as HTMLElement).closest('a, button')) next()
  }

  const preset = presets[index]
  const nextIndex = (index + 1) % COUNT
  // Subline and corner controls: white on dark presets, ink on light ones. Where the top and bottom
  // corners differ, the preset says so (topTone, bottomTone); the shader presets whose corners mix
  // light and dark get a vignette instead (presets.tsx). Either way it reads at 4.5:1 or better.
  const color = (tone: 'dark' | 'light') => (tone === 'dark' ? 'text-white' : 'text-ink')
  const ui = color(preset.tone)
  const top = color(preset.topTone ?? preset.tone)
  const bottom = color(preset.bottomTone ?? preset.tone)
  const button =
    'inline-flex min-h-6 min-w-6 items-center font-paper text-xs transition-transform duration-150 ease-out active:scale-[0.97]'
  const name = preset.upper ? person.name.toUpperCase() : person.name
  // key={index} replays the effect each time the preset comes round.
  let styledName: ReactNode = name
  if (!reduce && preset.scramble) styledName = <Scramble key={index} text={name} />
  else if (!reduce && preset.nameIn) styledName = <NameIn key={index} text={name} />

  return (
    <section
      ref={section}
      aria-label="Opening"
      onClick={onClick}
      className="relative h-[75svh] min-h-[480px] w-full cursor-pointer overflow-hidden"
    >
      {!loaded && <Loader onDone={finishLoading} />}

      {/* Only the active preset and the next one are mounted: the next one warms up hidden, and
          the page never holds more than two shader canvases (browsers cap WebGL contexts). */}
      {presets.map(
        (p, i) =>
          (i === index || i === nextIndex) && (
            <div key={i} className="absolute inset-0" style={{ visibility: i === index ? 'visible' : 'hidden', background: p.fallback }}>
              {p.background(i === index && live)}
            </div>
          ),
      )}

      {preset.grain !== false && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{ backgroundImage: GRAIN }}
        />
      )}

      {/* The h1 keeps one accessible name; the styled copy below changes per preset. */}
      <h1 className="sr-only">{person.name}</h1>
      {/* select-none: dragging across the opening shouldn't highlight the name or the subline. */}
      <div className={`absolute inset-0 flex select-none flex-col items-center justify-center gap-4 px-4 text-center ${ui}`}>
        <div
          aria-hidden="true"
          className={`max-w-[92vw] text-balance ${preset.nameClass}`}
          style={{ ...preset.nameStyle, opacity: preset.hideName ? 0 : undefined }}
        >
          {styledName}
        </div>
        <p className="font-body text-[11px] uppercase tracking-[0.18em] opacity-85 sm:text-[13px] sm:tracking-[0.28em]">
          {person.promise}
        </p>
      </div>

      <p className={`absolute bottom-16 left-1/2 w-[min(34rem,92vw)] -translate-x-1/2 text-balance text-center font-body text-[15px] leading-snug sm:text-[17px] lg:text-[18px] ${bottom}`}>
        {person.intro}
      </p>

      {/* The focus ring takes the controls' text colour, which already reads on this preset. */}
      <div className="pointer-events-none absolute inset-0 p-5 sm:p-8 [&_:focus-visible]:outline-current">
        <span className={`absolute left-5 top-5 sm:left-8 sm:top-8 ${button} ${top}`}>
          {String(index + 1).padStart(2, '0')}/{String(COUNT).padStart(2, '0')}
        </span>
        <nav aria-label="Profiles" className={`pointer-events-auto absolute right-5 top-5 sm:right-8 sm:top-8 ${top}`}>
          <ul className="flex gap-4 font-body text-sm">
            {profiles.map((p) => (
              <li key={p.label}>
                <LinkItem
                  link={p}
                  className="inline-flex min-h-6 items-center text-inherit underline"
                />
              </li>
            ))}
          </ul>
        </nav>
        {!reduce && (
          <button
            type="button"
            aria-pressed={paused}
            onClick={() => setPaused((p) => !p)}
            className={`pointer-events-auto absolute bottom-5 left-5 sm:bottom-8 sm:left-8 ${button} ${bottom}`}
          >
            {paused ? 'Play' : 'Pause'}
          </button>
        )}
        <button
          type="button"
          onClick={next}
          className={`pointer-events-auto absolute bottom-5 right-5 sm:bottom-8 sm:right-8 ${button} ${bottom}`}
        >
          Next
        </button>
      </div>
    </section>
  )
}
