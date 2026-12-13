import Reveal from './Reveal.jsx'
import styles from './SectionHeading.module.css'

// Section header.

function SectionHeading({ children }) {
  return (
    <Reveal className={styles.heading}>
      <h2>{children}</h2>
    </Reveal>
  )
}

export default SectionHeading
