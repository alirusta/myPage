import { motion, useTransform } from 'motion/react'
import { useHorizontal, useSectionIndex } from './layoutContext.js'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery.js'

// Fades content in depending on the mode: horizontal via the section's scroll
// progress, vertical via whileInView. With reduced motion everything stays static.
/**
 * @param {object} props
 * @param {keyof JSX.IntrinsicElements} [props.as='div'] HTML tag, e.g. 'p' or 'li'
 * @param {number} [props.delay=0] stagger, higher number comes in later
 * @param {number} [props.depth=1] horizontal only: how far the element travels sideways
 */
function Reveal({ as = 'div', delay = 0, depth = 1, children, ...props }) {
  const horizontal = useHorizontal()
  const reduced = usePrefersReducedMotion()
  const Tag = as

  if (reduced) return <Tag {...props}>{children}</Tag>

  if (horizontal) {
    return (
      <HorizontalReveal as={as} delay={delay} depth={depth} {...props}>
        {children}
      </HorizontalReveal>
    )
  }

  const MotionTag = motion[as]
  return (
    <MotionTag
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: delay * 0.08, ease: 'easeOut' }}
      {...props}
    >
      {children}
    </MotionTag>
  )
}

function HorizontalReveal({ as, delay, depth, children, ...props }) {
  const { progress, count } = useHorizontal()
  const index = useSectionIndex()
  const MotionTag = motion[as]

  // s: 0 = section arrives from the right, 1 = fills the screen, 2 = gone to the left
  const s = useTransform(progress, (p) => p * (count - 1) - index + 1)
  // Start of the fade-in, capped so that even with a large delay
  // everything is visible before the section moves out again
  const a = Math.min(0.25 + delay * 0.08, 0.55)
  const range = [a, a + 0.4, 2 - a - 0.4, 2 - a]
  const opacity = useTransform(s, range, [0, 1, 1, 0])
  const x = useTransform(s, range, [90 * depth, 0, 0, -90 * depth])

  return (
    <MotionTag style={{ opacity, x }} {...props}>
      {children}
    </MotionTag>
  )
}

export default Reveal
