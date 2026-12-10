import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { skills } from '../data/content.js'
import styles from './Skills.module.css'

// Skills: groups of tags.
function Skills() {
  return (
    <div>
      <SectionHeading eyebrow={skills.eyebrow}>{skills.title}</SectionHeading>
      <div className={styles.groups}>
        {skills.groups.map((group, i) => (
          <Reveal
            key={group.name}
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
