import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { LANGUAGE_STORAGE_KEY, metaByLanguage } from './src/data/meta.js'

// Runs in the page before anything else: if a language is saved, set
// <html lang>, the title and the meta description right away, so the tab
// doesn't show the English title while the app is still loading.
// LanguageProvider keeps them in sync after that.
function applySavedLanguage(key, meta) {
  try {
    const lang = window.localStorage.getItem(key)
    // own keys only: a stored "constructor" or "__proto__" must not match
    if (!Object.hasOwn(meta, lang)) return
    const text = meta[lang]
    document.documentElement.lang = lang
    document.title = text.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', text.description)
  } catch {
    // localStorage blocked: the app sets everything once it starts
  }
}

// Injects applySavedLanguage with the titles from src/data/meta.js
function savedLanguagePlugin() {
  return {
    name: 'saved-language',
    transformIndexHtml() {
      // \u003c instead of < so no text can close the script tag early
      const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c')
      const args = `${json(LANGUAGE_STORAGE_KEY)}, ${json(metaByLanguage)}`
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
export default defineConfig({
  plugins: [react(), savedLanguagePlugin()],
})
