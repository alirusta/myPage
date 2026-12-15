import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import HorizontalScroller from './HorizontalScroller.jsx'
import Nav from './Nav.jsx'
import LanguageToggle from './LanguageToggle.jsx'
import SectionFrame from './SectionFrame.jsx'
import SmoothScroll from './SmoothScroll.jsx'
import CursorLight from './CursorLight.jsx'
import LegalLinks from './LegalLinks.jsx'
import { NavContext } from './layoutContext.js'
import {
  HORIZONTAL_QUERY,
  useMediaQuery,
  usePrefersReducedMotion,
} from '../hooks/useMediaQuery.js'
import { useContent } from '../hooks/useLanguage.js'
import { sections } from '../sections/index.js'

// Puts the page together: nav, smooth scroll and the sections,
// inside the scroller (horizontal) or stacked (vertical).

const clampIndex = (i) => Math.min(Math.max(i, 0), sections.length - 1)

// Which section is on screen? Horizontal works it out from the page scroll
// position (scrollY) and the measured section offsets in the track: the last
// section whose left edge has passed the middle of the stage. Vertical picks
// the section whose top is closest to the top edge.
function findCurrentSection(horizontal, layout) {
  if (horizontal && layout) {
    const scrolled = window.scrollY - layout.wrapperTop
    let best = 0
    layout.offsets.forEach((offset, i) => {
      if (scrolled >= offset - layout.stageWidth / 2) best = i
    })
    return clampIndex(best)
  }

  const vh = window.innerHeight
  let best = 0
  let bestDistance = Infinity
  sections.forEach(({ id }, i) => {
    const rect = document.getElementById(id)?.getBoundingClientRect()
    if (!rect || rect.bottom <= 0 || rect.top >= vh) return
    const distance = Math.abs(rect.top)
    if (distance < bestDistance) {
      bestDistance = distance
      best = i
    }
  })
  return best
}

