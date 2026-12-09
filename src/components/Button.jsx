import styles from './Button.module.css'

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
