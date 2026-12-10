import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery.js'

// Starts Lenis for smooth scrolling and hands the instance to Page.

// Lenis scrolls natively (no transform), so
// useScroll, the scrollbar and the keyboard keep working as usual.
function SmoothScroll({ lenisRef }) {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    // reduced motion: no Lenis, the browser scrolls on its own
    if (reduced) return undefined
    const lenis = new Lenis({ autoRaf: true })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduced, lenisRef])

  return null
}

export default SmoothScroll
