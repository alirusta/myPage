// Entry point of the subpages (impressum.html, datenschutz.html,
// credentials.html). Which
// one it is comes from data-page on #root. The built pages are prerendered
// (scripts/prerender.mjs), so they get hydrated; in dev the root is empty and
// the page is rendered from scratch.
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/global.css'
import LanguageProvider from './components/LanguageProvider.jsx'
import LegalPage from './components/LegalPage.jsx'

const root = document.getElementById('root')
const page = root.dataset.page
const prerendered = root.hasChildNodes()

const app = (
  <StrictMode>
    <LanguageProvider page={page} prerendered={prerendered}>
      <LegalPage page={page} />
    </LanguageProvider>
  </StrictMode>
)

if (prerendered) hydrateRoot(root, app)
else createRoot(root).render(app)
