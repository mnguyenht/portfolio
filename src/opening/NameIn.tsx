import { motion } from 'motion/react'

// The sunset preset's name entrance: the whole name fades in, comes into focus and shrinks to its
// size, like the defocused photo behind it. Finishes inside one cut of the opening.

const EASE = [0.16, 1, 0.3, 1] as const

export function NameIn({ text }: { text: string }) {
  return (
    <motion.span
      className="inline-block"
      initial={{ opacity: 0, filter: 'blur(14px)', transform: 'scale(1.35)' }}
      animate={{ opacity: 1, filter: 'blur(0px)', transform: 'scale(1)' }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      {text}
    </motion.span>
  )
}
