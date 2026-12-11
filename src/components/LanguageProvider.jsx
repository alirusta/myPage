import { useCallback, useLayoutEffect, useMemo, useState } from 'react'
import { content } from '../data/content.js'
import { metaByPage } from '../data/meta.js'
import {
  DEFAULT_LANGUAGE,
  LanguageContext,
  isLanguage,
  readStoredLanguage,
  LANGUAGE_STORAGE_KEY,
} from '../hooks/useLanguage.js'

// Holds the current language, saves it and keeps <html lang>, the page title
// and the meta description in sync.
// `page` picks the title from meta.js: "home", "impressum" or "datenschutz".
// `prerendered`: the HTML was rendered at build time (always in the default
// language) and is being hydrated. Hydration has to start with the same
// language, so the saved one is applied right after, in a layout effect, which
// still runs before the browser paints.
function LanguageProvider({ page = 'home', prerendered = false, children }) {
  const [lang, setLangState] = useState(
    prerendered ? DEFAULT_LANGUAGE : readStoredLanguage,
  )

  useLayoutEffect(() => {
    if (!prerendered) return
    const stored = readStoredLanguage()
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLangState(stored)
    // The pre-paint script hid the page if the saved language isn't the
    // prerendered one (see vite.config.js). Now it can show.
    document.documentElement.classList.remove('lang-pending')
  }, [prerendered])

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
