import Reveal from '../components/Reveal.jsx'
import Picture from '../components/Picture.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { useContent } from '../hooks/useLanguage.js'
import useCardTilt from '../hooks/useCardTilt.js'
import styles from './Portfolio.module.css'

// Portfolio: project cards with image, tags and link.
function Portfolio() {
  const { portfolio } = useContent()
  const tilt = useCardTilt()
  return (
    <div>
      <SectionHeading eyebrow={portfolio.eyebrow}>
        {portfolio.title}
      </SectionHeading>
      <ul className={styles.grid}>
        {portfolio.projects.map((project, i) => (
          <Reveal
            as="li"
            key={project.id}
            className={styles.item}
            // id as key: same in every language, so a language switch keeps the node
            delay={i + 1}
            depth={1 + i * 0.4}
          >
            <div className={styles.card} data-lit="surface" {...tilt}>
              <div className={styles.image} data-lit="inset" data-lit-overlay>
                <Picture
                  src={project.image}
                  alt={`${portfolio.previewAlt} ${project.title}`}
                />
              </div>
              <h3>{project.title}</h3>
              <p>{project.text}</p>
              <ul className={styles.tags}>
                {project.tags.map((tag) => (
                  <li key={tag.id}>{tag.label}</li>
                ))}
              </ul>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer noopener"
                className={styles.link}
              >
                {portfolio.linkLabel}
                <span className={styles.srOnly}>: {project.title}</span> ↗
              </a>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}

export default Portfolio
