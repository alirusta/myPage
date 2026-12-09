import Reveal from './Reveal.jsx'
import styles from './SectionHeading.module.css'

function SectionHeading({ eyebrow, children }) {
  return (
    <Reveal className={styles.heading}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2>{children}</h2>
    </Reveal>
  )
}

export default SectionHeading
