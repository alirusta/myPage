import Hero from './Hero.jsx'
import About from './About.jsx'
import Skills from './Skills.jsx'
import Experience from './Experience.jsx'
import Portfolio from './Portfolio.jsx'
import Contact from './Contact.jsx'

// List of sections, Page builds the page and the navigation from it.
// Order here = order on the page. `key` is the entry in the content files that
// holds the section's label, so the label follows the current language.
// The ids stay the same in both languages, so links like /#kontakt keep working.
export const sections = [
  { id: 'intro', key: 'hero', Component: Hero },
  { id: 'ueber-mich', key: 'about', Component: About },
  { id: 'skills', key: 'skills', Component: Skills },
  { id: 'erfahrung', key: 'experience', Component: Experience },
  { id: 'portfolio', key: 'portfolio', Component: Portfolio },
  { id: 'kontakt', key: 'contact', Component: Contact },
]
