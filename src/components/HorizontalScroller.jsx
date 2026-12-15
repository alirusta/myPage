import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useTransform } from 'motion/react'
import { HorizontalContext, useNav } from './layoutContext.js'
import styles from './HorizontalScroller.module.css'

// Horizontal desktop mode. Tall wrapper + sticky stage: normal vertical scrolling
// pushes the track to the left. Sections can be wider than the stage (the
// Experience timeline grows with its entries), so the scroll length comes from
// the measured track width, not from the number of sections.
/**
 * @param {object} props
 * @param {{ current: object | null }} props.layoutRef filled with the measured
 *   layout, see `measure` below. Page reads it for goTo and the nav highlight
 */
function HorizontalScroller({ wrapperRef, layoutRef, children }) {
  const { lenisRef } = useNav()
  const stickyRef = useRef(null)
  const trackRef = useRef(null)
  const maxX = useMotionValue(0)
  // Same data as layoutRef, as state for sections that need it to render
  const [layout, setLayout] = useState(null)

  // 0 at the start of the wrapper, 1 when its end reaches the bottom
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  })
  // How far the track has moved left, in px (0 .. maxX). Scrolling 1 px down
  // moves the track 1 px, so this is also the scroll distance into the wrapper
  const scrolled = useTransform([scrollYProgress, maxX], ([p, max]) => p * max)
  const x = useTransform(scrolled, (v) => -v)

  useLayoutEffect(() => {
    const sticky = stickyRef.current
    const track = trackRef.current
    const wrapper = wrapperRef.current

    // Runs on mount and on resize only, never while scrolling
    const measure = () => {
      const stageWidth = sticky.clientWidth
      // Width changed: remember the section in view and how far into it we
      // are, so the same spot stays in view after the sections resize
      const prev = layoutRef.current
      let anchor = null
      if (prev && prev.stageWidth !== stageWidth) {
        const s = window.scrollY - prev.wrapperTop
        let i = prev.offsets.findLastIndex((o) => o <= s)
        if (i < 0) i = 0
        anchor = { i, f: (s - prev.offsets[i]) / prev.widths[i] }
      }
      // Normal sections are exactly one stage wide (see SectionFrame.module.css)
      track.style.setProperty('--stage-width', `${stageWidth}px`)
      const sections = [...track.children]
      const offsets = sections.map((section) => section.offsetLeft)
      const widths = sections.map((section) => section.offsetWidth)
      // End of the last section. Not track.offsetWidth: Firefox sizes the
      // max-content track smaller than its flex sections. Not scrollWidth:
      // that would also count transformed children, e.g. the timeline years
      const last = sections.length - 1
      const trackWidth = last < 0 ? 0 : offsets[last] + widths[last]
      const range = Math.max(0, trackWidth - stageWidth)
      maxX.set(range)
      // As much scroll distance as the track travels left, plus one viewport
      // height for the sticky stage itself
      wrapper.style.height = `${range + sticky.clientHeight}px`
      const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY
      const next = { stageWidth, offsets, widths, range, wrapperTop }
      layoutRef.current = next
      if (anchor) {
        const { i, f } = anchor
        const top = wrapperTop + Math.min(offsets[i] + f * widths[i], range)
        const lenis = lenisRef?.current
        if (lenis) {
          lenis.resize()
          lenis.scrollTo(top, { immediate: true })
        } else window.scrollTo({ top, behavior: 'instant' })
      }
      setLayout((prev) =>
        prev && JSON.stringify(prev) === JSON.stringify(next) ? prev : next,
      )
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(sticky)
    observer.observe(track)
    for (const section of track.children) observer.observe(section)
    return () => {
      observer.disconnect()
      layoutRef.current = null
    }
  }, [wrapperRef, layoutRef, maxX, lenisRef])

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <div ref={stickyRef} className={styles.sticky}>
        <motion.div ref={trackRef} className={styles.track} style={{ x }}>
          <HorizontalContext.Provider value={{ scrolled, layout }}>
            {children}
          </HorizontalContext.Provider>
        </motion.div>
      </div>
    </div>
  )
}

export default HorizontalScroller
