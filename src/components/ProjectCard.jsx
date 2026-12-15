import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Picture from './Picture'
import { CARD_SIZES } from '../config/projectImages'
import styles from './ProjectCard.module.css'

// Figma "Landing — FINAL (A)" project card (692:2898): cover with a 6px
// radius and 1px outline, a grey name row with a blue arrow, the outcome
// headline, and one grey meta line ("UX research · Design system · 2026").
// With `href` the whole card is one link and hovering the cover shows a
// "View case study →" pill that follows the cursor (Figma 516:967).
// `award` goes first in the meta line, in the accent colour with a decorative
// star; when the line is too long for the card, it gets a line of its own.
// `comingSoon` cards show a "Coming soon" label instead of the arrow and are
// not links. `image` is a URL or a sized image ({ src, phone, srcSet }, see
// Picture). `cover` replaces the image with any element (e.g. an animated
// hero); without either the cover shows the #F2F2F0 placeholder.
function ProjectCard({
  href,
  title,
  description,
  meta,
  award,
  image,
  imageAlt = '',
  cover,
  comingSoon = false,
  priority = false,
}) {
  const pillRef = useRef(null)
  const isLink = Boolean(href) && !comingSoon

  // Positions the pill at the cursor without re-rendering.
  const movePill = (e) => {
    const pill = pillRef.current
    if (!pill) return
    const rect = e.currentTarget.getBoundingClientRect()
    pill.style.setProperty('--x', `${e.clientX - rect.left}px`)
    pill.style.setProperty('--y', `${e.clientY - rect.top}px`)
  }

  let coverContent = cover
  if (!coverContent) {
    coverContent = image ? (
      <Picture
        image={image}
        sizes={CARD_SIZES}
        alt={imageAlt}
        className={styles.image}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    ) : (
      <span className={`${styles.placeholder} t-body-sm`}>Cover image / device mockup</span>
    )
  }

  const body = (
    <>
      <div className={styles.cover} onPointerMove={isLink ? movePill : undefined}>
        {coverContent}
        {isLink && (
          <span ref={pillRef} className={`${styles.hoverPill} t-body-sm`} aria-hidden="true">
            View case study →
          </span>
        )}
      </div>

      <div className={styles.titleRow}>
        <h3 className={`${styles.title} t-body-sm`}>{title}</h3>
        {comingSoon && <span className={`${styles.comingSoon} t-label`}>Coming soon</span>}
        {isLink && (
          <span className={`${styles.arrow} t-body`} aria-hidden="true">
            →
          </span>
        )}
      </div>

      <p className={`${styles.description} t-body-lg`}>{description}</p>

      {meta && !award && <p className={`${styles.meta} t-body-sm`}>{meta}</p>}
      {meta && award && (
        <p className={`${styles.meta} ${styles.metaWithAward} t-body-sm`}>
          <span className={styles.metaItems}>
            <span className={styles.award}>
              <span aria-hidden="true">★ </span>
              {award}
            </span>
            <span className={styles.metaRest}>{meta}</span>
          </span>
        </p>
      )}
    </>
  )

  return isLink ? (
    <Link to={href} className={styles.card}>
      {body}
    </Link>
  ) : (
    <article className={styles.card} aria-disabled={comingSoon ? 'true' : undefined}>
      {body}
    </article>
  )
}

export default ProjectCard
