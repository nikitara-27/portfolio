import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Tag from './Tag'
import styles from './ProjectCard.module.css'

// Figma "Project card" (504:169): cover with an index tab, mono project name
// with a blue arrow, a one-line summary, and tags. With `href` the whole card
// is one link and hovering the cover shows a "View case study →" pill that
// follows the cursor (Figma 516:967); without it (case study coming soon) the
// card is plain and has no arrow. Without `image` the cover shows the
// #F2F2F0 placeholder.
function ProjectCard({ href, index, title, description, tags = [], image, imageAlt = '', priority = false }) {
  const pillRef = useRef(null)

  // Positions the pill at the cursor without re-rendering.
  const movePill = (e) => {
    const pill = pillRef.current
    if (!pill) return
    const rect = e.currentTarget.getBoundingClientRect()
    pill.style.setProperty('--x', `${e.clientX - rect.left}px`)
    pill.style.setProperty('--y', `${e.clientY - rect.top}px`)
  }

  const body = (
    <>
      <div className={styles.cover} onPointerMove={href ? movePill : undefined}>
        {image ? (
          <img
            src={image}
            alt={imageAlt}
            className={styles.image}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
          />
        ) : (
          <span className={`${styles.placeholder} t-body-sm`}>Cover image / device mockup</span>
        )}
        {index && (
          <span className={`${styles.index} t-tag`} aria-hidden="true">
            {index}
          </span>
        )}
        {href && (
          <span ref={pillRef} className={`${styles.hoverPill} t-body-sm`} aria-hidden="true">
            View case study →
          </span>
        )}
      </div>

      <div className={styles.titleRow}>
        <h3 className={`${styles.title} t-card`}>{title}</h3>
        {href && (
          <span className={`${styles.arrow} t-body`} aria-hidden="true">
            →
          </span>
        )}
      </div>

      <p className={`${styles.description} t-body-lg`}>{description}</p>

      {tags.length > 0 && (
        <ul className={styles.tags} aria-label="Tags">
          {tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
      )}
    </>
  )

  return href ? (
    <Link to={href} className={styles.card}>
      {body}
    </Link>
  ) : (
    <article className={styles.card}>{body}</article>
  )
}

export default ProjectCard
