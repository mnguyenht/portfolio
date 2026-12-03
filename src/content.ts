// Every word on the site lives here, so layouts A and B show identical content.
// Text inside [Add: ...] or [Confirm: ...] is a placeholder: the page highlights it
// so it is easy to find. A link with href: null renders as "to add" instead of a link.

export type Link = { label: string; href: string | null }

export type Status = 'Finished' | 'In progress' | 'Planned'

export type Entry = {
  id: string
  title: string
  date: string
  label: 'Client' | 'Open source' | 'Course project' | 'Course project, team' | 'Competition'
  status: Status
  /** One line: who it was for and what shipped. */
  line: string
  links: Link[]
  /** Path under the site base, e.g. 'case/tshirt/'. */
  caseStudy?: string
  /** Image under public/, e.g. 'shots/cchanoia.png'. null = placeholder box. */
  thumb: string | null
}

export const person = {
  name: 'Minh Nguyen.',
  intro: 'First-year CS student at NJIT aiming for forward deployed engineering.',
  promise: 'Building real software with real people in mind.',
  email: 'qn22@njit.edu',
}

// Header links on every page (plan story S4).
export const profiles: Link[] = [
  { label: 'GitHub', href: 'https://github.com/mnguyenht' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mnguyen-njit/' },
  // Drop the one-page PDF at public/resume.pdf.
  { label: 'Résumé', href: 'resume.pdf' },
]

export const repos: Link[] = [
  { label: 'T-shirt repo', href: 'https://github.com/mnguyenht/is117-brand-assignment' },
  { label: 'Group repo', href: 'https://github.com/JivExperimenters/group-business' },
  { label: 'This site’s repo', href: 'https://github.com/mnguyenht/portfolio' },
]

// GitHub issues recording who did what; linked quietly at the foot of every page.
export const buildLog: Link[] = [
  { label: '#1 Build', href: 'https://github.com/mnguyenht/portfolio/issues/1' },
  { label: '#2 Placeholders', href: 'https://github.com/mnguyenht/portfolio/issues/2' },
  { label: '#3 Layout Check', href: 'https://github.com/mnguyenht/portfolio/issues/3' },
]

// Selected Work, newest and most relevant first (plan: "What goes on the site").
export const work: Entry[] = [
  {
    id: 'cchanoia',
    title: 'CorporateConnections Hà Nội A',
    date: 'Jul 2026',
    label: 'Client',
    status: 'Finished',
    line: 'A live website for the CorporateConnections Hà Nội A chapter, built on Sanity CMS and Zoho CRM and approved by both client teams.',
    links: [
      { label: 'Live site', href: 'https://www.cchanoia.com/' },
      { label: 'Case study', href: 'case/client/' },
    ],
    caseStudy: 'case/client/',
    thumb: null,
  },
  {
    id: 'bld-package',
    title: 'bld-package',
    date: 'Jun–Sep 2026',
    label: 'Open source',
    status: 'Finished',
    line: 'Agent skills for every step of building an app, which other builders install into Claude Code.',
    links: [{ label: 'Repo', href: 'https://github.com/mnguyenht/bld-package' }],
    thumb: null,
  },
  {
    id: 'pushup',
    title: 'Pushup Enforcer',
    date: 'May 2026',
    label: 'Course project',
    status: 'Finished',
    line: 'Applied AI end to end: counts push-up reps in real time (YOLO26), writes its messages with an LLM (OpenRouter) and runs scheduled jobs (Firebase). [Add: who it was for]',
    links: [
      { label: 'Demo video', href: null },
      { label: 'Spec', href: null },
    ],
    thumb: null,
  },
  {
    id: 'standard-issue',
    title: 'Standard Issue',
    date: 'Oct–Nov 2026',
    label: 'Course project',
    status: 'Finished',
    line: 'A white T-shirt store for a budget shopper, with accounts, a checkout that has a review step, and browser tests that include a negative case.',
    links: [
      { label: 'Live store', href: 'https://standard-issue-is117.vercel.app' },
      { label: 'Repo', href: 'https://github.com/mnguyenht/is117-brand-assignment' },
      { label: 'Case study', href: 'case/tshirt/' },
    ],
    caseStudy: 'case/tshirt/',
    thumb: null,
  },
  {
    id: 'linkup',
    title: 'LinkUp',
    date: 'May 2026',
    label: 'Competition',
    status: 'Finished',
    line: 'Built with a teammate, with trust and safety and privacy designed in from the start. [Add: what LinkUp does and who it was for]',
    links: [
      {
        label: 'Submission video',
        href: 'https://drive.google.com/file/d/1mnC1yCjYFKKtYtU4N2Fh4lmu0Wa_6D2v/view',
      },
    ],
    thumb: null,
  },
  {
    id: 'clubthread',
    title: 'ClubThread Quotes',
    date: 'Nov–Dec 2026',
    label: 'Course project, team',
    status: 'In progress',
    line: 'A quote assistant for campus clubs ordering event shirts from a local print shop. Two-person team; my part is design, UX and QA.',
    links: [
      { label: 'Shared repo', href: 'https://github.com/JivExperimenters/group-business' },
      { label: 'Current version', href: 'https://jivexperimenters.github.io/group-business/' },
      { label: 'Case study', href: 'case/group/' },
    ],
    caseStudy: 'case/group/',
    thumb: null,
  },
]

// One line each, newest first.
export const also: { text: string; href?: string }[] = [
  { text: 'React developer intern, Fabbi (paid), 2025' },
  { text: 'ProdSystems, 2025', href: 'https://prodsystems.vercel.app/' },
  { text: 'Directing and editing for Tapyoca Tuesdays and Blazio Sports, 2023–2025' },
  { text: 'Beta-testing and marketing intern, EUP, 2024' },
  { text: 'Ascent, 2023–2024', href: 'https://github.com/mnguyenht/Ascent' },
]

// Layout A's featured case study, pitched like an FDE: problem, constraints, build, result.
export const featured = {
  entryId: 'cchanoia',
  problem: '[Add: what the chapter needed, in one or two sentences]',
  constraints:
    'Two client teams had to approve the work, and the site had to fit Sanity CMS and Zoho CRM. [Add: deadline or other limits]',
  built: '[Add: what you built, in your words]',
  result: 'Live at cchanoia.com. [Add: one result a reader can check]',
}

// Plan's honest-persuasion "Use it yourself" block (reciprocity).
export const useItYourself = {
  title: 'Use bld-package Yourself',
  body: 'Clone it, open Claude Code in the folder, and ask it to run the setup skill.',
  command: 'git clone https://github.com/mnguyenht/bld-package.git',
  prompt: 'read skills/bld-setup/SKILL.md and set BLD up',
}

export const aiNote = {
  title: 'How This Site Was Made',
  paragraphs: [
    'I planned this site from my career research and chose its reader, its promise and the work-index layout.',
    'Claude Code drafted the plan and this copy. Codex wrote the code from Claude’s specs, and Claude reviewed each change.',
    '[Add: what you built or checked yourself, in your words]',
  ],
}

// Case studies use the same six headings (plan story S3).
export const caseHeadings = [
  "Who it's for",
  'Options compared',
  'What I built',
  'AI use and what I checked',
  'Feedback that changed it',
  'Links',
] as const

export type CaseStudy = {
  slug: 'tshirt' | 'group' | 'client'
  title: string
  status: Status
  summary: string
  /** One array of paragraphs per heading in caseHeadings, same order. Links go in `links`. */
  sections: [string[], string[], string[], string[], string[]]
  links: Link[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'tshirt',
    title: 'Standard Issue',
    status: 'Finished',
    summary: 'A white T-shirt store for IS117, built around one budget shopper.',
    sections: [
      [
        'Alex, a budget shopper who wants a reliable, cheap, plain white T-shirt. Alex is a persona I chose because it was closest to how I buy one; it is an assumption, not research.',
      ],
      [
        'A modernist hero after Müller-Brockmann against a postmodernist hero after Weingart, with identical copy. I chose the postmodernist one and themed it as package labeling. [Add: your reason, in a sentence]',
      ],
      ['[Add: what you built yourself]'],
      ['[Add: how AI helped and what you checked, e.g. the tests you read and the browser checks you ran]'],
      [
        'My first impression of a draft was "very condescending and too many elements", so the copy was cut and the layout simplified. A peer issue led me to drop the demo price from $28 to $15.',
      ],
    ],
    links: [
      { label: 'Live store', href: 'https://standard-issue-is117.vercel.app' },
      { label: 'Repo', href: 'https://github.com/mnguyenht/is117-brand-assignment' },
      { label: 'Issue #1: first branded storefront', href: 'https://github.com/mnguyenht/is117-brand-assignment/issues/1' },
      { label: 'PR #3: the merged storefront', href: 'https://github.com/mnguyenht/is117-brand-assignment/pull/3' },
      { label: 'Peer issue #4: the price change', href: 'https://github.com/mnguyenht/is117-tshirt-research/issues/4' },
    ],
  },
  {
    slug: 'group',
    title: 'ClubThread Quotes',
    status: 'In progress',
    summary: 'A quote assistant for campus clubs ordering event shirts, built by a team of two.',
    sections: [
      [
        'Devon, a club treasurer who needs an itemized shirt estimate a budget board can approve, and Elena, a print shop coordinator who checks whether a date is feasible. Both are untested personas.',
      ],
      [
        'A transparent quote assistant for clubs (chosen) against an open fundraising merch store, which needed payment splitting and multi-week campaigns that miss event deadlines.',
      ],
      [
        'Team: Jivitesh Duddu (@JivExperimenters) on development and architecture, and me, Minh Nguyen (@mnguyenht), on design, UX and QA.',
        'My part: the Bonfire audit, the five-field quote form and the itemized demo-estimate receipt layout, and the 15-second classmate check. [Confirm: which of these shipped]',
      ],
      ['[Add: how AI helped and what you checked]'],
      ['[Add: one piece of feedback and what it changed]'],
    ],
    links: [
      { label: 'Shared repo', href: 'https://github.com/JivExperimenters/group-business' },
      { label: 'Current version', href: 'https://jivexperimenters.github.io/group-business/' },
      { label: 'A commit or PR I authored', href: null },
    ],
  },
  {
    slug: 'client',
    title: 'CorporateConnections Hà Nội A',
    status: 'Planned',
    summary:
      'A live website for a client with two teams. The client’s code is private, so this page will show screenshots and a data-flow diagram.',
    sections: [
      ['[Add: who the chapter is and what they needed]'],
      ['[Add: the options you compared]'],
      ['Built on Sanity CMS and Zoho CRM. [Add: what you built]'],
      ['[Add: how AI helped and what you checked]'],
      ['[Add: what the two teams asked to change]'],
    ],
    links: [{ label: 'Live site', href: 'https://www.cchanoia.com/' }],
  },
]
