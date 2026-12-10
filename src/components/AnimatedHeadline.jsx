import BlurText from './react-bits/BlurText.jsx'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery.js'

// Tagline in the hero with the BlurText animation from React Bits.
// With reduced motion just the plain text, no animation
function AnimatedHeadline({ text, className }) {
  const reduced = usePrefersReducedMotion()
  if (reduced) return <p className={className}>{text}</p>
  return (
    <BlurText text={text} className={className} delay={120} animateBy="words" />
  )
}

export default AnimatedHeadline
