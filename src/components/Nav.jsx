import { useContent } from '../hooks/useLanguage.js'
import styles from './Nav.module.css'

// Section navigation: a pill at the top (horizontal), dots on the right (vertical).
// The dots carry their section name as aria-label; hover-capable pointers also
// get a name label next to the dot.

/**
 * @param {object} props
 * @param {{ id: string, label: string }[]} props.items sections in order
 * @param {number} props.active index of the highlighted section
 * @param {boolean} props.horizontal
 * @param {(id: string) => void} props.onNavigate goTo from Page
 */
function Nav({ items, active, horizontal, onNavigate }) {
  const { ui } = useContent()
  const handleClick = (event, id) => {
    // No native anchor jump: horizontal, the section sits off to the side in
    // the track, so goTo scrolls to the right spot
    event.preventDefault()
    onNavigate(id)
  }

  return (
    <>
      <nav
        aria-label={ui.navLabel}
        className={`${styles.nav} ${horizontal ? styles.bar : styles.dots}`}
        // Only the desktop pill is a lit surface, the vertical dots stay plain
        data-lit={horizontal ? 'surface' : undefined}
        data-lit-blur={horizontal ? '' : undefined}
      >
        <ul>
          {items.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={i === active ? 'true' : undefined}
                aria-label={horizontal ? undefined : item.label}
                data-lit={horizontal && i === active ? 'inset' : undefined}
                onClick={(event) => handleClick(event, item.id)}
              >
                {horizontal ? (
                  item.label
                ) : (
                  <>
                    <span className={styles.dot} aria-hidden="true" />
                    {/* Name label, shown on hover/focus, lit by the cursor */}
                    <span
                      className={styles.label}
                      data-lit="surface"
                      aria-hidden="true"
                    >
                      {item.label}
                    </span>
                  </>
                )}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {/* Dims and blurs the page while the nav is hovered or keyboard-focused */}
      <div className={styles.dim} aria-hidden="true" />
    </>
  )
}

export default Nav
