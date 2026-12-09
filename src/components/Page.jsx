import { useCallback, useEffect, useRef, useState } from 'react'
import { useMotionValueEvent, useScroll } from 'motion/react'
import HorizontalScroller from './HorizontalScroller.jsx'
import Nav from './Nav.jsx'
import SectionFrame from './SectionFrame.jsx'
import SmoothScroll from './SmoothScroll.jsx'
import { NavContext } from './layoutContext.js'
import {
  HORIZONTAL_QUERY,
  useMediaQuery,
  usePrefersReducedMotion,
} from '../hooks/useMediaQuery.js'
import { sections } from '../sections/index.js'

function Page() {
  const reduced = usePrefersReducedMotion()
  // Mit reduced motion bleibt es beim normalen vertikalen Scrollen
  const horizontal = useMediaQuery(HORIZONTAL_QUERY) && !reduced
  const [active, setActive] = useState(0)
  const wrapperRef = useRef(null)
  const lenisRef = useRef(null)

  const goTo = useCallback(
    (id, { immediate = false } = {}) => {
      const index = sections.findIndex((s) => s.id === id)
      if (index === -1) return

      let top
      if (horizontal && wrapperRef.current) {
        const wrapperTop =
          wrapperRef.current.getBoundingClientRect().top + window.scrollY
        top = wrapperTop + index * document.documentElement.clientWidth
      } else {
        top =
          document.getElementById(id).getBoundingClientRect().top +
          window.scrollY
      }

      if (lenisRef.current) {
        lenisRef.current.scrollTo(top, { immediate })
      } else {
        window.scrollTo({
          top,
          behavior: reduced || immediate ? 'auto' : 'smooth',
        })
      }
      window.history.replaceState(null, '', `#${id}`)
    },
    [horizontal, reduced],
  )

  // Aktive Sektion: in der Mitte des Bildschirms
  const updateActive = useCallback(() => {
    const midX = window.innerWidth / 2
    const midY = window.innerHeight / 2
    const index = sections.findIndex(({ id }) => {
      const rect = document.getElementById(id)?.getBoundingClientRect()
      if (!rect) return false
      return horizontal
        ? rect.left <= midX && rect.right > midX
        : rect.top <= midY && rect.bottom > midY
    })
    if (index !== -1) setActive(index)
  }, [horizontal])

  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', updateActive)

  useEffect(() => {
    const frame = requestAnimationFrame(updateActive)
    window.addEventListener('resize', updateActive)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', updateActive)
    }
  }, [updateActive])

  // Direkt-Link wie /#kontakt auch im horizontalen Modus
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) goTo(id, { immediate: true })
    // nur beim Moduswechsel/Start
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [horizontal])

  const frames = sections.map(({ id, label, Component }, index) => (
    <SectionFrame
      key={id}
      id={id}
      index={index}
      label={label}
      hero={index === 0}
    >
      <Component />
    </SectionFrame>
  ))

  return (
    <NavContext.Provider value={{ goTo, lenisRef }}>
      <SmoothScroll lenisRef={lenisRef} />
      <Nav
        items={sections}
        active={active}
        horizontal={horizontal}
        onNavigate={goTo}
      />
      <main>
        {horizontal ? (
          <HorizontalScroller wrapperRef={wrapperRef} count={sections.length}>
            {frames}
          </HorizontalScroller>
        ) : (
          frames
        )}
      </main>
    </NavContext.Provider>
  )
}

export default Page
