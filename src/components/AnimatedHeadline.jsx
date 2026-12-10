import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import BlurText from './react-bits/BlurText.jsx'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery.js'
import { useLanguage } from '../hooks/useLanguage.js'

// Tagline in the hero. On first load the words come in one by one (BlurText
// from React Bits). On a language switch the whole line crossfades in about
// 200 ms instead, without replaying the word stagger.
// With reduced motion just the plain text, no animation.

// Same layout as BlurText (flex row of words), but static
const WRAP = { display: 'flex', flexWrap: 'wrap' }
const WORD = { display: 'inline-block' }

function StaticWords({ text, className }) {
  const words = text.split(' ')
  return (
    <p className={className} style={WRAP}>
      {words.map((word, i) => (
        <span key={i} style={WORD}>
          {i < words.length - 1 ? `${word}\u00A0` : word}
        </span>
      ))}
    </p>
  )
}

// Both versions sit in the same grid cell, so they overlap while crossfading
const STACK = { display: 'grid' }
const LAYER = { gridArea: '1 / 1' }

function AnimatedHeadline({ text, className }) {
  const reduced = usePrefersReducedMotion()
  const { lang } = useLanguage()
  // The stagger only plays for the language the page was loaded in, and only
  // until the first switch
  const [firstLang] = useState(lang)
  const [switched, setSwitched] = useState(false)
  if (!switched && lang !== firstLang) setSwitched(true)

  if (reduced) return <p className={className}>{text}</p>

  const stagger = !switched && lang === firstLang
  return (
    <div style={STACK}>
      <AnimatePresence initial={false}>
        <motion.div
          key={lang}
          style={LAYER}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          {stagger ? (
            <BlurText
              text={text}
              className={className}
              delay={120}
              animateBy="words"
            />
          ) : (
            <StaticWords text={text} className={className} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default AnimatedHeadline
