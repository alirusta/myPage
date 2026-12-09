import { useLayoutEffect, useRef } from 'react'
import { motion, useMotionValue, useScroll, useTransform } from 'motion/react'
import { HorizontalContext } from './layoutContext.js'
import styles from './HorizontalScroller.module.css'

// Hoher Wrapper + sticky Bühne: das normale vertikale Scrollen
// schiebt die Spur nach links. Die Wrapper-Höhe passt sich der Spurbreite an.
function HorizontalScroller({ wrapperRef, count, children }) {
  const stickyRef = useRef(null)
  const maxX = useMotionValue(0)

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  })
  const x = useTransform([scrollYProgress, maxX], ([p, max]) => -p * max)

  useLayoutEffect(() => {
    const sticky = stickyRef.current
    const wrapper = wrapperRef.current

    const measure = () => {
      // nicht scrollWidth: Transforms der Inhalte würden die Spur verlängern
      const range = (count - 1) * sticky.clientWidth
      maxX.set(range)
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
