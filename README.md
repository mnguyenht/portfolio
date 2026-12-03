# Minh Nguyen · Portfolio

Two layouts of the same portfolio, built for the IS117 Build step: **A, Proof First** at `/a/` and **B, Work Index** at `/b/`. Same content, different order and look. Both link to shared case-study pages under `/case/`.

Vite + React + TypeScript + Tailwind, built as static pages for GitHub Pages (base path `/portfolio/`).

```bash
npm install
npm run dev     # local preview
npm run build   # static site in dist/
```

- All copy lives in `src/content.ts`. Text in `[Add: …]` or `[Confirm: …]` is a placeholder, highlighted on the page.
- Drop the one-page résumé at `public/resume.pdf`.
- Screenshots go in `public/shots/<id>.png`; then set that entry's `thumb` in `src/content.ts`.
