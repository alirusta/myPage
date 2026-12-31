// Server side of the legal pages and the credentials page: renders them to an HTML string at build
// time. Used only by scripts/prerender.mjs. Always the default language, the
// browser switches to the saved one after hydration (see LanguageProvider).
import { renderToString } from 'react-dom/server'
import LanguageProvider from './components/LanguageProvider.jsx'
import LegalPage from './components/LegalPage.jsx'

export const pages = ['impressum', 'datenschutz', 'credentials', '404']

export function render(page) {
  return renderToString(
    <LanguageProvider page={page} prerendered>
      <LegalPage page={page} />
    </LanguageProvider>,
  )
}
