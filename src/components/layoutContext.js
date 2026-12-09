import { createContext, useContext } from 'react'

// Gesetzt nur im horizontalen Modus: { progress, count }
export const HorizontalContext = createContext(null)

// Index der aktuellen Sektion
export const SectionContext = createContext(0)

// { goTo(id, options), lenisRef }
export const NavContext = createContext({ goTo: () => {}, lenisRef: null })

export const useHorizontal = () => useContext(HorizontalContext)
export const useSectionIndex = () => useContext(SectionContext)
export const useNav = () => useContext(NavContext)
