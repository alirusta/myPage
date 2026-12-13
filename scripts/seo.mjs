// SEO tags written straight into each page's HTML, plus robots.txt and
// sitemap.xml. Used by the seo() plugin in vite.config.js. The domain comes
// from SITE_URL in src/data/site.js.
import { SITE_URL } from '../src/data/site.js'
import { metaByPage } from '../src/data/meta.js'

const base = SITE_URL.replace(/\/$/, '')

// page key -> path on the site (Cloudflare Pages serves without .html)
const paths = {
  home: '/',
  impressum: '/impressum',
  datenschutz: '/datenschutz',
  credentials: '/credentials',
}

const esc = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Placeholder role for the structured data, from the hero eyebrow
const jobTitle = 'Web developer'

export function seoTags(page) {
  const { title, description } = metaByPage[page].en
  const url = base + paths[page]
  const image = base + '/og-image.png'
  const tags = [
    { tag: 'link', attrs: { rel: 'canonical', href: url } },
    // Both languages share one URL for now, so all alternates point there
    ...['en', 'de', 'x-default'].map((lang) => ({
      tag: 'link',
      attrs: { rel: 'alternate', hreflang: lang, href: url },
    })),
    { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
    {
      tag: 'meta',
      attrs: { property: 'og:site_name', content: 'Ali Rusta Hajiagha' },
    },
    { tag: 'meta', attrs: { property: 'og:title', content: title } },
    {
      tag: 'meta',
      attrs: { property: 'og:description', content: description },
    },
    { tag: 'meta', attrs: { property: 'og:url', content: url } },
    { tag: 'meta', attrs: { property: 'og:image', content: image } },
    { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
    { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
    { tag: 'meta', attrs: { property: 'og:locale', content: 'en_US' } },
    {
      tag: 'meta',
      attrs: { property: 'og:locale:alternate', content: 'de_DE' },
    },
    {
      tag: 'meta',
      attrs: { name: 'twitter:card', content: 'summary_large_image' },
    },
    { tag: 'meta', attrs: { name: 'twitter:title', content: title } },
    {
      tag: 'meta',
      attrs: { name: 'twitter:description', content: description },
    },
    { tag: 'meta', attrs: { name: 'twitter:image', content: image } },
  ].map((t) => ({ ...t, injectTo: 'head' }))

  if (page === 'home') {
    const person = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Ali Rusta Hajiagha',
      url: base + '/',
      jobTitle, // placeholder, update with the real role
      image,
    }
    tags.push({
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      children: JSON.stringify(person).replace(/</g, '\\u003c'),
      injectTo: 'head',
    })
  }
  return tags
}

export function robotsTxt() {
  return 'User-agent: *\nAllow: /\n\nSitemap: ' + base + '/sitemap.xml\n'
}

export function sitemapXml() {
  const urls = Object.values(paths)
    .map((path) => '  <url><loc>' + esc(base + path) + '</loc></url>')
    .join('\n')
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls +
    '\n</urlset>\n'
  )
}
