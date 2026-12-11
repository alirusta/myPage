import { motion } from 'motion/react'
import { useHorizontal } from './layoutContext.js'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery.js'

// Fades content in once, when it first comes into view: from a small offset
// to the right (horizontal mode) or from below (vertical mode). After that it
// stays put, so neighbouring cards keep their gaps at every scroll position.
// With reduced motion everything stays static.
/**
 * @param {object} props
 * @param {keyof JSX.IntrinsicElements} [props.as='div'] HTML tag, e.g. 'p' or 'li'
 * @param {number} [props.delay=0] stagger, higher number comes in later
 * @param {number} [props.depth=1] how far the element starts off (offset factor)
 */
function Reveal({ as = 'div', delay = 0, depth = 1, children, ...props }) {
  const horizontal = useHorizontal()
  const reduced = usePrefersReducedMotion()
  const Tag = as

  if (reduced) return <Tag {...props}>{children}</Tag>

  const MotionTag = motion[as]
  const offset = horizontal ? { x: 24 * depth } : { y: 28 }
  return (
    <MotionTag
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: delay * 0.08, ease: 'easeOut' }}
      {...props}
    >
      {children}
    </MotionTag>
  )
}

export default Reveal
