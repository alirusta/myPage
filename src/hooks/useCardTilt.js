import { useRef } from 'react'

const MAX_DEG = 2.5

// Subtle 3D tilt of a card towards the pointer, at most 2.5deg. Sets
// --tilt-x/--tilt-y on the card; the CSS decides when they apply (mouse
// only, no reduced motion). Spread the returned handlers onto the card.
function useCardTilt() {
  const frame = useRef(0)

  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return
    const card = event.currentTarget
    const { clientX, clientY } = event
    // One style write per frame, rect read inside it
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect()
      const x = (clientX - rect.left) / rect.width - 0.5 // -0.5..0.5
      const y = (clientY - rect.top) / rect.height - 0.5
      card.style.setProperty('--tilt-y', `${(x * 2 * MAX_DEG).toFixed(2)}deg`)
      card.style.setProperty('--tilt-x', `${(-y * 2 * MAX_DEG).toFixed(2)}deg`)
    })
  }

  const onPointerLeave = (event) => {
    cancelAnimationFrame(frame.current)
    event.currentTarget.style.removeProperty('--tilt-x')
    event.currentTarget.style.removeProperty('--tilt-y')
  }

  return { onPointerMove, onPointerLeave }
}

export default useCardTilt
