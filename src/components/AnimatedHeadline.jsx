import BlurText from './react-bits/BlurText.jsx'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery.js'

// Mit reduced motion einfach der Text, ohne Animation
function AnimatedHeadline({ text, className }) {
  const reduced = usePrefersReducedMotion()
  if (reduced) return <p className={className}>{text}</p>
  return (
    <BlurText text={text} className={className} delay={120} animateBy="words" />
  )
}

export default AnimatedHeadline
