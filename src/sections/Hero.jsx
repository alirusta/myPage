import Reveal from '../components/Reveal.jsx'
import AnimatedHeadline from '../components/AnimatedHeadline.jsx'
import Button from '../components/Button.jsx'
import HeroBadges from '../components/HeroBadges.jsx'
import SocialLinks from '../components/SocialLinks.jsx'
import { useHorizontal, useNav } from '../components/layoutContext.js'
import { useContent } from '../hooks/useLanguage.js'
import styles from './Hero.module.css'

// Intro: name, tagline and the two buttons to portfolio and contact.

function Hero() {
  const { hero } = useContent()
  const { goTo } = useNav()
  const horizontal = useHorizontal()

  // Same as the nav: no native anchor jump, goTo works out the position
  const jump = (id) => (event) => {
    event.preventDefault()
    goTo(id)
  }

  return (
    <div className={styles.hero}>
      <Reveal as="p" className={styles.eyebrow}>
        {/* each part stays on one line, so a narrow screen breaks after the dots
            (no-break space before the dot keeps it at the line end) */}
        {hero.eyebrow.split(' · ').map((part, i) => (
          <span key={part}>
            {i > 0 && '\u00a0· '}
            <span className={styles.nowrap}>{part}</span>
          </span>
        ))}
      </Reveal>
      <Reveal as="h1" delay={1} depth={1.3}>
        {hero.name}
      </Reveal>
      <Reveal delay={2} depth={1.6}>
        <AnimatedHeadline text={hero.tagline} className={styles.tagline} />
      </Reveal>
      <Reveal as="p" delay={3} depth={1.9} className={styles.text}>
        {hero.text}
      </Reveal>
      <Reveal delay={4} depth={2} className={styles.badges}>
        <HeroBadges />
      </Reveal>
      <Reveal delay={5} depth={2.2} className={styles.actions}>
        <Button href="#portfolio" onClick={jump('portfolio')} data-lit="rim">
          {hero.primaryCta}
        </Button>
        <Button
          href="#contact"
          variant="ghost"
          onClick={jump('contact')}
          data-lit="surface"
        >
          {hero.secondaryCta}
        </Button>
        {/* icons wrap together as a pair */}
        <span className={styles.social}>
          <SocialLinks />
        </span>
      </Reveal>
      <p className={styles.hint} aria-hidden="true">
        {hero.scrollHint} {horizontal ? '→' : '↓'}
      </p>
    </div>
  )
}

export default Hero
