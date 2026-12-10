import * as content from '../data/content.js'
import Hero from './Hero.jsx'
import About from './About.jsx'
import Skills from './Skills.jsx'
import Experience from './Experience.jsx'
import Portfolio from './Portfolio.jsx'
import Contact from './Contact.jsx'

// List of sections, Page builds the page and the navigation from it.
// Order here = order on the page
export const sections = [
  { id: 'intro', label: content.hero.label, Component: Hero },
  { id: 'ueber-mich', label: content.about.label, Component: About },
  { id: 'skills', label: content.skills.label, Component: Skills },
  { id: 'erfahrung', label: content.experience.label, Component: Experience },
  { id: 'portfolio', label: content.portfolio.label, Component: Portfolio },
  { id: 'kontakt', label: content.contact.label, Component: Contact },
]
