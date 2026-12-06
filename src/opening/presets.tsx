import type { CSSProperties, ReactNode } from 'react'
import { DotGrid, LiquidMetal, MeshGradient, Warp } from '@paper-design/shaders-react'
import { CharField } from './CharField.tsx'

// Every preset is a background plus a style for the name. Opening.tsx mounts the active
// preset and the next one; `animating` is true only for the active one while the cycle runs.
export type Preset = {
  tone: 'dark' | 'light' // white text on dark, ink on light, for the subline and the corner controls
  topTone?: 'dark' | 'light' // the top corners, when they differ from `tone`
  bottomTone?: 'dark' | 'light' // the bottom corners, when they differ from `tone`
  nameClass: string
  nameStyle?: CSSProperties
  upper?: boolean
  scramble?: boolean // plays the decrypt effect when the preset becomes active
  nameIn?: boolean // the name fades, focuses and shrinks in when the preset becomes active (NameIn.tsx)
  fallback?: string // CSS background shown until the shader or image paints, matching the tone
  hideName?: boolean // the ASCII preset draws the name itself
  grain?: false // opt out of the shared film grain (the preset has its own texture)
  background: (animating: boolean) => ReactNode
}

// Cap shader pixels at about 1080p so a big screen doesn't cost more.
const shader = { className: 'absolute inset-0', width: '100%', height: '100%', minPixelRatio: 1, maxPixelCount: 1920 * 1080 }

const BIG = 'text-[clamp(3rem,11vw,9.5rem)] leading-[0.95] tracking-tight'
const WIDE = 'text-[clamp(2.25rem,7.5vw,6.5rem)] leading-[1] tracking-tight'

const img = (file: string) => (
  <img src={`${import.meta.env.BASE_URL}bg/${file}`} alt="" className="absolute inset-0 size-full object-cover" />
)

// A pool of colour behind the centred name, for backgrounds whose patches fight the text.
// ponytail: no preset uses it since the glows were removed (6 Dec); exported so the build keeps it.
export const pool = (color: string, size = '55% 40%', solid = 35) => (
  <div
    className="absolute inset-0"
    style={{ background: `radial-gradient(ellipse ${size} at 50% 50%, ${color} ${solid}%, transparent 100%)` }}
  />
)

// Darkens the edges, for backgrounds whose corners mix light and dark so that neither white
// nor ink corner text would read there. White text then holds at the corners.
const vignette = (color: string, clear = 40) => (
  <div
    className="absolute inset-0"
    style={{ background: `radial-gradient(ellipse at center, transparent ${clear}%, ${color} 100%)` }}
  />
)

// The heavy grain from the cchanoia site's pillars: high-contrast greyscale noise blended with overlay.
const HEAVY_GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/><feComponentTransfer><feFuncR type='linear' slope='1.7' intercept='-0.35'/><feFuncG type='linear' slope='1.7' intercept='-0.35'/><feFuncB type='linear' slope='1.7' intercept='-0.35'/></feComponentTransfer></filter><rect width='100%' height='100%' filter='url(#g)'/></svg>",
)}")`

