import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery.js'

// Lenis scrollt nativ (kein Transform), deshalb funktionieren
// useScroll, Scrollbar und Tastatur unverändert weiter.
function SmoothScroll({ lenisRef }) {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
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
