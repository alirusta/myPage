import { useEffect, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage.js'
import styles from './LanguageToggle.module.css'

// Scroll distance (px) that counts as a deliberate direction change
const SCROLL_STEP = 8

// "EN / DE" button in the top right corner, in both layout modes.
// One button that switches to the other language; the active one is highlighted.
// With `autoHide` (vertical mode) it slides away while scrolling down, so it
// never covers card text, and comes back on scroll up or near the top.
function LanguageToggle({ autoHide = false }) {
  const { lang, setLang, content } = useLanguage()
  const next = lang === 'en' ? 'de' : 'en'
  const [away, setAway] = useState(false)

  useEffect(() => {
    if (!autoHide) return
    let last = window.scrollY
    // Only compares scroll positions, no layout reads
    const onScroll = () => {
      const y = window.scrollY
      if (y < 80) setAway(false)
      else if (y - last > SCROLL_STEP) setAway(true)
      else if (last - y > SCROLL_STEP) setAway(false)
      else return
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      setAway(false)
    }
  }, [autoHide])

  return (
    <button
      type="button"
      className={`${styles.toggle} ${autoHide && away ? styles.away : ''}`}
      data-lit="surface"
      data-lit-blur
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
