import { SectionContext, useHorizontal, useNav } from './layoutContext.js'
import HeroDots from './HeroDots.jsx'
import styles from './SectionFrame.module.css'

// Frame around each section: sets the id and label and passes its index on via context.

function SectionFrame({
  id,
  index,
  label,
  hero = false,
  end = false,
  wide = false,
  children,
}) {
  const horizontal = useHorizontal()
  const { goTo } = useNav()

  // Tab to an element outside the viewport: scroll the page there.
  // Otherwise focus would land on something hidden off to the side, or the
  // browser would shift the sticky stage itself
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
    hero || end ? styles.hero : '',
    hero ? styles.first : '',
    end ? styles.last : '',
    wide ? styles.wide : '',
  ].join(' ')

  return (
    <SectionContext.Provider value={index}>
      <section
        id={id}
        aria-label={label}
        className={className}
        onFocus={handleFocus}
      >
        {hero && <HeroDots />}
        {end && <HeroDots end />}
        <div className={styles.inner}>{children}</div>
      </section>
    </SectionContext.Provider>
  )
}

export default SectionFrame
