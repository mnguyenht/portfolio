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
  /** Image or .mp4 clip under public/, e.g. 'shots/cchanoia.webp'. A clip needs a poster of the
   *  same name in .webp. null = placeholder box. */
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
  { label: '#4 Rework', href: 'https://github.com/mnguyenht/portfolio/issues/4' },
]

// Selected Work, newest and most relevant first (plan: "What goes on the site").
export const work: Entry[] = [
  {
    id: 'cchanoia',
    title: 'CorporateConnections Hà Nội A',
    date: 'Jun–Aug 2026',
    label: 'Client',
    status: 'Finished',
    line: 'A live bilingual website for the CorporateConnections Hà Nội A chapter, built on Sanity CMS and Zoho CRM and approved by both client teams.',
    // The site is live and finished; its case study is still planned, so neither layout links
    // to case/client/ until it's written (peer issue #9).
    links: [{ label: 'Live site', href: 'https://www.cchanoia.com/' }],
    // Captured from the live English page, 3 Dec 2026, 1440×900 viewport.
    thumb: 'shots/cchanoia.webp',
  },
  {
    id: 'bld-package',
    title: 'bld-package',
    date: 'Jun–Sep 2026',
    label: 'Open source',
    status: 'Finished',
    line: '24 Claude Code skills that take an app from plan to deploy: planning, design, optimization, security and deployment. Open source, for other builders to install.',
    links: [{ label: 'Repo', href: 'https://github.com/mnguyenht/bld-package' }],
    // Screen recording of the skills in Claude Code, 3 Dec 2026.
    // Try: the GIF. Back to the video: 'shots/bld-package.mp4'.
    thumb: 'shots/bld-package.gif',
  },
  {
    id: 'pushup',
    title: 'Pushup Enforcer',
    date: 'May 2026',
    label: 'Course project',
    status: 'Finished',
    line: 'Miss your daily push-ups and it emails your peers about it. It counts reps on camera with YOLO26, writes the message with an LLM through OpenRouter and runs the daily check on Firebase.',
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
    line: 'A white T-shirt store built around one budget shopper. It has accounts and a checkout with a review step, and its browser tests check what happens when no size is picked.',
    links: [
      { label: 'Live store', href: 'https://standard-issue-is117.vercel.app' },
      { label: 'Repo', href: 'https://github.com/mnguyenht/is117-brand-assignment' },
      { label: 'Case study', href: 'case/tshirt/' },
    ],
    caseStudy: 'case/tshirt/',
    // Captured from the live store's first screen, 6 Dec 2026, 1440×900 viewport.
    thumb: 'shots/standard-issue.webp',
  },
  {
    id: 'linkup',
    title: 'LinkUp',
    date: 'May 2026',
    label: 'Competition',
    status: 'Finished',
    // From the résumé (Oct 2026).
    line: 'An Android app that shows college students who’s free so they can set up a quick meetup. Built in Expo and MapLibre with a teammate for the Silicon Valley School of Design competition, with privacy options and trust and safety processes for students.',
    links: [
      {
        label: 'Submission video',
        href: 'https://drive.google.com/file/d/1mnC1yCjYFKKtYtU4N2Fh4lmu0Wa_6D2v/view',
      },
    ],
    // Phone screen recording of the app, 3 Dec 2026.
    // Try: the GIF. Back to the video: 'shots/linkup.mp4'.
    thumb: 'shots/linkup.gif',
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
      { label: 'Current version', href: 'https://jivexperimenters.github.io/group-business/app/b.html' },
      { label: 'Case study', href: 'case/group/' },
    ],
    caseStudy: 'case/group/',
    // Captured from the live quote app's first screen, 6 Dec 2026, 1440×900 viewport.
    thumb: 'shots/clubthread.webp',
  },
]

// One line each, newest first. `detail` is the one or two sentences shown when the row opens
// (layout A); every detail is taken from the résumé (Oct 2026).
export const also: { text: string; href?: string; detail: string }[] = [
  {
    text: 'React developer intern, Fabbi (paid), 2025',
    detail:
      'A paid front-end internship at Fabbi Software, an outsourcing firm that builds software for international companies. Professional developers mentored me while I built React apps with shadcn/ui and shipped them on Vercel.',
  },
  {
    text: 'ProdSystems, 2025',
    href: 'https://prodsystems.vercel.app/',
    detail:
      'A small set of distraction-free productivity tools, built with React, Tailwind and shadcn/ui, with drag and drop from dnd-kit and forms from React Hook Form. Hosted on Vercel.',
  },
  {
    text: 'Directing and editing for Tapyoca Tuesdays and Blazio Sports, 2023–2025',
    detail:
      'At Tapyoca Tuesdays I was assistant audio/visual director: I designed the program visuals in Adobe and Figma and ran the live show in OBS. For Blazio Sports I directed and edited recap videos for Holy Trinity High School, one on a $500 budget.',
  },
  {
    text: 'Beta-testing and marketing intern, EUP, 2024',
    detail:
      'EUP makes language test-prep apps. I reported UX problems before releases, wrote push notification copy, chose Google Ads keywords and tracked installs in Play Console and Firebase.',
  },
  {
    text: 'Ascent, 2023–2024',
    href: 'https://github.com/mnguyenht/Ascent',
    detail:
      'A cross-platform music app, designed in Figma and built with React Native and Tailwind. Supabase stores the tracks and the user data.',
  },
]

