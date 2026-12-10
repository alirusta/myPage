import { createContext, useContext } from 'react'

// Contexts that pass layout info down to the sections without threading props.

// Only set in horizontal mode: { progress, count }
export const HorizontalContext = createContext(null)

// Index of the current section
export const SectionContext = createContext(0)

// { goTo(id, options), lenisRef }
export const NavContext = createContext({ goTo: () => {}, lenisRef: null })

export const useHorizontal = () => useContext(HorizontalContext)
export const useSectionIndex = () => useContext(SectionContext)
export const useNav = () => useContext(NavContext)
