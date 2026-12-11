import { useCallback, useLayoutEffect, useMemo, useState } from 'react'
import { content } from '../data/content.js'
import { metaByPage } from '../data/meta.js'
import {
  LanguageContext,
  isLanguage,
  readStoredLanguage,
  LANGUAGE_STORAGE_KEY,
} from '../hooks/useLanguage.js'

// Holds the current language, saves it and keeps <html lang>, the page title
// and the meta description in sync.
// `page` picks the title from meta.js: "home", "impressum" or "datenschutz".
function LanguageProvider({ page = 'home', children }) {
  const [lang, setLangState] = useState(readStoredLanguage)

  const setLang = useCallback((next) => {
    if (!isLanguage(next)) return
    setLangState(next)
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next)
    } catch {
      // Not saved, the switch still works for this visit
    }
  }, [])

  const text = content[lang]

  useLayoutEffect(() => {
    document.documentElement.lang = lang
    const meta = metaByPage[page][lang]
    document.title = meta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', meta.description)
  }, [lang, page])

  const value = useMemo(
    () => ({ lang, setLang, content: text }),
    [lang, setLang, text],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export default LanguageProvider
