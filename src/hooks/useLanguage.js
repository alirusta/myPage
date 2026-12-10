import { createContext, useContext } from 'react'
import { content } from '../data/content.js'
import { LANGUAGE_STORAGE_KEY } from '../data/meta.js'

// Language state for the whole site. The provider is in LanguageProvider.jsx.

export const LANGUAGES = Object.keys(content)
export const DEFAULT_LANGUAGE = 'en'
export { LANGUAGE_STORAGE_KEY }

// Only accept known languages, so a broken or old localStorage value can't
// leave the site without content
export const isLanguage = (value) => LANGUAGES.includes(value)

export function readStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    return isLanguage(stored) ? stored : DEFAULT_LANGUAGE
  } catch {
    // localStorage can throw (private mode, blocked cookies)
    return DEFAULT_LANGUAGE
  }
}

// { lang, setLang, content }, content is the text object for the current language
export const LanguageContext = createContext({
  lang: DEFAULT_LANGUAGE,
  setLang: () => {},
  content: content[DEFAULT_LANGUAGE],
})

export const useLanguage = () => useContext(LanguageContext)
export const useContent = () => useContext(LanguageContext).content
