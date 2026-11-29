import { useEffect, useRef, useState } from 'react'
import Tag from '../Tag'
import styles from './blocks.module.css'

// Content blocks for case study sections (Figma 530:297). Image and video
// slots fall back to the #F2F2F0 placeholder, labelled, until real media is
// added.

export function Paragraph({ children }) {
  return <p className={`${styles.paragraph} t-body`}>{children}</p>
}

// A heading inside a section (e.g. "Visual style guide").
export function Subheading({ children }) {
  return <h3 className={`${styles.subheading} t-h3`}>{children}</h3>
}

// Grey panel with a mono label and an H2 question.
export function HowMightWe({ children }) {
  return (
    <figure className={styles.hmw}>
      <figcaption className={`${styles.hmwLabel} t-label`}>How might we</figcaption>
      <blockquote className={`${styles.hmwQuote} t-h2`}>“{children}”</blockquote>
    </figure>
  )
}

// Plain grey panel for a short standout note (same surface as How might we).
export function Callout({ children }) {
  return <div className={`${styles.callout} t-body`}>{children}</div>
}

// A big number with one line of context.
export function Stat({ value, children }) {
  return (
    <div className={styles.stat}>
      <span className={`${styles.statValue} t-display`}>{value}</span>
      <p className={`${styles.statText} t-body`}>{children}</p>
    </div>
  )
}

export function TagList({ tags }) {
  return (
    <ul className={styles.tags}>
      {tags.map((tag) => (
        <li key={tag}>
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  )
}

function Placeholder({ label, className, style }) {
  return (
    <div className={`${styles.placeholder} ${className} t-body-sm`} style={style}>
      {label}
    </div>
  )
}

// Three columns: artifact image, PHASE n, title, text.
export function Phases({ phases }) {
  return (
    <ol className={styles.phases}>
      {phases.map(({ title, text, image, imageAlt = '' }, i) => (
        <li key={title} className={styles.phase}>
          {image ? (
            <img src={image} alt={imageAlt} className={styles.phaseImage} loading="lazy" />
          ) : (
            <Placeholder label="Artifact" className={styles.phaseImage} />
          )}
          <p className={`${styles.phaseLabel} t-label`}>Phase {i + 1}</p>
          <h3 className={`${styles.phaseTitle} t-h4`}>{title}</h3>
          <p className={`${styles.phaseText} t-body-sm`}>{text}</p>
        </li>
      ))}
    </ol>
  )
}

// Muted, looping video that only plays while on screen, with a Pause/Play
// button (moving content needs a way to stop it — WCAG 2.2.2). Once paused it
// stays paused. With reduced motion it doesn't autoplay and shows the
// browser's own controls instead.
function LoopingVideo({ src, label, className, style, wrapClassName }) {
  const ref = useRef(null)
  const userPausedRef = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const video = ref.current
    if (!video || reduced) return undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPausedRef.current) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.25 },
    )
    io.observe(video)
    return () => io.disconnect()
  }, [reduced])

  const toggle = () => {
    const video = ref.current
    if (video.paused) {
      userPausedRef.current = false
      video.play().catch(() => {})
    } else {
      userPausedRef.current = true
      video.pause()
    }
  }

  return (
    <div className={`${styles.videoWrap} ${wrapClassName ?? ''}`}>
      <video
        ref={ref}
        className={className}
        style={style}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        controls={reduced}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {!reduced && (
        <button
          type="button"
          className={`${styles.videoToggle} t-tag`}
          onClick={toggle}
          aria-label={playing ? `Pause video: ${label}` : `Play video: ${label}`}
        >
          {playing ? 'Pause' : 'Play'}
        </button>
      )}
    </div>
  )
}

// One image, video or placeholder.
// aspectRatio: overrides the slot's default shape (use the media's own ratio
// for things that mustn't be cropped, like tables or full-page screenshots).
// crop: for recordings with black bars baked in — { contentAspectRatio,
// scale, left, top } (percentages) scales and shifts the video so the bars
// fall outside the frame.
// badge: a short label pinned to the top-left corner.
function MediaItem({ image, video, alt = '', placeholder, className, aspectRatio, crop, badge, bordered }) {
  const frameClass = `${className} ${bordered ? styles.bordered : ''}`
  let media
  if (video && crop) {
    media = (
      <div className={`${frameClass} ${styles.cropFrame}`} style={{ aspectRatio: crop.contentAspectRatio }}>
        <LoopingVideo
          src={video}
          label={alt}
          className={styles.cropped}
          wrapClassName={styles.cropFill}
          style={{ width: `${crop.scale}%`, left: `-${crop.left}%`, top: `-${crop.top}%` }}
        />
      </div>
    )
  } else if (video) {
    media = <LoopingVideo src={video} label={alt} className={frameClass} style={aspectRatio ? { aspectRatio } : undefined} />
  } else if (image) {
    media = (
      <img
        src={image}
        alt={alt}
        className={frameClass}
        style={aspectRatio ? { aspectRatio } : undefined}
        loading="lazy"
      />
    )
  } else {
    media = <Placeholder label={placeholder} className={frameClass} style={aspectRatio ? { aspectRatio } : undefined} />
  }
  if (!badge) return media
  return (
    <div className={styles.badgeWrap}>
      {media}
      <span className={`${styles.badge} t-tag`}>{badge}</span>
    </div>
  )
}

// Full-width image or video (900 × 540 by default) with a one-line caption.
export function Media({ caption, ...item }) {
  return (
    <figure className={styles.media}>
      <MediaItem {...item} placeholder="Final screen / video" className={styles.mediaLarge} />
      {caption && <figcaption className={`${styles.caption} t-body-sm`}>{caption}</figcaption>}
    </figure>
  )
}

// Two details side by side (438 × 320 by default), each with an optional
// caption, plus an optional caption for the pair.
export function MediaPair({ items, caption }) {
  return (
    <figure className={styles.media}>
      <div className={styles.pair}>
        {items.map(({ caption: itemCaption, ...item }, i) => (
          <div key={i} className={styles.pairItem}>
            <MediaItem {...item} placeholder="Detail" className={styles.mediaDetail} />
            {itemCaption && <p className={`${styles.caption} t-body-sm`}>{itemCaption}</p>}
          </div>
        ))}
      </div>
      {caption && <figcaption className={`${styles.caption} t-body-sm`}>{caption}</figcaption>}
    </figure>
  )
}

// A grid of images (3 per row by default) with one caption.
export function MediaGrid({ items, aspectRatio, columns = 3, caption }) {
  return (
    <figure className={styles.media}>
      <div className={styles.grid} style={{ '--columns': columns }}>
        {items.map((item, i) => (
          <MediaItem key={i} {...item} aspectRatio={aspectRatio} placeholder="Image" className={styles.mediaGridItem} />
        ))}
      </div>
      {caption && <figcaption className={`${styles.caption} t-body-sm`}>{caption}</figcaption>}
    </figure>
  )
}

// Rows of "title — text", each under a rule. text can be a string or an
// array of paragraphs.
export function Reflection({ items }) {
  return (
    <dl className={styles.reflection}>
      {items.map(({ title, text }) => (
        <div key={title} className={styles.reflectionRow}>
          <dt className={`${styles.reflectionTitle} t-h4`}>{title}</dt>
          <dd className={`${styles.reflectionText} t-ui`}>
            {[].concat(text).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}
