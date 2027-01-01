import Reveal from '../components/Reveal.jsx'
import Picture from '../components/Picture.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { useContent } from '../hooks/useLanguage.js'
import styles from './Portfolio.module.css'

// Portfolio: project cards with image, tags and link.
function Portfolio() {
  const { portfolio } = useContent()
  return (
    <div>
      <SectionHeading>{portfolio.title}</SectionHeading>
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
            <div className={styles.card} data-lit="surface">
              <div className={styles.image} data-lit="inset" data-lit-overlay>
                <Picture
                  src={project.image}
                  alt={
                    project.imageAlt ??
                    portfolio.previewAlt + ' ' + project.title
                  }
                />
              </div>
              <div className={styles.details}>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                <ul className={styles.tags}>
                  {project.tags.map((tag) => (
                    <li key={tag.id}>{tag.label}</li>
                  ))}
                </ul>
                <div className={styles.links}>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {project.demoHref ? 'GitHub' : portfolio.linkLabel}
                    <span className={styles.srOnly}>: {project.title}</span> ↗
                  </a>
                  {project.demoHref && (
                    <a
                      href={project.demoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.link}
                    >
                      {portfolio.demoLabel}
                      <span className={styles.srOnly}>: {project.title}</span> ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}

export default Portfolio
