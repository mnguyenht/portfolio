import { motion, useInView, useReducedMotion } from 'motion/react'
import { createContext, use, useEffect, useRef, useState } from 'react'
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'
import { claimSlot, useRevealGate } from './revealGate.ts'

// Text entrances, picked per Area.
// smear: as in hand-drawn animation, for two frames a solid block sits left of where the text
//   belongs, squashed to a third of the text's width so it reads as the start of the move, not
//   the end. Then the text appears there and slides into place, fast then slow. The offset is
//   in em so big titles travel further than small labels.
// blur: fades in while coming into focus.
// nudge: a short, quick slide from just left (or right, with `from`) of its place. No fade:
//   the text is there from the start.
// fadeNudge: the same slide, fading in.
// none: no motion.

type Effect = 'smear' | 'blur' | 'nudge' | 'fadeNudge' | 'none'
type Margin = NonNullable<Parameters<typeof useInView>[1]>['margin']

const EASE = [0.16, 1, 0.3, 1] as const // expo out: fast start, long settle
const FROM = 'translateX(-1.2em)'
const TO = 'translateX(0em)'

/** Start and end of the effects that run straight from `initial` to `animate` (all but smear). */
function frames(effect: Effect, side: 1 | -1) {
  if (effect === 'blur')
    return { from: { opacity: 0, filter: 'blur(12px)' }, to: { opacity: 1, filter: 'blur(0px)' }, duration: 0.6 }
  const fade = effect === 'fadeNudge'
  return {
    from: { opacity: fade ? 0 : 1, transform: `translateX(${side * 24}px)` },
    to: { opacity: 1, transform: 'translateX(0px)' },
    duration: 0.3,
  }
}

// An Area is one big block of the page (the projects, the case studies). When it scrolls into
// view, every Reveal inside it starts together, as one cascade, instead of each on its own.
// The cascade runs headers first, then in page order; `topDown` runs it strictly top to bottom.
// `gap` is the time from one entrance to the next. `margin` sets how far into the screen the
// area must come before it starts (the default: past the bottom 15%).
type AreaSettings = { effect: Effect; topDown: boolean; gap?: number }
const AreaContext = createContext<(AreaSettings & { seen: boolean }) | null>(null)

type AreaProps = ComponentPropsWithoutRef<'section'> &
  Partial<AreaSettings> & { as?: ElementType; margin?: Margin; ready?: boolean }

export function Area({
  as: Tag = 'section',
  effect = 'smear',
  topDown = false,
  gap,
  margin = '0px 0px -15% 0px',
  ready = true,
  children,
  ...rest
}: AreaProps) {
  const ref = useRef<HTMLElement>(null)
  const seen = useInView(ref, { once: true, margin })
  return (
    <AreaContext value={{ seen: ready && seen, effect, topDown, gap }}>
      <Tag ref={ref} {...rest}>
        {children}
      </Tag>
    </AreaContext>
  )
}

type Phase = 'wait' | 'block' | 'slide' | 'done'

type Props = {
  as?: ElementType
  /** 0 header, 1 subheader, 2 body text. Headers in view are released first. */
  level?: 0 | 1 | 2
  /** For the `sides` effect: the side it comes in from. */
  from?: 'left' | 'right'
  /** Play after the loader opens the gate, without waiting for the area's viewport threshold. */
  onLoad?: boolean
  className?: string
  children: ReactNode
}

export function Reveal({ as: Tag = 'div', level = 2, from = 'left', onLoad = false, className, children }: Props) {
  const area = use(AreaContext)
  const box = useRef<HTMLSpanElement>(null)
  const ownSeen = useInView(box, { once: true, margin: '0px 0px -8% 0px' })
  const seen = onLoad || (area ? area.seen : ownSeen)
  const effect = area?.effect ?? 'smear'
  const smear = effect === 'smear'
  const open = useRevealGate()
  const reduce = useReducedMotion()
  const still = reduce || effect === 'none'
  const [phase, setPhase] = useState<Phase>('wait')
  const f = smear || still ? null : frames(effect, from === 'right' ? 1 : -1)
  // Smear hides with opacity, not visibility, so unrevealed text stays in the accessibility tree.
  // The other effects start hidden (or off-screen) through `initial` instead.
  const hidden = !still && smear && (phase === 'wait' || phase === 'block')

  // Wait for a slot in the queue (revealGate.ts), so neighbours start one after another.
  useEffect(() => {
    if (still || phase !== 'wait' || !seen || !open || !box.current) return
    return claimSlot(level, box.current, () => setPhase(smear ? 'block' : 'slide'), {
      byTop: area?.topDown,
      gap: area?.gap,
    })
  }, [still, phase, seen, open, level, smear, area?.topDown, area?.gap])

  // Hold the block for two painted frames (the third rAF runs after the second paint).
  useEffect(() => {
    if (phase !== 'block') return
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => {
        id = requestAnimationFrame(() => setPhase('slide'))
      })
    })
    return () => cancelAnimationFrame(id)
  }, [phase])

  // The other effects keep their target after landing: dropping `animate` would send them back to `initial`.
  const go = !still && (phase === 'slide' || (!smear && phase === 'done'))

  return (
    <Tag className={className}>
      {/* inline-block so the block matches the text's width, not the column's */}
      <span ref={box} className="relative inline-block max-w-full align-top">
        <motion.span
          data-reveal
          className="inline-block max-w-full"
          // No initial={false}: Motion treats the first animate it sees as the mount and skips it.
          // Transform strings run on the GPU; the `x` shorthand runs on the main thread.
          initial={f?.from}
          animate={!go ? undefined : f ? f.to : { transform: [FROM, TO] }}
          transition={{ duration: f ? f.duration : 0.55, ease: effect === 'nudge' ? [0.23, 1, 0.32, 1] : EASE }}
          onAnimationComplete={() => phase === 'slide' && setPhase('done')}
          style={{ opacity: hidden ? 0 : undefined }}
        >
          {children}
        </motion.span>
        {phase === 'block' && !still && (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-current"
            style={{ transform: `${FROM} scaleX(0.35)`, transformOrigin: 'left' }}
          />
        )}
      </span>
    </Tag>
  )
}
