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
      <Reveal className={styles.picture} depth={1.6}>
        <Picture src={about.image} alt={about.imageAlt} />
      </Reveal>
      <div>
        <SectionHeading eyebrow={about.eyebrow}>{about.title}</SectionHeading>
        {about.paragraphs.map((text, i) => (
          <Reveal
            as="p"
            // index as key: the text changes with the language, the item doesn't
            key={i}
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
