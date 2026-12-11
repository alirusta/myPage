import styles from './Picture.module.css'

// Shows the image or, while none is set in the content files, a placeholder.
// decorative: a second copy of the same picture (e.g. the colour layer), hidden
// from assistive tech
function Picture({ src, alt, className = '', decorative = false }) {
  if (!src) {
    return (
      <div
        className={`${styles.placeholder} ${className}`}
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : alt}
        aria-hidden={decorative || undefined}
      />
    )
  }
  return (
    <img
      className={`${styles.image} ${className}`}
      src={src}
      alt={decorative ? '' : alt}
      aria-hidden={decorative || undefined}
      loading="lazy"
    />
  )
}

export default Picture
