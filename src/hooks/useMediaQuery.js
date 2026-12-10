import { useSyncExternalStore } from 'react'

// Media queries as a hook, e.g. for switching between horizontal and vertical.

export function useMediaQuery(query) {
  // useSyncExternalStore instead of useEffect: the value is known on the first
  // render, otherwise the wrong mode would flash briefly
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

// Horizontal mode needs room: every section has to fit into one viewport
// height. Below 700 px height the page scrolls vertically instead, which has no
// height limit. Keep the About.module.css media query in sync.
export const HORIZONTAL_QUERY =
  '(min-width: 1024px) and (orientation: landscape) and (min-height: 700px)'

export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
