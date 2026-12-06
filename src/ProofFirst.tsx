import { useEffect, useState } from 'react'
import { ChevronRight } from 'reicon-react'
import { aiNote, also, buildLog, featured, person, profiles, repos, useItYourself, work } from './content.ts'
import type { Entry } from './content.ts'
import { Opening } from './opening/Opening.tsx'
import { Area, Reveal } from './Reveal.tsx'
import { LinkItem, Thumb, ThumbLink, Txt } from './ui.tsx'

// Layout A, "Proof first": editorial. Clash Display for titles, Atkinson Hyperlegible
// for reading, Paper Mono for dates and labels. Ink on paper. On wide screens the blocks
// sit off the grid on purpose (bleeds, diagonal pairs, staggered fields); on phones
// everything stacks. The page is split into Areas: when one scrolls into view, its text
// enters as one cascade. Each area has its own entrance (Reveal.tsx); the try-it band and
// the footer hold still.

const H2 = 'font-display font-semibold leading-[0.95] tracking-tight text-balance'
const META = 'font-paper text-xs text-neutral-500'
const EYEBROW = 'font-paper text-xs font-medium text-neutral-700'
// Screenshots lift a little on hover (only on devices that can hover, and not under reduced motion).
const LIFT =
  'transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-[1.03]'

/** Date · label, plus the status only when it isn't simply "Finished". */
function Meta({ entry, onLoad = false }: { entry: Entry; onLoad?: boolean }) {
  const parts = [entry.date, entry.label, entry.status !== 'Finished' && entry.status].filter(Boolean)
  return (
    <Reveal as="p" level={1} onLoad={onLoad} className={EYEBROW}>
      {parts.join(' · ')}
    </Reveal>
  )
}

/** The entry's proof links, minus the case study (linked separately). */
function Proof({ entry, from }: { entry: Entry; from?: 'right' }) {
  const links = entry.links.filter((l) => l.href !== entry.caseStudy)
  if (!links.length) return null
  return (
    <Reveal as="p" level={2} from={from}>
      <span className="flex flex-wrap gap-x-5 gap-y-1">
        {links.map((l) => (
          <LinkItem key={l.label} link={l} arrow={l === entry.links.find((link) => link.href !== null)} />
        ))}
      </span>
    </Reveal>
  )
}

/** Title, line and links for one project. */
function ProjectText({ entry, className = '' }: { entry: Entry; className?: string }) {
  return (
    <div className={className}>
      <Meta entry={entry} />
      <Reveal as="h2" level={0} className={`${H2} mt-3 text-4xl lg:text-5xl`}>
        <span id={`${entry.id}-title`}>{entry.title}</span>
      </Reveal>
      <Reveal as="p" level={2} className="mt-4 max-w-md leading-relaxed text-neutral-700">
        <Txt text={entry.line} />
      </Reveal>
      <div className="mt-4">
        <Proof entry={entry} />
      </div>
    </div>
  )
}

