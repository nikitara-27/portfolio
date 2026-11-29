import sparkle from '../assets/icons/ui/sparkle.svg'
import styles from './SectionHeader.module.css'

// Figma "Section header" (504:165): sparkle, mono caps label, dotted rule.
// `as` sets the heading level so each page keeps a sensible outline.
function SectionHeader({ as: Heading = 'h2', children, id }) {
  return (
    <div className={styles.header}>
      <img src={sparkle} alt="" width="18" height="18" className={styles.sparkle} />
      <Heading id={id} className={`${styles.label} t-label`}>
        {children}
      </Heading>
      <span className={styles.rule} aria-hidden="true" />
    </div>
  )
}

export default SectionHeader
