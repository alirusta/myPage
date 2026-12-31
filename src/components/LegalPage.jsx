import { useEffect, useState } from 'react'
import CursorLight from './CursorLight.jsx'
import HeroDots from './HeroDots.jsx'
import LanguageToggle from './LanguageToggle.jsx'
import LegalLinks from './LegalLinks.jsx'
import Credentials from './Credentials.jsx'
import { useContent } from '../hooks/useLanguage.js'
import styles from './LegalPage.module.css'

// Scroll distance (px) after which the back-to-top button shows up
const TOP_AFTER = 400

// One block of legal text: paragraph, lines (an address), list or link
function Block({ block }) {
  if (block.lines) {
    return (
      <p className={styles.lines}>
        {block.lines.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </p>
    )
  }
  if (block.items) {
    return (
      <ul className={styles.list}>
        {block.items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    )
  }
  if (block.href) {
    return (
      <p>
        <a href={block.href} target="_blank" rel="noreferrer noopener">
          {block.text}
        </a>
      </p>
    )
  }
  return <p>{block.text}</p>
}

const Blocks = ({ blocks = [] }) =>
  blocks.map((block) => <Block key={block.id} block={block} />)

// The text of Impressum or Datenschutz, from legal.de.js / legal.en.js
function LegalDoc({ page }) {
  const { legal } = useContent()
  const doc = legal[page]
  return (
    <>
      <h1>{doc.title}</h1>
      {doc.subtitle && (
        <p className={styles.subtitle} lang="de">
          {doc.subtitle}
        </p>
      )}
      {legal.bindingNote && (
        <p className={styles.note} data-lit="surface">
          {legal.bindingNote}
        </p>
      )}
      {doc.sections.map((section) => (
        <section key={section.id} className={styles.section}>
          <h2>{section.title}</h2>
          <Blocks blocks={section.blocks} />
          {section.subsections?.map((sub) => (
            <div key={sub.id} className={styles.subsection}>
              <h3>{sub.title}</h3>
              <Blocks blocks={sub.blocks} />
            </div>
          ))}
        </section>
      ))}
      <p className={styles.updated}>{legal.updated}</p>
    </>
  )
}

function NotFound() {
  const { ui } = useContent()
  return (
    <>
      <h1>{ui.notFound}</h1>
      <p>{ui.notFoundText}</p>
      <p className={styles.section}>
        <a href="/">← {ui.backHome}</a>
      </p>
    </>
  )
}

// Impressum, Datenschutz or the credentials: its own page (impressum.html,
// datenschutz.html, credentials.html) with normal top-to-bottom scrolling,
// the same background, cursor light and language toggle as the onepager. A
// fixed pill top left leads back to the onepager, and a round button bottom
// right scrolls back to the top.
function LegalPage({ page }) {
  const { ui } = useContent()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > TOP_AFTER)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toTop = () => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' })
  }

  return (
    <div className={styles.page}>
      {/* Default background for every subpage: grid from the left (fades in,
          gone at 61.8 %), lit and moved only by the cursor, no glow. New
          subpages should render through this shell to get it. */}
      <CursorLight bare />
      <HeroDots side />
      {/* Back first in the DOM so it is the first Tab stop (the toggle is
          positioned top right by its own CSS) */}
      <header className={styles.header}>
        <a href="/" className={styles.back} data-lit="surface" data-lit-blur>
          <span aria-hidden="true">←</span> {ui.back}
        </a>
      </header>
      <LanguageToggle autoHide />
      <main className={styles.main}>
        <article className={styles.article}>
          {page === 'credentials' ? (
            <Credentials />
          ) : page === '404' ? (
            <NotFound />
          ) : (
            <LegalDoc page={page} />
          )}
        </article>
      </main>
      <LegalLinks variant="footer" current={page} />
      <button
        type="button"
        className={`${styles.toTop} ${scrolled ? styles.toTopVisible : ''}`}
        aria-label={ui.backToTop}
        onClick={toTop}
        data-lit="surface"
        data-lit-blur
      >
        <span aria-hidden="true">↑</span>
      </button>
    </div>
  )
}

export default LegalPage
