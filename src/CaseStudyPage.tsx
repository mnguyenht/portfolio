import { caseHeadings, caseStudies } from './content.ts'
import { LinkItem, SiteFooter, SiteHeader, Status, Txt } from './ui.tsx'

// Shared by both layouts. ?from=a|b sends "back" to the layout the reader came from.
export function CaseStudyPage() {
  const cs = caseStudies.find((c) => c.slug === document.body.dataset.case)!
  const home = new URLSearchParams(location.search).get('from') === 'a' ? 'a/' : 'b/'

  return (
    <>
      <SiteHeader home={home} />
      <main className="mx-auto max-w-3xl px-6 py-12">
        <LinkItem link={{ label: 'Back to Work', href: home }} className="text-sm" />
        <h1 className="mt-6 text-3xl font-bold tracking-tight md:text-5xl">{cs.title}</h1>
        <p className="mt-3 text-sm">
          <Status status={cs.status} />
        </p>
        <p className="mt-4 text-xl">
          <Txt text={cs.summary} />
        </p>
        {caseHeadings.map((heading, i) => (
          <section key={heading} className="mt-10 border-t border-rule pt-6">
            <h2 className="text-2xl font-bold">{heading}</h2>
            {i < cs.sections.length ? (
              cs.sections[i].map((p) => (
                <p key={p} className="mt-3">
                  <Txt text={p} />
                </p>
              ))
            ) : (
              <ul className="mt-3 space-y-2">
                {cs.links.map((l, j) => (
                  <li key={l.label}>
                    <LinkItem link={l} className={j === 0 ? 'font-bold text-klein' : undefined} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </main>
      <SiteFooter />
    </>
  )
}
