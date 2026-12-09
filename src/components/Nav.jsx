import styles from './Nav.module.css'

function Nav({ items, active, horizontal, onNavigate }) {
  const handleClick = (event, id) => {
    event.preventDefault()
    onNavigate(id)
  }

  return (
    <nav
      aria-label="Seitennavigation"
      className={`${styles.nav} ${horizontal ? styles.bar : styles.dots}`}
    >
      <ul>
        {items.map((item, i) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={i === active ? 'true' : undefined}
              onClick={(event) => handleClick(event, item.id)}
            >
              <span className={styles.label}>{item.label}</span>
              <span className={styles.dot} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Nav
