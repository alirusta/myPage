import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { useContent } from '../hooks/useLanguage.js'
import styles from './Skills.module.css'

// Skills: groups of tags.
function Skills() {
  const { skills } = useContent()
  return (
    <div>
      <SectionHeading eyebrow={skills.eyebrow}>{skills.title}</SectionHeading>
      <div className={styles.groups}>
        {skills.groups.map((group, i) => (
          <Reveal
            // index as key: the name changes with the language, the group doesn't
            key={i}
            delay={i + 1}
            depth={1 + i * 0.4}
            className={styles.group}
          >
            <h3>{group.name}</h3>
            <ul className={styles.list}>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

export default Skills
