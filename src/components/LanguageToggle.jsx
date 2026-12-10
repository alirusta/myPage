import { useLanguage } from '../hooks/useLanguage.js'
import styles from './LanguageToggle.module.css'

// "EN / DE" button in the top right corner, in both layout modes.
// One button that switches to the other language; the active one is highlighted.
function LanguageToggle() {
  const { lang, setLang, content } = useLanguage()
  const next = lang === 'en' ? 'de' : 'en'

  return (
    <button
      type="button"
      className={styles.toggle}
      // The label names the action, so no aria-pressed
      aria-label={content.ui.switchLanguage}
      onClick={() => setLang(next)}
    >
      <span aria-hidden="true" className={lang === 'en' ? styles.on : ''}>
        EN
      </span>
      <span aria-hidden="true" className={styles.sep}>
        /
      </span>
      <span aria-hidden="true" className={lang === 'de' ? styles.on : ''}>
        DE
      </span>
    </button>
  )
}

export default LanguageToggle
