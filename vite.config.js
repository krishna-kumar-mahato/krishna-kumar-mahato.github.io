import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],

  // ── GITHUB PAGES BASE PATH ──────────────────────────────────────────────
  // USER SITE  (repo named "<username>.github.io", URL https://<username>.github.io):
  base: '/',
  // PROJECT SITE (repo named e.g. "portfolio", URL https://<username>.github.io/portfolio/):
  // base: '/portfolio/',
  // ────────────────────────────────────────────────────────────────────────
})
