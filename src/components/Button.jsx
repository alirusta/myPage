import styles from './Button.module.css'

// Link styled as a button (primary or ghost).

/**
 * @param {object} props
 * @param {string} props.href
 * @param {'primary' | 'ghost'} [props.variant='primary']
 * @param {boolean} [props.external=false] opens in a new tab
 */
function Button({
  href,
  variant = 'primary',
  external = false,
  children,
  ...props
}) {
  const rel = external ? { target: '_blank', rel: 'noreferrer noopener' } : {}
  return (
    <a
      href={href}
      className={`${styles.button} ${styles[variant]}`}
      {...rel}
      {...props}
    >
      {children}
    </a>
  )
}

export default Button
