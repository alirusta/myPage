import { basename, resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { robotsTxt, seoTags, sitemapXml } from './scripts/seo.mjs'
import { LANGUAGE_STORAGE_KEY, metaByPage } from './src/data/meta.js'

// Runs in the page before anything else: if a language is saved, set
// <html lang>, the title and the meta description right away, so the tab
// doesn't show the English title while the app is still loading.
// LanguageProvider keeps them in sync after that.
// `prerendered` is the language the HTML was prerendered in (legal pages) or
// null. If the saved language differs, the page stays hidden (class
// lang-pending, see global.css) until the app has hydrated and switched, so
// the prerendered text never flashes. The timeout is a safety net in case
// the script bundle doesn't load.
function applySavedLanguage(key, meta, prerendered) {
  try {
    const lang = window.localStorage.getItem(key)
    // own keys only: a stored "constructor" or "__proto__" must not match
    if (!Object.hasOwn(meta, lang)) return
    const text = meta[lang]
    if (prerendered && lang !== prerendered) {
      const root = document.documentElement
      root.classList.add('lang-pending')
      setTimeout(() => root.classList.remove('lang-pending'), 3000)
    }
    document.documentElement.lang = lang
    document.title = text.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', text.description)
  } catch {
    // localStorage blocked: the app sets everything once it starts
  }
}

// HTML file -> key in metaByPage (index.html is the onepager)
const pageOf = (file) => {
  const name = basename(file, '.html')
  return name === 'index' ? 'home' : name
}

// Adds the SEO tags (canonical, hreflang, Open Graph, JSON-LD) to each page
// and writes robots.txt and sitemap.xml into dist, all from SITE_URL
const escHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function seoPlugin() {
  return {
    name: 'seo',
    transformIndexHtml: {
      order: 'pre',
      handler(html, { filename }) {
        const page = pageOf(filename)
        const meta = metaByPage[page]?.en
        if (!meta) return html
        // Title and description always come from src/data/meta.js
        html = html
          .replace(
            /<title>[\s\S]*?<\/title>/,
            `<title>${escHtml(meta.title)}</title>`,
          )
          .replace(
            /<meta\s+name="description"[\s\S]*?\/>/,
            `<meta name="description" content="${escHtml(meta.description)}" />`,
          )
        // The 404 page is noindex and stays out of the sitemap
        return page !== '404' ? { html, tags: seoTags(page) } : html
      },
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: robotsTxt(),
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: sitemapXml(),
      })
    },
  }
}

// Injects applySavedLanguage with the titles of that page from src/data/meta.js
function savedLanguagePlugin() {
  return {
    name: 'saved-language',
    transformIndexHtml(html, { filename, server }) {
      const meta = metaByPage[pageOf(filename)]
      if (!meta) return html
      // \u003c instead of < so no text can close the script tag early
      const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c')
      // The subpages are prerendered in English, but only in the build (the
      // dev server renders them in the browser)
      const prerendered = server || pageOf(filename) === 'home' ? null : 'en'
      const args = `${json(LANGUAGE_STORAGE_KEY)}, ${json(meta)}, ${json(prerendered)}`
      return [
        {
          tag: 'script',
          injectTo: 'head',
          children: `(${applySavedLanguage})(${args})`,
        },
      ]
    },
  }
}

// https://vite.dev/config/
// Four real HTML pages: the onepager plus Impressum, Datenschutz and the
// credentials. They share components and styles. Cloudflare Workers serves them
// as /impressum, /datenschutz and /credentials (without .html)
export default defineConfig({
  plugins: [react(), savedLanguagePlugin(), seoPlugin()],
  // npm run dev forwards /api to wrangler dev (port 8787)
  server: {
    proxy: { '/api': 'http://localhost:8787' },
  },
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        impressum: resolve(import.meta.dirname, 'impressum.html'),
        datenschutz: resolve(import.meta.dirname, 'datenschutz.html'),
        credentials: resolve(import.meta.dirname, 'credentials.html'),
        404: resolve(import.meta.dirname, '404.html'),
      },
    },
  },
})
