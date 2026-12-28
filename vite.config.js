import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { projects } from './src/lib/site.js'

// The folder the site is served from: https://jasmithagar.github.io/portfolio/.
// Change it to '/' when the site moves to its own domain.
const base = '/portfolio/'

/**
 * GitHub Pages only serves files that exist, so each page gets its own copy of
 * index.html. Any other address gets 404.html, which opens the app too.
 */
function githubPagesRoutes() {
  let outDir
  return {
    name: 'github-pages-routes',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    writeBundle() {
      const index = join(outDir, 'index.html')
      mkdirSync(join(outDir, 'work'), { recursive: true })
      for (const { slug } of projects) {
        copyFileSync(index, join(outDir, 'work', `${slug}.html`))
      }
      copyFileSync(index, join(outDir, 'about.html'))
      copyFileSync(index, join(outDir, 'contact.html'))
      copyFileSync(index, join(outDir, '404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base,
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), tailwindcss(), githubPagesRoutes()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
