import { aiNote, also, person, work } from './content.ts'
import { AiNote, LinkItem, SiteFooter, SiteHeader, Status, Thumb, Txt, UseItYourself } from './ui.tsx'

// Layout B, "Work index": editorial and layered. Mixed type sizes, overlapping
// thumbnails, and timeline marks borrowed from a video editor.

/** Decorative timeline ruler: minor ticks every 16px, major every 80px, playhead at the in-point. */
function Ruler() {
  return (
    <div
      aria-hidden="true"
      className="relative mt-2 h-6 overflow-hidden border-b border-ink"
      style={{
        backgroundImage:
          'repeating-linear-gradient(to right, #9ca3af 0 1px, transparent 1px 16px), repeating-linear-gradient(to right, #111 0 1px, transparent 1px 80px)',
        backgroundSize: '100% 6px, 100% 12px',
        backgroundPosition: 'left bottom, left bottom',
        backgroundRepeat: 'repeat-x',
      }}
    >
      {Array.from({ length: 15 }, (_, i) => (
        <span key={i} className="absolute top-0 hidden font-mono text-[10px] text-neutral-500 md:block" style={{ left: i * 80 + 4 }}>
          {`00:${String(i).padStart(2, '0')}`}
        </span>
      ))}
      <span className="absolute inset-y-0 left-0 w-0.5 bg-klein" />
      <span className="absolute top-0 left-0 size-2 bg-klein" />
    </div>
  )
}

export function WorkIndex() {
  return (
    <>
      <SiteHeader home="b/" />
      <main className="mx-auto max-w-6xl px-6">
        <section className="pt-8 pb-8">
          <h1 className="text-[clamp(3.5rem,11vw,8rem)] leading-[0.85] font-bold tracking-tighter">{person.name}</h1>
          <div className="mt-5 grid gap-3 md:grid-cols-[1fr_auto] md:items-end md:gap-8">
            <p className="max-w-xl text-xl">{person.intro}</p>
            <p className="border-l-2 border-ink pl-3 font-mono text-sm">{person.promise}</p>
          </div>
        </section>

        <section aria-labelledby="work">
          <h2 id="work" className="font-mono text-sm">
            Selected Work
          </h2>
          <Ruler />
          <ol>
            {work.map((e, i) => (
              <li
                key={e.id}
                className="relative grid gap-x-6 gap-y-1 border-b border-rule py-4 md:grid-cols-[7rem_1fr_10rem] lg:pr-48"
              >
                <span className="font-mono text-xs text-neutral-600 md:pt-2">{e.date}</span>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight">{e.title}</h3>
                  <p className="text-neutral-700">
                    <Txt text={e.line} />
                  </p>
                  <p className="mt-1 flex flex-wrap gap-x-4 font-mono text-sm">
                    {e.caseStudy && (
                      <LinkItem
                        link={{ label: 'Read the Case Study', href: `${e.caseStudy}?from=b` }}
                        className="font-sans font-bold text-klein"
                      />
                    )}
                    {e.links
                      .filter((l) => l.href !== e.caseStudy)
                      .map((l) => (
                        <LinkItem key={l.label} link={l} />
                      ))}
                  </p>
                </div>
                <div className="flex gap-4 font-mono text-xs text-neutral-600 md:block md:space-y-1 md:pt-2">
                  <p>{e.label}</p>
                  <Status status={e.status} />
                </div>
                <Thumb
                  src={e.thumb}
                  title={e.title}
                  className={`pointer-events-none absolute top-6 right-0 z-10 hidden h-[100px] w-40 border border-ink bg-white p-1.5 shadow-sm lg:flex ${
                    i % 2 ? 'rotate-2' : '-rotate-2'
                  }`}
                />
              </li>
            ))}
          </ol>
        </section>

        <section className="py-12">
          <h2 className="font-mono text-sm">Also</h2>
          <ul className="mt-4 space-y-1">
            {also.map((a) => (
              <li key={a.text}>{a.href ? <a href={a.href}>{a.text}</a> : a.text}</li>
            ))}
          </ul>
        </section>

        <section className="grid gap-12 border-t border-ink py-12 md:grid-cols-2">
          <UseItYourself />
          <div>
            <h2 className="mb-3 font-bold">{aiNote.title}</h2>
            <AiNote />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
