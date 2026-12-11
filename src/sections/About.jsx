import Reveal from '../components/Reveal.jsx'
import Picture from '../components/Picture.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { useContent } from '../hooks/useLanguage.js'
import styles from './About.module.css'

// About: portrait and text.
function About() {
  const { about } = useContent()
  return (
    <div className={styles.about}>
      <Reveal
        className={styles.picture}
        depth={1.6}
        // cover: the edge light and sheen are drawn on top, so they also work
        // once a real photo is inside
        data-lit="surface"
        data-lit-cover
      >
        {/* grey picture, with the same picture in colour on top. The colour
            layer is masked to a soft circle around the light (see the CSS) */}
        <Picture
          src={about.image}
          alt={about.imageAlt}
          className={styles.grey}
        />
        <Picture
          src={about.image}
          alt=""
          decorative
          className={styles.colour}
        />
      </Reveal>
      <div>
        <SectionHeading eyebrow={about.eyebrow}>{about.title}</SectionHeading>
        {about.paragraphs.map(({ id, text }, i) => (
          <Reveal
            as="p"
            // id as key: same in every language, so a language switch keeps the node
            key={id}
            delay={i + 1}
            depth={1.2 + i * 0.4}
            className={styles.text}
          >
            {text}
          </Reveal>
        ))}
      </div>
    </div>
  )
}

export default About