function Page() {
  const content = useContent()
  const reduced = usePrefersReducedMotion()
  // With reduced motion we stick to normal vertical scrolling
  const horizontal = useMediaQuery(HORIZONTAL_QUERY) && !reduced
  const [active, setActive] = useState(0)
  const wrapperRef = useRef(null)
  const lenisRef = useRef(null)
  // Measured by HorizontalScroller on resize: section offsets in the track etc.
  const layoutRef = useRef(null)
  // Last visible section, to restore it when the mode switches
  const lastSectionRef = useRef(null)
  // Refs for the resize listener, which would otherwise always see the mount-time values
  const horizontalRef = useRef(horizontal)
  const reducedRef = useRef(reduced)
  // Saved on resize before the browser resets the scroll position
  const savedBeforeResizeRef = useRef(null)
  // Section jumped to via nav/link: stays highlighted until the user scrolls
  const pinnedActiveRef = useRef(null)

  const scrollToSection = useCallback(
    (id, { immediate = false, updateHash = true } = {}) => {
      const index = sections.findIndex((s) => s.id === id)
      if (index === -1) return

      let top
      // Horizontal, the sections sit side by side in the track. Scrolling 1 px
      // moves the track 1 px, so the target is the section's offset in the
      // track, measured from the top of the wrapper. Sections narrower than
      // the stage land centred
      const layout = layoutRef.current
      if (horizontal && layout) {
        const { offsets, widths, stageWidth, range } = layout
        const x = offsets[index] - Math.max(0, (stageWidth - widths[index]) / 2)
        top = layout.wrapperTop + Math.min(Math.max(x, 0), range)
      } else {
        top =
          document.getElementById(id).getBoundingClientRect().top +
          window.scrollY
      }

      if (lenisRef.current) {
        // Lenis only learns the new page height with a delay and would otherwise clamp the target
        lenisRef.current.resize()
        lenisRef.current.scrollTo(top, { immediate })
      } else {
        window.scrollTo({
          top,
          behavior: reduced || immediate ? 'auto' : 'smooth',
        })
      }
      lastSectionRef.current = id
      pinnedActiveRef.current = index
      // replaceState instead of location.hash: doesn't fire hashchange (no loop)
      // and doesn't add a new entry to the browser history
      if (updateHash) window.history.replaceState(null, '', `#${id}`)
      return index
    },
    [horizontal, reduced],
  )

  // Jump via nav, link or hash: section stays highlighted until the user scrolls
  const goTo = useCallback(
    (id, options) => {
      const index = scrollToSection(id, options)
      if (index === undefined) return
      setActive(index)
    },
    [scrollToSection],
  )

  const updateActive = useCallback(() => {
    const index = findCurrentSection(horizontal, layoutRef.current)
    if (pinnedActiveRef.current !== null) {
      setActive(pinnedActiveRef.current)
      return
    }
    lastSectionRef.current = sections[index].id
    setActive(index)
  }, [horizontal])

  // When the user scrolls on their own, the jumped-to section stops being pinned
  useEffect(() => {
    const release = () => {
      pinnedActiveRef.current = null
    }
    const onKey = (event) => {
      if (
        [
          'ArrowDown',
          'ArrowUp',
          'PageDown',
          'PageUp',
          'Home',
          'End',
          ' ',
        ].includes(event.key)
      ) {
        release()
      }
    }
    window.addEventListener('wheel', release, { passive: true })
    window.addEventListener('touchmove', release, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('wheel', release)
      window.removeEventListener('touchmove', release)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    const save = () => {
      const nextHorizontal =
        window.matchMedia(HORIZONTAL_QUERY).matches && !reducedRef.current
      if (nextHorizontal === horizontalRef.current) return
      if (pinnedActiveRef.current !== null) {
        savedBeforeResizeRef.current = sections[pinnedActiveRef.current].id
      } else {
        savedBeforeResizeRef.current =
          lastSectionRef.current ??
          sections[findCurrentSection(horizontalRef.current, layoutRef.current)]
            .id
      }
    }
    // capture: true so saving runs before any other resize listeners
    window.addEventListener('resize', save, { capture: true })
    return () => window.removeEventListener('resize', save, { capture: true })
  }, [])

  // Native scroll instead of motion's useScroll: on jumps without animation
  // the scroll event fires before the track has moved.
  useEffect(() => {
    const frame = requestAnimationFrame(updateActive)
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [updateActive])

  // Hash change on the same page, e.g. typing /#kontakt directly.
  // The browser would jump to the section itself, but horizontal it sits
  // off to the side in the track, so we take over with goTo
  useEffect(() => {
    const onHashChange = () => {
      const id = window.location.hash.slice(1)
      if (id) goTo(id)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [goTo])

  // Start: hash from the URL. Mode switch: keep the previous section.
  // goTo instead of scrollToSection so the nav highlight is set in the same
  // layout pass, before the first paint. That means a setState in the effect,
  // which is intended here.
  useLayoutEffect(() => {
    reducedRef.current = reduced
    const previousMode = horizontalRef.current
    horizontalRef.current = horizontal
    if (previousMode === horizontal) {
      const id = window.location.hash.slice(1)
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (id) goTo(id, { immediate: true })
      return
    }
    const id = savedBeforeResizeRef.current ?? lastSectionRef.current
    savedBeforeResizeRef.current = null
    if (id) goTo(id, { immediate: true, updateHash: false })
  }, [horizontal, reduced, goTo])

  // Labels come from the current language. The ids, order and the rest of the
  // layout don't depend on it, so switching language doesn't move anything.
  const items = sections.map((section) => ({
    ...section,
    label: content[section.key].label,
  }))

  const frames = items.map(({ id, label, wide, Component }, index) => (
    <SectionFrame
      key={id}
      id={id}
      index={index}
      label={label}
      hero={index === 0}
      end={index === items.length - 1}
      wide={wide}
    >
      <Component />
    </SectionFrame>
  ))

  return (
    <NavContext.Provider value={{ goTo, lenisRef }}>
      <SmoothScroll lenisRef={lenisRef} />
      <CursorLight />
      <Nav
        items={items}
        active={active}
        horizontal={horizontal}
        onNavigate={goTo}
      />
      <LanguageToggle autoHide={!horizontal} />
      <main>
        {horizontal ? (
          <HorizontalScroller wrapperRef={wrapperRef} layoutRef={layoutRef}>
            {frames}
          </HorizontalScroller>
        ) : (
          frames
        )}
      </main>
      {/* Impressum · Datenschutz: corner in horizontal mode, footer under
          Contact in vertical mode */}
      <LegalLinks variant={horizontal ? 'corner' : 'footer'} />
    </NavContext.Provider>
  )
}

export default Page
