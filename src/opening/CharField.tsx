import { useEffect, useRef } from 'react'

// Grid of cells drawn on a canvas. 'binary' flips random 0/1 cells;
// 'ascii' maps drifting noise to a character ramp and spells the name in dense characters;
// 'flicker' is small squares that fade in and out at random.
// Cell size per mode: cell width is about 0.6 of the font size, as in a mono font.
// ASCII uses a finer grid so the name drawn in characters has enough rows to read.
const GRID = {
  binary: { cw: 9, ch: 16, font: '500 14px "Paper Mono", monospace' },
  ascii: { cw: 6, ch: 10, font: '600 10px "Paper Mono", monospace' },
  flicker: { cw: 10, ch: 10, font: '' },
}
const RAMP = ' .:-=+*#%@'
// Brighter as the ramp gets denser, so peaks glow and valleys sink: that difference reads as depth.
// Tops out at half strength so the name, drawn at full white, stays the brightest thing.
const ALPHA = [0, 0.05, 0.08, 0.12, 0.16, 0.21, 0.27, 0.34, 0.42, 0.5]
const DENSE = '@#%&'
const SQUARE = 4 // flicker: square size in px, the rest of the 10px cell is gap
const FLICKER_MAX = 0.35 // flicker: brightest a square gets

// Cheap value noise: random numbers on a grid, blended smoothly in between.
function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}
function noise(x: number, y: number) {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const u = x - xi
  const v = y - yi
  const sx = u * u * (3 - 2 * u)
  const sy = v * v * (3 - 2 * v)
  const top = hash(xi, yi) + (hash(xi + 1, yi) - hash(xi, yi)) * sx
  const bottom = hash(xi, yi + 1) + (hash(xi + 1, yi + 1) - hash(xi, yi + 1)) * sx
  return top + (bottom - top) * sy
}
// Three layers of noise, each twice as fine and half as strong: big hills with small ripples on them.
function fbm(x: number, y: number) {
  return (noise(x, y) * 4 + noise(x * 2, y * 2) * 2 + noise(x * 4, y * 4)) / 7
}
// Push mid values apart so valleys go empty and peaks go dense, instead of everything sitting mid-ramp.
function contrast(v: number) {
  const t = Math.min(1, Math.max(0, (v - 0.3) / 0.45))
  return t * t * (3 - 2 * t)
}

// Which cells fall inside the letters: draw the name once, then sample it per cell.
function nameMask(name: string, w: number, h: number, cols: number, rows: number) {
  const { cw: CW, ch: CH } = GRID.ascii
  const off = document.createElement('canvas')
  off.width = w
  off.height = h
  const c = off.getContext('2d', { willReadFrequently: true })
  const mask = new Uint8Array(cols * rows)
  if (!c) return mask
  // A heavy wide face: thin mono strokes only covered one cell and the name didn't read.
  const phone = w < 640
  const size = phone ? Math.min(w * 0.2, 96) : Math.min(w * 0.1, 150)
  const lines = phone ? name.split(' ') : [name] // two lines on phones, as the DOM name wraps
  c.font = `800 ${size}px Unbounded, sans-serif`
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = '#000'
  const lineHeight = size * 1.05
  const top = h / 2 - 16 // a little above centre, where the DOM name sits above its subline
  lines.forEach((line, i) => c.fillText(line, w / 2, top + (i - (lines.length - 1) / 2) * lineHeight))
  const data = c.getImageData(0, 0, w, h).data
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const x = Math.min(w - 1, Math.floor(col * CW + CW / 2))
      const y = Math.min(h - 1, Math.floor(r * CH + CH / 2))
      mask[r * cols + col] = data[(y * w + x) * 4 + 3] > 128 ? 1 : 0
    }
  }
  return mask
}

type Props = { mode: keyof typeof GRID; animating: boolean; name?: string }

export function CharField({ mode, animating, name = '' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const time = useRef(0) // survives pause/resume so the noise doesn't jump back

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const { cw: CW, ch: CH, font: FONT } = GRID[mode]
    let cols = 0
    let rows = 0
    let bits = new Uint8Array(0)
    let mask = new Uint8Array(0)
    let levels = new Float32Array(0)

    function draw() {
      if (!canvas || !ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.font = FONT
      ctx.textBaseline = 'top'
      if (mode === 'flicker') {
        ctx.fillStyle = '#a78bfa'
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            ctx.globalAlpha = levels[r * cols + c]
            ctx.fillRect(c * CW, r * CH, SQUARE, SQUARE)
          }
        }
        ctx.globalAlpha = 1
        return
      }
      if (mode === 'binary') {
        ctx.fillStyle = 'rgba(235,235,235,.22)'
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) ctx.fillText(bits[r * cols + c] ? '1' : '0', c * CW, r * CH)
        }
        return
      }
      ctx.fillStyle = '#ebebeb'
      // Low frequency (about 200px per hill) so the field has a few big landforms, not many small bumps.
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (mask[r * cols + c]) continue
          const v = contrast(fbm(c * 0.03 + time.current * 0.06, r * 0.05 + time.current * 0.035))
          const i = Math.min(RAMP.length - 1, Math.floor(v * RAMP.length))
          if (i === 0) continue
          ctx.globalAlpha = ALPHA[i]
          ctx.fillText(RAMP[i], c * CW, r * CH)
        }
      }
      ctx.globalAlpha = 1
      ctx.fillStyle = '#f5f5f5'
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (mask[r * cols + c]) ctx.fillText(DENSE[(c * 7 + r * 13) % DENSE.length], c * CW, r * CH)
        }
      }
    }

    function resize() {
      if (!canvas || !ctx) return
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (!w || !h) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2) // cap: sharper than 2x isn't worth the pixels
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(w / CW)
      rows = Math.ceil(h / CH)
      bits = Uint8Array.from({ length: cols * rows }, () => (Math.random() < 0.5 ? 1 : 0))
      levels = Float32Array.from({ length: cols * rows }, () => Math.random() * FLICKER_MAX)
      mask = mode === 'ascii' ? nameMask(name, w, h, cols, rows) : new Uint8Array(cols * rows)
      draw()
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    let cancelled = false
    // Redraw once the mono font is ready, otherwise the first frame uses the fallback font.
    document.fonts.ready.then(() => !cancelled && resize())

    // Binary and flicker tick at about 12 fps, ASCII at about 15 fps.
    const interval = mode === 'ascii' ? 66 : 83
    let raf = 0
    let last = performance.now()
    function frame(now: number) {
      raf = requestAnimationFrame(frame)
      if (now - last < interval) return
      time.current += (now - last) / 1000
      last = now
      if (mode === 'binary') {
        for (let i = 0; i < bits.length; i++) if (Math.random() < 0.08) bits[i] ^= 1
      }
      if (mode === 'flicker') {
        for (let i = 0; i < levels.length; i++) if (Math.random() < 0.05) levels[i] = Math.random() * FLICKER_MAX
      }
      draw()
    }
    if (animating) raf = requestAnimationFrame(frame)

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [mode, animating, name])

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full" />
}
