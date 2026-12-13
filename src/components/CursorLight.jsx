import { useEffect, useRef } from 'react'
import { startCursorLight } from '../lib/cursorLight.js'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery.js'
import styles from './CursorLight.module.css'

// The cursor as a soft light: a white glow under the page and a dot grid
// that only shows up near the light. Starts the shared tracker that lights
// cards (data-lit="surface") and the parts inside them (data-lit="inset").
// Off with reduced motion. The native cursor stays as it is.
// bare: only the tracker (cards and HeroDots), no glow or grid of its own.
function CursorLight({ bare = false }) {
  const reduced = usePrefersReducedMotion()
  const layerRef = useRef(null)

  useEffect(() => {
    if (reduced || !layerRef.current) return undefined
    return startCursorLight(layerRef.current)
  }, [reduced])

  if (reduced) return null
  return (
    <div ref={layerRef} className={styles.layer} aria-hidden="true">
      {!bare && (
        <>
          <div className={styles.grid} />
          <div className={styles.glow} />
          {/* The revealed grid: a round window that follows the light, with the
          grid inside it shifted back so the dots stay fixed to the viewport */}
          <div className={styles.reveal}>
            <div className={styles.revealGrid} />
          </div>
        </>
      )}
    </div>
  )
}

export default CursorLight
