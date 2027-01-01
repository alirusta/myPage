// Smoke tests for the built site: run 'npm run build' first.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { isAbsolute, join, relative, resolve } from 'node:path'

const dist = resolve(import.meta.dirname, '../dist')

function isFile(path) {
  return statSync(path, { throwIfNoEntry: false })?.isFile() ?? false
}

// Parse attributes of the given tags into objects.
function tags(html, name) {
  return [
    ...html.matchAll(
      new RegExp('<(' + name + ')\\b((?:"[^"]*"|\'[^\']*\'|[^>"\'])*)>', 'gi'),
    ),
  ].map((tag) =>
    Object.fromEntries(
      [
        ...tag[2].matchAll(
          /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g,
        ),
      ].map((m) => [m[1].toLowerCase(), m[2] ?? m[3] ?? m[4] ?? '']),
    ),
  )
}

// Map an internal URL to its built file, including Cloudflare's clean URLs.
function resolves(page, link) {
  const path = link.replaceAll('&amp;', '&').split(/[?#]/)[0]
  if (!path) return true
  const { pathname } = new URL(path, 'https://local.test/' + page)
  const file = join(dist, decodeURIComponent(pathname))
  // Stay inside dist (relative() works with \ on Windows too)
  const rel = relative(dist, file)
  if (rel.startsWith('..') || isAbsolute(rel)) return false
  return (
    isFile(file) ||
    isFile(join(file, 'index.html')) ||
    (!pathname.endsWith('/') && isFile(file + '.html'))
  )
}

for (const name of ['index', 'credentials', 'impressum', 'datenschutz']) {
  const page = name + '.html'

  test(page, async (t) => {
    assert.ok(
      isFile(join(dist, page)),
      page + ': missing from dist (run npm run build first)',
    )
    const html = readFileSync(join(dist, page), 'utf8')

    await t.test('title and meta tags', () => {
      assert.ok(
        html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1].trim(),
        page + ': missing or empty <title>',
      )
      const meta = tags(html, 'meta')
      assert.ok(
        meta.find((m) => m.name === 'description')?.content?.trim(),
        page + ': missing or empty meta description',
      )
      assert.ok(
        meta.find((m) => m.property === 'og:image')?.content?.trim(),
        page + ': missing or empty meta og:image',
      )
    })

    await t.test('favicons', () => {
      const links = tags(html, 'link')
      const favicon = links.filter(
        (l) =>
          l.rel === 'icon' && l.href?.split(/[?#]/)[0].endsWith('favicon.ico'),
      )
      const apple = links.filter((l) =>
        l.rel?.split(/\s+/).includes('apple-touch-icon'),
      )
      for (const [label, found] of [
        ['favicon.ico', favicon],
        ['apple-touch-icon', apple],
      ]) {
        assert.ok(found.length, page + ': missing ' + label + ' link')
        for (const { href } of found) {
          assert.ok(
            href && resolves(page, href),
            page + ': ' + label + ' does not resolve: ' + href,
          )
        }
      }
    })

    await t.test('internal links and assets', () => {
      const broken = []
      for (const attrs of tags(html, '[a-z][\\w-]*')) {
        for (const attr of ['href', 'src']) {
          const link = attrs[attr]?.replaceAll('&amp;', '&').trim()
          if (link === undefined) continue
          if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(link)) continue
          if (!resolves(page, link))
            broken.push(page + ': broken ' + attr + '="' + link + '"')
        }
      }
      assert.deepEqual(broken, [], '\n' + broken.join('\n'))
    })

    await t.test('no favicon.svg', () => {
      assert.ok(
        !html.includes('favicon.svg'),
        page + ': still references favicon.svg',
      )
    })
  })
}

test('404.html', () => {
  assert.ok(isFile(join(dist, '404.html')), '404.html: missing from dist')
  const html = readFileSync(join(dist, '404.html'), 'utf8')
  assert.match(html, /<h1[^>]*>.*404.*<\/h1>/, '404.html: not prerendered')
})

test('_headers', () => {
  assert.equal(
    readFileSync(join(dist, '_headers'), 'utf8'),
    readFileSync(resolve(dist, '../public/_headers'), 'utf8'),
  )
})
