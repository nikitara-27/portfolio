import styles from './FilterBar.module.css'

// Figma "Work header" (516:827) / "Gallery header" (531:404): a heading with
// a count on the left, filter pills on the right, under a rule. The selected
// pill fills black.
function FilterBar({ heading, headingId, count, filters, selected, onSelect, label = 'Filter' }) {
  return (
    <div className={styles.bar}>
      <h2 id={headingId} className={`${styles.heading} t-body-sm`}>
        {heading} ({count})
      </h2>
      <div className={styles.filters} role="group" aria-label={label}>
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            className={`${styles.filter} t-tag`}
            aria-pressed={selected === name}
            onClick={() => onSelect(name)}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}

export default FilterBar
