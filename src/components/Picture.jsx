import styles from './Picture.module.css'

// Shows the image or, while none is set in the content files, a placeholder
function Picture({ src, alt, className = '' }) {
  if (!src) {
    return (
      <div
        className={`${styles.placeholder} ${className}`}
        role="img"
        aria-label={alt}
      />
    )
  }
  return (
    <img
      className={`${styles.image} ${className}`}
      src={src}
      alt={alt}
      loading="lazy"
    />
  )
}

export default Picture
