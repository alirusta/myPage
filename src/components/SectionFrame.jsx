import { SectionContext, useHorizontal, useNav } from './layoutContext.js'
import styles from './SectionFrame.module.css'

function SectionFrame({ id, index, label, hero = false, children }) {
  const horizontal = useHorizontal()
  const { goTo } = useNav()

  // Tab auf ein Element außerhalb des Bildschirms: Seite dorthin scrollen
  const handleFocus = (event) => {
    if (!horizontal) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.left < 0 || rect.right > window.innerWidth + 1) {
      goTo(id, { immediate: true })
    }
  }

  const className = [
    styles.frame,
    horizontal ? styles.horizontal : styles.vertical,
    hero ? styles.hero : '',
  ].join(' ')

  return (
    <SectionContext.Provider value={index}>
      <section
        id={id}
        aria-label={label}
        className={className}
        onFocus={handleFocus}
      >
        <div className={styles.inner}>{children}</div>
      </section>
    </SectionContext.Provider>
  )
}

export default SectionFrame