export function ProofFirst() {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 0)

  useEffect(() => {
    if (scrolled) return
    const onScroll = () => {
      if (window.scrollY <= 0) return
      setScrolled(true)
      window.removeEventListener('scroll', onScroll)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll() // Catch scroll restoration between render and subscribing.
    return () => window.removeEventListener('scroll', onScroll)
  }, [scrolled])

  const byId = (id: string) => work.find((e) => e.id === id)!
  const lead = byId(featured.entryId)
  const [tool, app] = ['bld-package', 'linkup'].map(byId)
  const cases = ['standard-issue', 'clubthread'].map(byId)
  const fields: [string, string][] = [
    ['Problem', featured.problem],
    ['Constraints', featured.constraints],
    ['What I Built', featured.built],
    ['Result', featured.result],
  ]

  return (
    // overflow-x-clip: the featured block's right column slides in from the right; on a phone
    // that would widen the page for a moment.
    <div className="overflow-x-clip">
      <Opening />

      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Featured client project. The title runs the full width. Left-column text fades and slides
            in a little from the left, the fields on the right from the right, in a quick cascade.
            Only the eyebrow and heading play after loading; the rest waits for the first scroll and
            the area's viewport threshold before cascading. */}
        <Area
          aria-labelledby="featured-title"
          effect="fadeNudge"
          ready={scrolled}
          gap={25}
          margin="0px 0px -35% 0px"
          className="pt-10 lg:pt-14"
        >
          <Meta entry={lead} onLoad />
          {/* 1.75rem on phones keeps "CorporateConnections" on one line at 375px. */}
          <Reveal
            as="h2"
            level={0}
            onLoad
            className={`${H2} mt-3 text-[1.75rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem]`}
          >
            <span id="featured-title">{featured.headline}</span>
          </Reveal>
          <Reveal as="p" level={2} className="mt-5 max-w-xl text-lg/relaxed text-neutral-700">
            <Txt text={lead.line} />
          </Reveal>

          <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-x-12">
            {/* The screenshot bleeds past the left margin on wide screens. */}
            <Reveal className="lg:col-span-7">
              <ThumbLink entry={lead}>
                <Thumb
                  src={lead.thumb}
                  title={lead.title}
                  className={`aspect-[16/10] w-full border border-ink/10 lg:col-span-7 xl:-ml-16 xl:w-[calc(100%+4rem)] ${LIFT}`}
                />
              </ThumbLink>
            </Reveal>
            {/* The links sit after the <dl>, not inside it: a <dl> may only hold term/definition groups. */}
            <div className="lg:col-span-5 lg:pt-10">
              <dl className="grid content-start gap-6 sm:grid-cols-2 lg:grid-cols-1">
                {fields.map(([label, text], i) => (
                  // Every other field steps in, so the column reads as a stagger, not a stack.
                  <div key={label} className={`border-t border-ink/15 pt-3 ${i % 2 ? 'lg:ml-10' : ''}`}>
                    <Reveal as="dt" level={1} from="right" className={META}>
                      {label}
                    </Reveal>
                    <Reveal as="dd" level={2} from="right" className="mt-1.5 leading-relaxed">
                      <Txt text={text} />
                    </Reveal>
                  </div>
                ))}
              </dl>
              <div className="mt-6 lg:ml-10">
                <Proof entry={lead} from="right" />
              </div>
            </div>
          </div>
        </Area>

        {/* Two projects on a diagonal: the tool wide on the left, the phone app tall and lower on the right. */}
        <Area as="div" effect="smear" className="mt-28 grid gap-20 lg:mt-40 lg:grid-cols-12 lg:gap-x-12">
          <article aria-labelledby={`${tool.id}-title`} className="lg:col-span-7">
            <ThumbLink entry={tool}>
              <Thumb src={tool.thumb} title={tool.title} className={`aspect-[16/10] w-full border border-ink/10 ${LIFT}`} />
            </ThumbLink>
            <ProjectText entry={tool} className="mt-6 lg:ml-[10%]" />
          </article>
          <article aria-labelledby={`${app.id}-title`} className="lg:col-span-4 lg:col-start-9 lg:mt-56">
            {/* Portrait slot: LinkUp is an Android app. */}
            <ThumbLink entry={app}>
              <Thumb
                src={app.thumb}
                title={app.title}
                className={`aspect-[9/16] w-2/3 max-w-72 border border-ink/10 lg:-ml-10 lg:w-full ${LIFT}`}
              />
            </ThumbLink>
            <ProjectText entry={app} className="mt-6 lg:-ml-6" />
          </article>
        </Area>

        {/* The one dark band: a way to try bld-package right now. Shifted right of the text column. No motion. */}
        <Area
          aria-labelledby="use-it-title"
          effect="none"
          className="mt-24 grid gap-6 bg-ink p-6 text-paper sm:p-10 md:grid-cols-12 md:gap-10 lg:mt-32 lg:ml-[10%] xl:-mr-16"
        >
          <div className="md:col-span-5">
            <Reveal as="h2" level={0} className={`${H2} text-2xl sm:text-3xl`}>
              <span id="use-it-title">{useItYourself.title}</span>
            </Reveal>
            <Reveal as="p" level={2} className="mt-3 leading-relaxed text-paper/75">
              {useItYourself.body}
            </Reveal>
          </div>
          {/* min-w-0 lets the code scroll inside its column instead of widening the page. */}
          <div className="min-w-0 space-y-3 md:col-span-7">
            {[useItYourself.command, useItYourself.prompt].map((code) => (
              <Reveal key={code} as="div" level={2} className="min-w-0">
                <pre className="overflow-x-auto border border-paper/15 p-4 text-sm">
                  <code className="font-paper">{code}</code>
                </pre>
              </Reveal>
            ))}
          </div>
        </Area>

        {/* Course case studies, staggered so the two don't read as identical tiles. */}
        <Area aria-labelledby="cases-title" effect="blur" topDown className="mt-24 md:mt-32">
          <Reveal as="h2" level={0} className={`${H2} text-2xl sm:text-3xl`}>
            <span id="cases-title">Case Studies</span>
          </Reveal>
          <div className="mt-10 grid gap-14 md:grid-cols-12 md:gap-8">
            {cases.map((e, i) => (
              <article
                key={e.id}
                aria-labelledby={`${e.id}-title`}
                className={i === 0 ? 'md:col-span-7' : 'md:col-span-5 md:mt-28'}
              >
                <Meta entry={e} />
                <Reveal as="h3" level={0} className={`${H2} mt-3 text-4xl sm:text-5xl`}>
                  <span id={`${e.id}-title`}>{e.title}</span>
                </Reveal>
                <Reveal as="p" level={2} className="mt-4 max-w-xl text-lg/relaxed text-neutral-700">
                  <Txt text={e.line} />
                </Reveal>
                <Reveal as="p" level={1} className="mt-5">
                  <span className="flex flex-wrap gap-x-5 gap-y-1">
                    <LinkItem
                      link={{ label: 'Read the Case Study', href: `${e.caseStudy}?from=a` }}
                      className="font-display font-medium"
                    />
                    {e.links
                      .filter((l) => l.href !== e.caseStudy)
                      .map((l) => (
                        <LinkItem key={l.label} link={l} arrow={l === e.links.find((link) => link.href !== null)} />
                      ))}
                  </span>
                </Reveal>
              </article>
            ))}
          </div>
        </Area>

        {/* Smaller work. Each row opens to a sentence or two; the heading holds the left column on wide screens. */}
        <Area aria-labelledby="also-title" effect="nudge" gap={25} className="mt-24 grid gap-6 md:mt-32 lg:grid-cols-12 lg:gap-12">
          <Reveal as="h2" level={0} className={`${H2} text-2xl sm:text-3xl lg:col-span-3`}>
            <span id="also-title">Also</span>
          </Reveal>
          <ul className="border-t border-ink/15 lg:col-span-8 lg:col-start-5">
            {also.map((a) => {
              // "Role, Org, 2025" -> text "Role, Org" and year "2025"
              const [, text, year] = a.text.match(/^(.*), ([\d–]+)$/) ?? [null, a.text, '']
              return (
                <li key={a.text} className="border-b border-ink/15">
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-baseline gap-3 py-3.5 [&::-webkit-details-marker]:hidden">
                      <ChevronRight
                        size={14}
                        aria-hidden="true"
                        className="shrink-0 translate-y-0.5 transition-transform duration-200 ease-out group-open:rotate-90 motion-reduce:transition-none"
                      />
                      <Reveal as="span" level={2} className="flex-1">
                        {text}
                      </Reveal>
                      <Reveal as="span" level={2} className={`${META} shrink-0 tabular-nums`}>
                        {year}
                      </Reveal>
                    </summary>
                    <div className="details-body max-w-prose pb-5 pl-[26px] leading-relaxed text-neutral-700">
                      <p>{a.detail}</p>
                      {a.href && (
                        <a href={a.href} className="mt-2 inline-block">
                          {a.href.includes('github.com') ? 'Repo' : 'Live Site'}
                        </a>
                      )}
                    </div>
                  </details>
                </li>
              )
            })}
          </ul>
        </Area>
      </main>

      {/* How it was made, then contact. The email is the last big thing on the page. No motion here. */}
      <footer className="mx-auto mt-24 max-w-6xl px-5 pb-10 sm:px-8 md:mt-32">
        <div className="grid gap-12 border-t border-ink pt-8 md:grid-cols-12 md:gap-8">
          <section aria-labelledby="ai-title" className="md:col-span-5">
            <h2 id="ai-title" className="font-display text-lg font-medium">
              {aiNote.title}
            </h2>
            <div className="mt-3 space-y-3 text-neutral-700">
              {aiNote.paragraphs.map((p) => (
                <p key={p} className="leading-relaxed">
                  <Txt text={p} />
                </p>
              ))}
            </div>
          </section>
          <section aria-labelledby="contact-title" className="min-w-0 md:col-span-6 md:col-start-7 lg:mt-16">
            <h2 id="contact-title" className={META}>
              Contact
            </h2>
            <p className={`${H2} mt-2 text-3xl sm:text-5xl`}>
              <a href={`mailto:${person.email}`} className="no-underline hover:underline">
                {person.email}
              </a>
            </p>
            <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
              {profiles.map((l) => (
                <LinkItem key={l.label} link={l} />
              ))}
            </p>
            <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
              {repos.map((l) => (
                <LinkItem key={l.label} link={l} />
              ))}
            </p>
          </section>
        </div>
        <p className={`${META} mt-14 flex flex-wrap items-baseline gap-x-3`}>
          <span>Build Log</span>
          {/* py-1 makes each link a 24px-tall touch target (WCAG 2.5.8). */}
          {buildLog.map((l) => (
            <LinkItem key={l.label} link={l} className="inline-block py-1" />
          ))}
        </p>
      </footer>
    </div>
  )
}
