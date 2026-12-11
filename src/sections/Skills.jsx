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
            // id as key: same in every language, so a language switch keeps the node
            key={group.id}
            delay={i + 1}
            depth={1 + i * 0.4}
            className={styles.group}
            data-lit="surface"
          >
            <h3>{group.name}</h3>
            <ul className={styles.list}>
              {group.items.map((item) => (
                <li key={item.id} data-lit="inset">
                  {item.label}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

export default Skills