// Layout A's featured case study, pitched like an FDE: problem, constraints, build, result.
export const featured = {
  entryId: 'cchanoia',
  // Layout A's big title; the chapter name stays in the fields below.
  headline: 'CorporateConnections',
  // From the résumé (Sep 2026). Each line is something the résumé states.
  problem:
    'CorporateConnections, an international networking organization for C-suite leaders, needed a landing page for its Hà Nội A chapter that staff could run without a developer.',
  constraints:
    'Two teams had to approve it: the chapter’s local staff and the international marketing team. It had to work in two languages, and every asset needed copyright clearance.',
  built:
    'A bilingual Next.js site, built with Claude Code and connected to Sanity CMS and Zoho CRM. I also worked with both teams to clear copyright on the assets.',
  result: 'Both teams approved it. It is live at cchanoia.com and featured on the organization’s official website and social media.',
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
    'I planned this site from my career research and chose its reader and its promise.',
    'Claude Code drafted the plan, this copy and the code, and ran the automated checks.',
    'I chose layout A, then directed each design pass: the opening’s looks, the motion and what each section holds. I checked each pass in my browser and sent back what to change.',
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
        'A modernist hero after Müller-Brockmann against a postmodernist hero after Weingart, with identical copy. I chose the postmodernist one and themed it as package labeling. My reason: “It’s about having the theming of everything consistent.”',
      ],
      // From the learning record in is117-brand-assignment (LEARNING.md): the student's own choices and words.
      [
        'I chose the shopper, the direction and the package-labeling theme, and wrote the promise: “A white T-shirt is a white T-shirt. But it’ll be a good white T-shirt.” I also made a 3D Spline scene of the shirt, which I later cut because its controls broke and it lagged.',
        'Claude Code and Codex wrote the code from those decisions.',
      ],
      [
        'Claude Code wrote the store and its browser tests; Codex wrote some store pages from Claude’s specs. I read the negative test and explained it back: with no size picked, nothing goes in the bag and the page says “Please pick a shirt size.”',
        'After each round I tried the store in my browser and sent back what to change, such as dropping the 3D shirt and giving each page its own composition.',
      ],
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
        // From my merged PRs (#1, #5, #10) and issues (#6 to #8, #15) in the shared repo, 3 Dec 2026.
        'Shipped so far: the club merch research (three printers, their positions and our personas) and the docs site (PR #1), plus source and trace checks on our research (issues #6 to #8). Planned: the quote form and the itemized estimate layout, drafted in issue #15.',
      ],
      ['[Add: how AI helped and what you checked]'],
      ['[Add: one piece of feedback and what it changed]'],
    ],
    links: [
      { label: 'Shared repo', href: 'https://github.com/JivExperimenters/group-business' },
      { label: 'Current version', href: 'https://jivexperimenters.github.io/group-business/app/b.html' },
      { label: 'PR #1 I authored: research and docs site', href: 'https://github.com/JivExperimenters/group-business/pull/1' },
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

// Layout B only. Short facts shown under each work entry, taken from the résumé (Oct 2026).
// Entries with no résumé facts (standard-issue, clubthread) are left out on purpose.
export const workFacts: Record<string, string[]> = {
  cchanoia: [
    'Featured on the organization’s official social media and website.',
    'Bilingual Next.js site built with Claude Code, with Zoho CRM and Sanity CMS so staff can run it without a developer.',
    'Coordinated local staff and the international marketing team to clear copyright on assets; both teams approved.',
  ],
  'bld-package': [
    'An open-source Claude Code agent toolkit for web applications.',
    'Built over the summer as self-directed study.',
  ],
  pushup: [
    'Missing the daily push-up quota emails your peers an AI-written message about you.',
    'Counts reps in real time with YOLO26’s AIGym; messages come from OpenRouter, and Firebase scheduled tasks run the daily checks and email.',
    'A course final project with a spec sheet and demo video; earned full marks.',
  ],
  linkup: [
    'Android app built with Expo and MapLibre using Claude Code.',
    'Started with Native Base components, then redesigned with the team’s brand system.',
    'Trust and safety processes, college integration and oversight systems, and privacy options for students.',
  ],
}

// Layout B only. From the résumé's Skills line (Oct 2026).
export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['HTML', 'CSS', 'JavaScript', 'Python', 'TypeScript'] },
  { group: 'Design and Video', items: ['UX/UI design (Figma)', 'Film making and video editing (Adobe)'] },
  { group: 'Building', items: ['React and React Native with Tailwind', 'Claude Code'] },
  { group: 'People', items: ['Public speaking and pitching', 'Project directing', 'Time management', 'Mentorship and tutoring'] },
]

// Layout B only. From the résumé's Honors section (Oct 2026).
export const honors: { year: string; title: string; event: string }[] = [
  { year: '2023', title: 'Silver Medal', event: 'ICTM Regional Mathematics Contest, Illinois' },
  { year: '2023', title: 'Gold Medal, Individual Debate', event: 'Tournament of Champions, The World Scholar’s Cup, Yale' },
  { year: '2024', title: 'Semi-Finalist', event: 'NFTE 2024 Regional Youth Entrepreneurship Challenge' },
]
