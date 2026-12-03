import { aiNote, buildLog, person, profiles, repos, useItYourself } from './content.ts'
import type { Link, Status as StatusName } from './content.ts'

// Internal paths in content.ts are relative ('case/tshirt/'), so they need the site base (/portfolio/).
function url(href: string) {
  return /^(https?:|mailto:)/.test(href) ? href : import.meta.env.BASE_URL + href
}

/** Renders copy, highlighting any [Add: …] / [Confirm: …] placeholder inside it. */
export function Txt({ text }: { text: string }) {
  // split() with a capture group puts the placeholders at the odd indexes.
  const parts = text.split(/(\[(?:Add|Confirm):[^\]]*\])/)
  return <>{parts.map((part, i) => (i % 2 ? <mark key={i} className="placeholder">{part}</mark> : part))}</>
}

export function LinkItem({ link, className }: { link: Link; className?: string }) {
  if (link.href === null) return <span className="placeholder">{link.label} (to add)</span>
  return (
    <a className={className} href={url(link.href)}>
      {link.label}
    </a>
  )
}

// Plain semantic colors, never the accent.
const dot: Record<StatusName, string> = { Finished: '#16a34a', 'In progress': '#d97706', Planned: '#9ca3af' }

export function Status({ status }: { status: StatusName }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span aria-hidden="true" className="size-2 rounded-full" style={{ background: dot[status] }} />
      {status}
    </span>
  )
}

export function Thumb({ src, title, className = '' }: { src: string | null; title: string; className?: string }) {
  if (src) return <img src={url(src)} alt={`${title} screenshot`} loading="lazy" className={`object-cover ${className}`} />
  return (
    <div
      role="img"
      aria-label={`${title} screenshot to add`}
      className={`flex items-center justify-center border border-dashed border-neutral-400 bg-neutral-100 text-xs text-neutral-500 ${className}`}
    >
      Screenshot to add
    </div>
  )
}

export function SiteHeader({ home }: { home: string }) {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6">
        <a href={url(home)} className="py-3 font-bold no-underline">
          {person.name.replace(/\.$/, '')}
        </a>
        <nav aria-label="Profiles">
          <ul className="flex gap-5 text-sm">
            {profiles.map((p) => (
              <li key={p.label}>
                <LinkItem link={p} className="inline-block py-3" />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-12 md:grid-cols-3">
        <h2 className="text-2xl font-bold">Contact</h2>
        <ul className="space-y-1">
          <li>
            <a href={`mailto:${person.email}`}>{person.email}</a>
          </li>
          {profiles.map((p) => (
            <li key={p.label}>
              <LinkItem link={p} />
            </li>
          ))}
        </ul>
        <ul className="space-y-1">
          {repos.map((r) => (
            <li key={r.label}>
              <LinkItem link={r} />
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto flex max-w-6xl flex-wrap gap-x-3 px-6 pb-8 text-xs text-neutral-500">
        <span>Build Log</span>
        {buildLog.map((l) => (
          <LinkItem key={l.label} link={l} />
        ))}
      </p>
    </footer>
  )
}

/** Paragraphs only; each layout places the title its own way. */
export function AiNote() {
  return (
    <div className="space-y-3">
      {aiNote.paragraphs.map((p) => (
        <p key={p}>
          <Txt text={p} />
        </p>
      ))}
    </div>
  )
}

export function UseItYourself() {
  return (
    // min-w-0 lets the code blocks scroll inside a grid column instead of widening the page.
    <div className="min-w-0 space-y-3">
      <h3 className="font-bold">{useItYourself.title}</h3>
      <p>{useItYourself.body}</p>
      {[useItYourself.command, useItYourself.prompt].map((code) => (
        <pre key={code} className="overflow-x-auto bg-neutral-100 p-3 text-sm">
          <code className="font-mono">{code}</code>
        </pre>
      ))}
    </div>
  )
}
