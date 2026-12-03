import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Each page is its own HTML file, so GitHub Pages serves real URLs (no SPA 404 trick).
// Source: https://vite.dev/guide/build.html#multi-page-app
const pages = ['index', 'a/index', 'b/index', 'case/tshirt/index', 'case/group/index', 'case/client/index']

export default defineConfig({
  // GitHub Pages serves the repo mnguyenht/portfolio at /portfolio/.
  base: '/portfolio/',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      input: Object.fromEntries(pages.map((p) => [p, resolve(import.meta.dirname, `${p}.html`)])),
    },
  },
})
