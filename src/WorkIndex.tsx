import type { ReactNode } from 'react'
import { aiNote, also, honors, person, skills, work, workFacts } from './content.ts'
import { AiNote, LinkItem, SiteFooter, SiteHeader, Thumb, ThumbLink, Txt, UseItYourself } from './ui.tsx'

// Layout B, "Work index": editorial and layered. Each section is a track in a video
// editor: a label on the left, clips with in/out timecodes, and a playhead that
// marks the entry under the pointer or keyboard focus.

// Shared by every link on this page: inverts on hover and keyboard focus (the global outline stays on top).
const link =
  '-mx-1 px-1 duration-150 ease-out motion-safe:transition-colors hover:bg-ink hover:text-white focus-visible:bg-ink focus-visible:text-white'
const primaryLink =
  '-mx-1 px-1 font-sans font-bold text-klein duration-150 ease-out motion-safe:transition-colors hover:bg-klein hover:text-white focus-visible:bg-klein focus-visible:text-white'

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

/** A track header: a small label chip (V1, A1 ...) beside the section title, with an optional note on the right. */
function TrackHead({ id, track, title, note }: { id: string; track: string; title: string; note?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-2">
      <h2 id={id} className="flex items-center gap-3 text-2xl font-bold tracking-tight">
        <span aria-hidden="true" className="bg-ink px-1.5 py-0.5 font-mono text-xs font-medium text-white">
          {track}
        </span>
        {title}
      </h2>
      {note && <span className="font-mono text-xs text-neutral-600">{note}</span>}
    </div>
  )
}

/** The left rail of a clip row: mono date, then decorative in/out timecodes. */
function Rail({ date, index }: { date: string; index: number }) {
  const tc = (n: number) => `00:${String(n).padStart(2, '0')}`
  return (
    <div className="font-mono text-xs text-neutral-600 md:pt-1.5">
      <p className="font-medium text-ink">{date}</p>
      <p aria-hidden="true" className="mt-1 hidden text-[10px] leading-4 text-neutral-500 md:block">
        In {tc(index)}
        <br />
        Out {tc(index + 1)}
      </p>
    </div>
  )
}

export function WorkIndex() {
  return (
    <>
      <SiteHeader home="b/" />
      <main className="mx-auto max-w-6xl px-6">
        <section className="pt-10 pb-10">
          <h1 className="text-[clamp(3.5rem,11vw,8rem)] leading-[0.85] font-bold tracking-tighter">{person.name}</h1>
          <div className="mt-6 grid gap-3 md:grid-cols-[1fr_auto] md:items-end md:gap-8">
            <p className="max-w-xl text-xl">{person.intro}</p>
            <p className="border-l-2 border-ink pl-3 font-mono text-sm">{person.promise}</p>
          </div>
        </section>

        <section aria-labelledby="work">
          <TrackHead id="work" track="V1" title="Selected Work" note={`${work.length} Clips`} />
          <Ruler />
          <ol>
            {work.map((e, i) => {
              const facts = workFacts[e.id]
              return (
                <li key={e.id} className="group relative border-b border-rule py-6 lg:pr-48">
                  {/* Playhead: marks this clip while the pointer or focus is inside it. */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-px w-0.5 bg-ink opacity-0 duration-200 ease-out group-focus-within:opacity-100 group-hover:opacity-100 motion-safe:transition-opacity"
                  />
                  <div className="grid gap-x-6 gap-y-2 md:grid-cols-[7rem_1fr]">
                    <Rail date={e.date} index={i} />
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-x-3 font-mono text-xs text-neutral-600">
                        <span>{e.label}</span>
                        {e.status !== 'Finished' && <span className="border border-ink px-1.5 text-ink">{e.status}</span>}
                      </p>
                      <h3 className="mt-1 text-3xl leading-tight font-bold tracking-tight">{e.title}</h3>
                      <p className="mt-2 max-w-2xl text-neutral-700">
                        <Txt text={e.line} />
                      </p>
                      {facts && (
                        <ul className="mt-4 max-w-2xl space-y-2 text-sm text-neutral-700">
                          {facts.map((f) => (
                            <li
                              key={f}
                              className="border-l-2 border-rule pl-3 duration-200 ease-out group-hover:border-ink motion-safe:transition-colors"
                            >
                              {f}
                            </li>
                          ))}
                        </ul>
                      )}
                      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-sm">
                        {e.caseStudy && <LinkItem link={{ label: 'Read the Case Study', href: `${e.caseStudy}?from=b` }} className={primaryLink} />}
                        {e.links
                          .filter((l) => l.href !== e.caseStudy)
                          .map((l) => (
                            <LinkItem key={l.label} link={l} className={link} arrow={l === e.links.find((link) => link.href !== null)} />
                          ))}
                      </p>
                    </div>
                  </div>
                  <ThumbLink entry={e} className="absolute top-8 right-0 z-10 hidden h-[100px] w-40 lg:block">
                    <Thumb
                      src={e.thumb}
                      title={e.title}
                      className={`pointer-events-none ${e.links.some((l) => l.href !== null) ? '' : 'absolute top-8 right-0 z-10'} hidden h-[100px] w-40 border border-ink bg-white p-1.5 shadow-sm duration-200 ease-out motion-safe:transition-transform motion-safe:group-hover:rotate-0 lg:flex ${
                        i % 2 ? 'rotate-2' : '-rotate-2'
                      }`}
                    />
                  </ThumbLink>
                </li>
              )
            })}
          </ol>
        </section>

        <section aria-labelledby="also" className="pt-16">
          <TrackHead id="also" track="V2" title="Also" />
          <ul>
            {also.map((a, i) => (
              <li key={a.text} className="group relative grid gap-x-6 gap-y-1 border-b border-rule py-4 md:grid-cols-[7rem_1fr]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-px w-0.5 bg-ink opacity-0 duration-200 ease-out group-focus-within:opacity-100 group-hover:opacity-100 motion-safe:transition-opacity"
                />
                <span aria-hidden="true" className="font-mono text-xs text-neutral-500 md:pt-1">
                  {`Clip ${String(i + 1).padStart(2, '0')}`}
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold">{a.href ? <a href={a.href} className={link}>{a.text}</a> : a.text}</h3>
                  <p className="mt-1 max-w-2xl text-sm text-neutral-700">{a.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-x-12 gap-y-16 pt-16 md:grid-cols-2">
          <section aria-labelledby="skills">
            <TrackHead id="skills" track="A1" title="Skills" />
            <dl>
              {skills.map((s) => (
                <div key={s.group} className="border-b border-rule py-4">
                  <dt className="font-mono text-xs text-neutral-600">{s.group}</dt>
                  <dd className="mt-2">
                    <ul className="flex flex-wrap gap-2">
                      {s.items.map((item) => (
                        <li key={item} className="border border-ink px-2 py-1 text-sm">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="honors">
            <TrackHead id="honors" track="A2" title="Honors" />
            <ol>
              {honors.map((h) => (
                <li key={h.title} className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-b border-rule py-4">
                  <span className="font-mono text-xs text-neutral-600 md:pt-1">{h.year}</span>
                  <div className="min-w-0">
                    <h3 className="font-bold">{h.title}</h3>
                    <p className="mt-1 text-sm text-neutral-700">{h.event}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className="mt-16 grid gap-12 border-t border-ink py-12 md:grid-cols-2">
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
