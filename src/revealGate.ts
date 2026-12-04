import { useEffect, useState } from 'react'

// The opening's loader covers the page at first; text reveals wait until it is
// gone so they don't play unseen. Pages without the loader (only layout A has one)
// start open. Lives apart from Reveal.tsx so that file exports only a component.
let gateOpen = document.body.dataset.page !== 'a'

export function openReveals() {
  gateOpen = true
  window.dispatchEvent(new Event('reveals-open'))
}

// One reveal at a time: everything that comes into view together (a row of columns,
// a title and its date) is queued and released GAP_MS apart, headers first, then in
// page order, so neighbours never start on the same frame. Claims marked `byTop` go
// strictly by their height on the page instead; a claim's `gap` replaces GAP_MS after it.
const GAP_MS = 70
type Options = { byTop?: boolean; gap?: number }
type Claim = Options & { level: number; el: Element; start: () => void; timer?: number; cancelled?: boolean }
let batch: Claim[] = []
let nextFree = 0

const top = (c: Claim) => c.el.getBoundingClientRect().top

function flush() {
  const claims = batch.filter((c) => !c.cancelled)
  batch = []
  claims.sort((a, b) =>
    a.byTop && b.byTop
      ? top(a) - top(b)
      : a.level - b.level || (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1),
  )
  const now = performance.now()
  let at = Math.max(now, nextFree)
  for (const c of claims) {
    c.timer = window.setTimeout(c.start, at - now)
    at += c.gap ?? GAP_MS
  }
  nextFree = at
}

/** Queue a reveal; returns a cancel function for effect cleanup. */
export function claimSlot(level: number, el: Element, start: () => void, options: Options = {}) {
  const claim: Claim = { level, el, start, ...options }
  // Collect every claim made in this task (one render's effects) before ordering them.
  if (!batch.length) setTimeout(flush, 0)
  batch.push(claim)
  return () => {
    claim.cancelled = true
    clearTimeout(claim.timer)
  }
}

export function useRevealGate() {
  const [open, setOpen] = useState(gateOpen)
  useEffect(() => {
    if (open) return
    const go = () => setOpen(true)
    window.addEventListener('reveals-open', go)
    return () => window.removeEventListener('reveals-open', go)
  }, [open])
  return open
}
