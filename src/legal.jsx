// Entry point of the legal pages (impressum.html, datenschutz.html). Which
// one it is comes from data-page on #root.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import LanguageProvider from './components/LanguageProvider.jsx'
import LegalPage from './components/LegalPage.jsx'

const root = document.getElementById('root')
const page = root.dataset.page

createRoot(root).render(
  <StrictMode>
    <LanguageProvider page={page}>
      <LegalPage page={page} />
    </LanguageProvider>
  </StrictMode>,
)
