// SEO tags written straight into each page's HTML, plus robots.txt and
// sitemap.xml. Used by the seo() plugin in vite.config.js. The domain comes
// from SITE_URL in src/data/site.js.
import {
  GITHUB_URL,
  LINKEDIN_URL,
  SITE_URL,
  X_HANDLE,
} from '../src/data/site.js'
import { metaByPage } from '../src/data/meta.js'

const base = SITE_URL.replace(/\/$/, '')

// page key -> path on the site (Cloudflare Workers serves without .html)
const paths = {
  home: '/',
  impressum: '/impressum',
  datenschutz: '/datenschutz',
  credentials: '/credentials',
}

const esc = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const imageAlt = 'Ali Rusta Hajiagha, web developer, next to a curly-brace logo'
const profiles = [
  LINKEDIN_URL,
  GITHUB_URL,
  X_HANDLE && 'https://x.com/' + X_HANDLE,
].filter(Boolean)

export function seoTags(page) {
  const { title, description } = metaByPage[page].en
  const url = base + paths[page]
  const image = base + '/og-image.png'
  const tags = [
    { tag: 'link', attrs: { rel: 'canonical', href: url } },
    // No hreflang: both languages share one URL (toggle), so there is no alternate page
    { tag: 'meta', attrs: { name: 'theme-color', content: '#0d0f13' } },
    { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
    {
      tag: 'meta',
      attrs: { property: 'og:site_name', content: 'Ali Rusta' },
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
    { tag: 'meta', attrs: { property: 'og:image:type', content: 'image/png' } },
    { tag: 'meta', attrs: { property: 'og:image:alt', content: imageAlt } },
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
    { tag: 'meta', attrs: { name: 'twitter:image:alt', content: imageAlt } },
    ...(X_HANDLE
      ? ['twitter:site', 'twitter:creator'].map((name) => ({
          tag: 'meta',
          attrs: { name, content: '@' + X_HANDLE },
        }))
      : []),
  ].map((t) => ({ ...t, injectTo: 'head' }))

  if (page === 'home') {
    const person = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Ali Rusta',
      alternateName: 'Ali Rusta Hajiagha',
      url: base + '/',
      jobTitle: 'Fullstack Developer',
      description,
      image,
      email: 'mailto:alirusta.dev@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bonn',
        addressCountry: 'DE',
      },
      knowsAbout: [
        'TypeScript',
        'React',
        'Next.js',
        'Node.js',
        'PostgreSQL',
        'Agentic coding',
        'Scrum',
        'UI design',
      ],
      sameAs: profiles,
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
