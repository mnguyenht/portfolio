import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { CaseStudyPage } from './CaseStudyPage.tsx'
import { ProofFirst } from './ProofFirst.tsx'
import { WorkIndex } from './WorkIndex.tsx'
import { person } from './content.ts'

// ponytail: every HTML page loads this one entry; <body data-page> picks what to render.
export function Chooser() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-6 px-6">
      <h1 className="text-5xl font-bold tracking-tight">{person.name}</h1>
      <p className="text-lg">Two versions of this portfolio, same content, different order and look.</p>
      <a className="text-2xl font-bold" href={`${import.meta.env.BASE_URL}a/`}>
        Layout A: Proof First
      </a>
      <a className="text-2xl font-bold" href={`${import.meta.env.BASE_URL}b/`}>
        Layout B: Work Index
      </a>
    </main>
  )
}

const page = document.body.dataset.page
const view =
  page === 'a' ? <ProofFirst /> : page === 'b' ? <WorkIndex /> : page === 'case' ? <CaseStudyPage /> : <Chooser />

createRoot(document.getElementById('root')!).render(<StrictMode>{view}</StrictMode>)
