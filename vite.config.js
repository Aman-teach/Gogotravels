import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const SPA_ROUTES = [
  'taxi',
  'taxi/bir-billing-to-dharamshala',
  'taxi/kangra-airport-to-bir-billing',
  'taxi/delhi-to-bir-billing',
  'taxi/bir-billing-kaise-pahunche',
  'paragliding/bir-billing-price',
  'taxi/budget-bir-billing-trip',
  'trekking',
  'camping',
  'paragliding',
  'gallery',
  'plan-trip',
  'contact',
  'faq',
]

function githubPagesSpaPlugin() {
  return {
    name: 'github-pages-spa-routes',
    closeBundle() {
      const distDir = path.resolve(import.meta.dirname, 'dist')
      const indexHtmlPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexHtmlPath)) return

      const indexHtml = fs.readFileSync(indexHtmlPath, 'utf-8')

      // Fallback 404.html for any unknown sub-route on GitHub Pages
      fs.writeFileSync(path.join(distDir, '404.html'), indexHtml)

      // Pre-create <route>/index.html so every known route returns HTTP 200 OK
      for (const route of SPA_ROUTES) {
        const routeDir = path.join(distDir, route)
        fs.mkdirSync(routeDir, { recursive: true })
        fs.writeFileSync(path.join(routeDir, 'index.html'), indexHtml)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), githubPagesSpaPlugin()],
})
