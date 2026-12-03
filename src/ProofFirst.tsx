import type { ReactNode } from 'react'
import { aiNote, also, featured, person, work } from './content.ts'
import type { Entry } from './content.ts'
import { AiNote, LinkItem, SiteFooter, SiteHeader, Status, Thumb, Txt, UseItYourself } from './ui.tsx'

// Layout A, "Proof first": Swiss modernist. One typeface, strict 12-column grid,
// black on white, Klein blue only on the main action.

function Section({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="border-t border-ink py-12 md:grid md:grid-cols-12 md:gap-6 md:py-16">
      <h2 className="mb-8 font-bold md:col-span-3 md:mb-0">
        <span className="block text-neutral-500">{n}</span>
        {title}
      </h2>
      <div className="md:col-span-9">{children}</div>
    </section>
  )
}

function Meta({ entry }: { entry: Entry }) {
  return (
    <p className="mt-2 flex flex-wrap gap-x-4 text-sm text-neutral-600">
      <span>{entry.date}</span>
      <span>{entry.label}</span>
      <Status status={entry.status} />
    </p>
  )
}

/** The entry's proof links, minus the case study (each layout links that its own way). */
function Proof({ entry }: { entry: Entry }) {
  return entry.links
    .filter((l) => l.href !== entry.caseStudy)
    .map((l) => <LinkItem key={l.label} link={l} />)
}

export function ProofFirst() {
  const lead = work.find((e) => e.id === featured.entryId)!
  const cases = work.filter((e) => e.caseStudy && e !== lead)
  const other = work.filter((e) => !e.caseStudy)
  const fields: [string, string][] = [
    ['Problem', featured.problem],
    ['Constraints', featured.constraints],
    ['What I Built', featured.built],
    ['Result', featured.result],
  ]

  return (
    <>
      <SiteHeader home="a/" />
      <main className="mx-auto max-w-6xl px-6">
        <section className="py-16 md:py-24">
          <h1 className="text-6xl font-bold tracking-tight md:text-8xl">{person.name}</h1>
          <p className="mt-6 max-w-3xl text-2xl">{person.intro}</p>
          <p className="mt-2 text-xl text-neutral-600">{person.promise}</p>
        </section>

        <Section n="01" title="Featured Case Study">
          <h3 className="text-3xl font-bold tracking-tight md:text-4xl">{lead.title}</h3>
          <Meta entry={lead} />
          <p className="mt-4 max-w-2xl text-lg">
            <Txt text={lead.line} />
          </p>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <dl className="grid gap-6 sm:grid-cols-2">
              {fields.map(([label, text]) => (
                <div key={label}>
                  <dt className="text-sm font-bold">{label}</dt>
                  <dd className="mt-1">
                    <Txt text={text} />
                  </dd>
                </div>
              ))}
            </dl>
            <Thumb src={lead.thumb} title={lead.title} className="aspect-video w-full" />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <LinkItem
              link={{ label: 'Read the Case Study', href: `${lead.caseStudy}?from=a` }}
              className="bg-klein px-6 py-3 font-bold text-white no-underline"
            />
            <Proof entry={lead} />
          </div>
        </Section>

        <Section n="02" title="Case Studies">
          <div className="grid gap-12 md:grid-cols-2">
            {cases.map((e) => (
              <article key={e.id}>
                <h3 className="text-2xl font-bold tracking-tight">{e.title}</h3>
                <Meta entry={e} />
                <p className="mt-3">
                  <Txt text={e.line} />
                </p>
                <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  <LinkItem link={{ label: 'Read the Case Study', href: `${e.caseStudy}?from=a` }} className="font-bold" />
                  <Proof entry={e} />
                </p>
              </article>
            ))}
          </div>
        </Section>

        <Section n="03" title="Other Work">
          <ul>
            {other.map((e) => (
              <li key={e.id} className="border-b border-rule py-6 first:pt-0 md:grid md:grid-cols-9 md:gap-6">
                <span className="text-sm text-neutral-600 md:col-span-2">{e.date}</span>
                <div className="md:col-span-7">
                  <h3 className="text-xl font-bold">{e.title}</h3>
                  <p className="text-sm text-neutral-600">{e.label}</p>
                  <p className="mt-2">
                    <Txt text={e.line} />
                  </p>
                  <p className="mt-2 flex flex-wrap gap-x-5">
                    <Proof entry={e} />
                  </p>
                  {e.id === 'bld-package' && (
                    <div className="mt-6">
                      <UseItYourself />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 font-bold">Also</h3>
          <ul className="mt-3 space-y-1">
            {also.map((a) => (
              <li key={a.text}>{a.href ? <a href={a.href}>{a.text}</a> : a.text}</li>
            ))}
          </ul>
        </Section>

        <Section n="04" title={aiNote.title}>
          <div className="max-w-2xl">
            <AiNote />
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