export const presets: Preset[] = [
  {
    // Deep Field
    tone: 'dark',
    fallback: '#0b2545',
    nameClass: `font-wide font-extrabold text-white ${WIDE}`,
    background: (animating) => (
      <MeshGradient
        {...shader}
        colors={['#020617', '#0b2545', '#13315c', '#1e6091']}
        distortion={0.8}
        swirl={0.3}
        speed={animating ? 0.3 : 0}
      />
    ),
  },
  {
    // Green Bars: stepped columns, dark green at the top, cream below, with Fraunces, a soft serif.
    // Top corners sit on dark green, bottom corners on cream.
    tone: 'light',
    topTone: 'dark',
    fallback: 'linear-gradient(180deg, #264a3f 0%, #264a3f 28%, #f2edcf 46%)',
    nameClass: `font-fraunces font-semibold text-[#1d3a2f] ${BIG}`,
    background: () => (
      <>
        {img('green-bars.webp')}
      </>
    ),
  },
  {
    tone: 'dark',
    nameClass: 'font-paper font-medium text-white text-[clamp(2.5rem,9vw,8rem)] leading-[1]',
    scramble: true,
    background: (animating) => (
      <div className="absolute inset-0 bg-[#0a0a0a]">
        <CharField mode="binary" animating={animating} />
      </div>
    ),
  },
  {
    // Live Ink: Paper Shaders' warp in a checker pattern, with blackletter on top.
    tone: 'dark',
    fallback: '#111314',
    nameClass: `font-pirata text-[#f3fee7] ${BIG}`,
    background: (animating) => (
      <>
        <Warp
          {...shader}
          scale={1.2}
          rotation={44}
          offsetY={-0.3}
          colors={['#111314', '#9faeab', '#f3fee7', '#f3fee7']}
          proportion={0.05}
          softness={0}
          distortion={0.25}
          swirl={0.8}
          swirlIterations={10}
          shapeScale={0.28}
          shape="checks"
          speed={animating ? 2.5 : 0}
        />
        {vignette('rgba(17,19,20,.98)', 10)}
      </>
    ),
  },
  {
    // Gold Pillars: the cchanoia gold palette, as warped stripes under that site's heavy grain.
    tone: 'dark',
    fallback: '#26210f',
    nameClass: `font-wide font-extrabold text-white ${WIDE}`,
    upper: true,
    grain: false,
    background: (animating) => (
      <>
        <Warp
          {...shader}
          rotation={90}
          colors={['#26210f', '#5c4f1c', '#e0bb1e', '#2b2412']}
          proportion={0.45}
          softness={1}
          distortion={0.2}
          swirl={0.5}
          swirlIterations={6}
          shapeScale={0.3}
          shape="stripes"
          speed={animating ? 1.2 : 0}
        />
        {vignette('rgba(20,17,8,.98)', 10)}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-85 mix-blend-overlay"
          style={{ backgroundImage: HEAVY_GRAIN, backgroundSize: '180px' }}
        />
      </>
    ),
  },
  {
    // Deep plum on peach: white on these colours fell under 3:1.
    tone: 'light',
    nameClass: `font-round font-semibold text-[#2a1b2e] ${BIG}`,
    background: () => (
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 45% at 50% 78%, #ff7a59 0%, rgba(255,122,89,0) 70%), linear-gradient(180deg, #77809f 0%, #e8a08a 60%, #e8a08a 100%)',
        }}
      />
    ),
  },
  {
    tone: 'dark',
    nameClass: 'font-paper font-bold text-white text-[clamp(2.5rem,9vw,8rem)] leading-[1]',
    hideName: true,
    background: (animating) => (
      <div className="absolute inset-0 bg-[#111]">
        <CharField mode="ascii" animating={animating} name="Minh Nguyen." />
        {vignette('rgba(17,17,17,.9)', 55)}
      </div>
    ),
  },
  {
    tone: 'light',
    // Navy script on sky: white script over pale blue was too faint.
    nameClass: 'font-script text-[#0f2a4a] text-[clamp(4rem,15vw,13rem)] leading-[1]',
    background: () => (
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #4f9fe3 0%, #bfe0f5 60%, #eef6fb 100%)' }}
      />
    ),
  },
  {
    // Northern Lights: free gradient from backgrounds.supply. Doto is a dot-matrix face.
    tone: 'dark',
    fallback: '#06161c',
    nameClass: `font-dot font-black text-white ${BIG}`,
    background: () => (
      <>
        {img('northern-lights.webp')}
        <div className="absolute inset-0 bg-black/35" />
      </>
    ),
  },
  {
    // Sunset: a defocused San Francisco skyline. Instrument Serif italic in the silhouettes' maroon,
    // the whole name fading in, coming into focus and shrinking to its size. A haze in the sky's orange keeps the bridge tower from running
    // behind the subline. Top corners sit on pale sky, bottom corners on the skyline.
    // No shared grain: the photo has its own.
    tone: 'light',
    bottomTone: 'dark',
    fallback: 'linear-gradient(180deg, #fde9bf 0%, #f08a45 55%, #6a2519 100%)',
    nameClass: `font-instrument italic text-[#3b1209] ${BIG}`,
    nameIn: true,
    grain: false,
    background: () => (
      <>
        {img('sunset-skyline.webp')}
      </>
    ),
  },
  {
    // Flicker: a grid of squares fading in and out (idea from Magic UI's Flickering Grid) with a channel-split name.
    tone: 'dark',
    nameClass: `glitch font-display font-bold text-white ${BIG}`,
    grain: false,
    background: (animating) => (
      <div className="absolute inset-0 bg-[#0c0a14]">
        <CharField mode="flicker" animating={animating} />
      </div>
    ),
  },
  {
    // Liquid Metal: Paper Shaders' "Backdrop" preset, chrome with a slight colour fringe.
    tone: 'light',
    nameClass: `font-tilt text-ink ${WIDE}`,
    background: (animating) => (
      <>
        <LiquidMetal
          {...shader}
          fit="cover"
          colorBack="#aaaaac"
          colorTint="#ffffff"
          softness={0.05}
          repetition={1.5}
          shiftRed={0.3}
          shiftBlue={0.3}
          distortion={0.1}
          contour={0.4}
          shape="none"
          angle={90}
          speed={animating ? 1 : 0}
        />
      </>
    ),
  },
  {
    // Wallpaper: Paper Shaders' dot grid as gold diamonds on bottle green.
    tone: 'dark',
    fallback: '#204030',
    nameClass: `font-gloock text-[#f3ead3] ${BIG}`,
    grain: false,
    background: () => (
      <>
        <DotGrid
          {...shader}
          colorBack="#204030"
          colorFill="#000000"
          colorStroke="#bd955b"
          size={9}
          gapX={32}
          gapY={32}
          strokeWidth={1}
          sizeRange={0}
          opacityRange={0}
          shape="diamond"
        />
        {vignette('rgba(32,64,48,.9)', 55)}
      </>
    ),
  },
]
