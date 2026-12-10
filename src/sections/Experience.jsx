import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { useContent } from '../hooks/useLanguage.js'
import styles from './Experience.module.css'

// Experience: entries as a timeline.
function Experience() {
  const { experience } = useContent()
  return (
    <div>
      <SectionHeading eyebrow={experience.eyebrow}>
        {experience.title}
      </SectionHeading>
      <ul className={styles.list}>
        {experience.entries.map((entry, i) => (
          <Reveal
            as="li"
            // id as key: same in every language, so a language switch keeps the node
            key={entry.id}
            delay={i + 1}
            depth={1 + i * 0.4}
            className={styles.entry}
          >
            <p className={styles.period}>{entry.period}</p>
            <div>
              <h3>{entry.role}</h3>
              <p className={styles.company}>{entry.company}</p>
              <p>{entry.text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}

export default Experience
