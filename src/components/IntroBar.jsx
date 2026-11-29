import styles from './IntroBar.module.css'

// Figma "Intro bar" (Landing 516:814, Play 531:391): an H1 statement on the
// left and up to three short facts bottom-right, one confetti dot each.
// facts: [{ text, color }]
function IntroBar({ children, facts = [] }) {
  return (
    <section className={`container ${styles.intro}`}>
      <h1 className={`${styles.statement} t-h1`}>{children}</h1>
      {facts.length > 0 && (
        <ul className={`${styles.facts} t-body-sm`}>
          {facts.map(({ text, color }) => (
            <li key={text} className={styles.fact}>
              <span className={styles.factDot} style={{ background: color }} aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default IntroBar
