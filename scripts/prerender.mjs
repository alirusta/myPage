// Runs after `vite build`: renders the legal pages with react-dom/server and
// writes the result into dist/impressum.html and dist/datenschutz.html, so
// they work without JavaScript and for crawlers. The client then hydrates it.
// The onepager is not prerendered.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const root = resolve(import.meta.dirname, '..')
const ssrDir = resolve(root, 'dist-ssr')

// Bundle the server entry (CSS modules map to the same class names as in the
// client build, the CSS itself is already in dist/ from the client build)
await build({
  root,
  configFile: false,
  logLevel: 'warn',
  plugins: [(await import('@vitejs/plugin-react')).default()],
  build: {
    ssr: 'src/legal.server.jsx',
    outDir: ssrDir,
    emptyOutDir: true,
    rolldownOptions: { output: { entryFileNames: 'legal.server.mjs' } },
  },
})

try {
  const { pages, render } = await import(
    pathToFileURL(resolve(ssrDir, 'legal.server.mjs')).href
  )
  for (const page of pages) {
    const file = resolve(root, 'dist', `${page}.html`)
    const html = await readFile(file, 'utf8')
    const empty = `<div id="root" data-page="${page}"></div>`
    if (!html.includes(empty)) throw new Error(`${page}.html: root not found`)
    await writeFile(
      file,
      html.replace(
        empty,
        `<div id="root" data-page="${page}">${render(page)}</div>`,
      ),
    )
    console.log(`prerendered dist/${page}.html`)
  }
} finally {
  await rm(ssrDir, { recursive: true, force: true })
}
