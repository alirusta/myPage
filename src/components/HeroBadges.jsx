import { heroBadges, moreCount } from '../data/credentials.js'
import { useContent } from '../hooks/useLanguage.js'
import styles from './HeroBadges.module.css'

// One row of six small badges under the hero text, each linking to its entry
// on the credentials page, plus a quiet link to all of them.
function HeroBadges() {
  const { hero } = useContent()
  return (
    <div className={styles.row}>
      <ul className={styles.list} aria-label={hero.badgesLabel}>
        {heroBadges.map((badge) => (
          <li key={badge.id}>
            <a href={`/credentials#${badge.id}`} className={styles.badge}>
              <img
                src={badge.image}
                alt={`${badge.name}, ${badge.issuer}`}
                width="36"
                height="36"
                decoding="async"
              />
            </a>
          </li>
        ))}
      </ul>
      <a href="/credentials" className={styles.more}>
        +{moreCount} · {hero.allCredentials} <span aria-hidden="true">→</span>
      </a>
    </div>
  )
}

export default HeroBadges
