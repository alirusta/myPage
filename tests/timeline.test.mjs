// Renders the Experience timeline in both languages.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

test('timeline renders education entries in EN and DE', async () => {
  const server = await createServer({
    root: resolve(import.meta.dirname, '..'),
    configFile: false,
    logLevel: 'error',
    server: { middlewareMode: true, ws: false },
    appType: 'custom',
    optimizeDeps: { noDiscovery: true },
  })
  try {
    const { default: Timeline } = await server.ssrLoadModule(
      '/src/components/Timeline.jsx',
    )
    const { content } = await server.ssrLoadModule('/src/data/content.js')
    for (const [lang, label] of [
      ['en', 'Education'],
      ['de', 'Weiterbildung'],
    ]) {
      const html = renderToStaticMarkup(
        createElement(Timeline, {
          heading: null,
          entries: content[lang].experience.entries,
        }),
      )
      const items = html.match(/<li\b[\s\S]*?<\/li>/g) ?? []
      assert.equal(items.length, 7, lang)
      assert.match(items[0], /mycareerNow GmbH/)
      assert.match(items[4], /DCI – Digital Career Institute/)
      assert.match(items[6], /MEGALAB Bildkommunikation AG/)
      for (const i of [0, 4]) {
        assert.ok(items[i].includes('>' + label + '</p>'), lang)
        assert.match(items[i], /hollow/)
      }
      assert.match(items[0], /04\/2026 – 09\/2026/)
      assert.match(items[4], /06\/2022 – 08\/2023/)
      assert.equal(
        items.filter((item) => item.includes('>' + label + '</p>')).length,
        2,
      )
    }
  } finally {
    await server.close()
  }
})
