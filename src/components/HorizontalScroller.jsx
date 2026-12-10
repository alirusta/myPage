import { useLayoutEffect, useRef } from 'react'
import { motion, useMotionValue, useScroll, useTransform } from 'motion/react'
import { HorizontalContext } from './layoutContext.js'
import styles from './HorizontalScroller.module.css'

// Horizontal desktop mode. Tall wrapper + sticky stage: normal vertical scrolling
// pushes the track to the left. The wrapper height adapts to the track width.
function HorizontalScroller({ wrapperRef, count, children }) {
  const stickyRef = useRef(null)
  const maxX = useMotionValue(0)

  // 0 at the start of the wrapper, 1 when its end reaches the bottom
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  })
  // Turn progress into the distance to move left (translateX, negative)
  const x = useTransform([scrollYProgress, maxX], ([p, max]) => -p * max)

  useLayoutEffect(() => {
    const sticky = stickyRef.current
    const wrapper = wrapperRef.current

    const measure = () => {
      // not scrollWidth: transforms on the content would make the track longer
      const range = (count - 1) * sticky.clientWidth
      maxX.set(range)
      // As much scroll distance as the track travels left, plus one viewport height
      // for the sticky stage itself
      wrapper.style.height = `${range + sticky.clientHeight}px`
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(sticky)
    return () => observer.disconnect()
  }, [wrapperRef, maxX, count])

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <div ref={stickyRef} className={styles.sticky}>
        <motion.div className={styles.track} style={{ x, '--count': count }}>
          <HorizontalContext.Provider
            value={{ progress: scrollYProgress, count }}
          >
            {children}
          </HorizontalContext.Provider>
        </motion.div>
      </div>
    </div>
  )
}

export default HorizontalScroller
