import { useContent } from '../hooks/useLanguage.js'
import styles from './LegalLinks.module.css'

// "Impressum · Datenschutz" (German law wants them reachable from every view)
// plus the credentials link:
// `corner` sits fixed in the bottom left (horizontal mode), `footer` is a
// normal footer at the end of the page (vertical mode, legal pages).
// `current` marks the page you're on. The credentials link rides along in
// the same pill.
function LegalLinks({ variant = 'footer', current }) {
  const { ui } = useContent()
  const links = [
    { id: 'impressum', href: '/impressum', label: ui.impressum },
    { id: 'datenschutz', href: '/datenschutz', label: ui.privacy },
    { id: 'credentials', href: '/credentials', label: ui.credentials },
  ]
  const nav = (
    <nav
      className={`${styles.links} ${styles[variant]}`}
      aria-label={ui.legalLabel}
      // A small lit pill in both variants. The corner one is translucent
      // with a blur, so it skips isolation (see global.css)
      data-lit="surface"
      data-lit-blur={variant === 'corner' ? '' : undefined}
    >
      {links.map(({ id, href, label }, i) => (
        <span key={id} className={styles.item}>
          {i > 0 && (
            <span className={styles.sep} aria-hidden="true">
              ·
            </span>
          )}
          <a href={href} aria-current={current === id ? 'page' : undefined}>
            {label}
          </a>
        </span>
      ))}
    </nav>
  )
  return variant === 'footer' ? (
    <footer className={styles.footerWrap}>{nav}</footer>
  ) : (
    nav
  )
}

export default LegalLinks
