import styles from './Tag.module.css'

// Figma "Tag" (504:151). Uses the outlined look from the project card
// instance (not the component's pastel fill — no pastel fills per CLAUDE.md).
function Tag({ children }) {
  return <span className={`${styles.tag} t-tag`}>{children}</span>
}

export default Tag
