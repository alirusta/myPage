// Root of the app: language state around the page.
import LanguageProvider from './components/LanguageProvider.jsx'
import Page from './components/Page.jsx'

function App() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  )
}

export default App
