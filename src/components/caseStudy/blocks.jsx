import { useEffect, useRef, useState } from 'react'
import Lightbox from '../Lightbox'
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

// Grey panel with a mono label and an H2 question. label={null} drops the
// label (when the question already starts "How might we").
export function HowMightWe({ children, label = 'How might we' }) {
  return (
    <figure className={styles.hmw}>
      {label && <figcaption className={`${styles.hmwLabel} t-label`}>{label}</figcaption>}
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

// Muted, looping video that autoplays inline, with no controls and nothing to
// tap: tapping it on a phone neither pauses it nor opens fullscreen. With
// reduced motion it doesn't play and shows its first frame (or `poster`).
const PREFERS_REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

function LoopingVideo({ src, poster, label, className, style, wrapClassName }) {
  const ref = useRef(null)
  const [reduced] = useState(() => window.matchMedia(PREFERS_REDUCED_MOTION).matches)

  // React sets `muted` as a property after mount, which some mobile browsers
  // check too late for autoplay; make sure it's muted, then start it.
  useEffect(() => {
    const video = ref.current
    if (!video || reduced) return
    video.muted = true
    video.play().catch(() => {})
  }, [reduced])

  return (
    <div className={`${styles.videoWrap} ${wrapClassName ?? ''}`}>
      <video
        ref={ref}
        className={`${styles.video} ${className ?? ''}`}
        style={style}
        // "#t=0.001" makes Safari paint the first frame while it's paused.
        src={reduced && !poster ? `${src}#t=0.001` : src}
        poster={poster}
        autoPlay={!reduced}
        muted
        loop
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        preload={reduced ? 'metadata' : 'auto'}
        aria-label={label}
      />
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
function MediaItem({ image, video, poster, alt = '', placeholder, className, aspectRatio, crop, badge, bordered }) {
  const frameClass = `${className} ${bordered ? styles.bordered : ''}`
  let media
  if (video && crop) {
    media = (
      <div className={`${frameClass} ${styles.cropFrame}`} style={{ aspectRatio: crop.contentAspectRatio }}>
        <LoopingVideo
          src={video}
          poster={poster}
          label={alt}
          className={styles.cropped}
          wrapClassName={styles.cropFill}
          style={{ width: `${crop.scale}%`, left: `-${crop.left}%`, top: `-${crop.top}%` }}
        />
      </div>
    )
  } else if (video) {
    media = <LoopingVideo src={video} poster={poster} label={alt} className={frameClass} style={aspectRatio ? { aspectRatio } : undefined} />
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

// Open columns (3 across), each under a thin rule: a title or a big value,
// then a short grey line. No boxes.
export function Columns({ items }) {
  return (
    <ul className={styles.columns}>
      {items.map(({ title, value, text }) => (
        <li key={`${title ?? value}-${text}`} className={`${styles.columnItem} ${value ? styles.columnStat : ''}`}>
          {value && <p className={`${styles.columnValue} t-h2`}>{value}</p>}
          {title && <h3 className={`${styles.columnTitle} t-h4`}>{title}</h3>}
          <p className={`${styles.columnText} t-body-sm`}>{text}</p>
        </li>
      ))}
    </ul>
  )
}

// A pull quote in the case accent colour, with an optional grey lead-in
// question above it and an attribution line below. size: 'lg' (H2) or 'md'.
export function PullQuote({ question, children, cite, size = 'lg' }) {
  return (
    <figure className={styles.pullQuote}>
      {question && <p className={`${styles.pullQuestion} t-body`}>{question}</p>}
      <blockquote className={`${styles.pullText} ${size === 'lg' ? 't-h2' : 't-h3'}`}>
        <p>{children}</p>
      </blockquote>
      {cite && <figcaption className={`${styles.pullCite} t-body-sm`}>{cite}</figcaption>}
    </figure>
  )
}

// An image that opens larger in a lightbox when clicked (zoom-in cursor).
// The button's name is the image's alt text plus "open larger".
function ZoomButton({ onOpen, className, children }) {
  return (
    <button type="button" className={`${styles.zoom} ${className ?? ''}`} onClick={onOpen} aria-haspopup="dialog">
      {children}
      <span className="visually-hidden"> (open larger)</span>
    </button>
  )
}

// A row of phone screens joined by arrows, each with a short label. All
// screens are the same height so the labels line up. On phones the row
// scrolls sideways. Each screen opens in a lightbox with previous/next
// arrows (and ← →) to step through them.
export function Journey({ steps, caption }) {
  const [open, setOpen] = useState(null)
  const step = open === null ? null : steps[open]
  return (
    <figure className={styles.journeyFigure}>
      <ol className={styles.journey}>
        {steps.map(({ image, alt, label }, i) => (
          <li key={label} className={styles.journeyStep}>
            <ZoomButton className={styles.journeyShot} onOpen={() => setOpen(i)}>
              <img src={image} alt={alt} className={styles.journeyImage} loading="lazy" />
            </ZoomButton>
            <span className={`${styles.journeyLabel} t-body-sm`}>{label}</span>
          </li>
        ))}
      </ol>
      {caption && <figcaption className={`${styles.caption} t-body-sm`}>{caption}</figcaption>}
      <Lightbox
        open={step !== null}
        onClose={() => setOpen(null)}
        label="Research journey screens"
        caption={step && `${open + 1} of ${steps.length} · ${step.label}`}
        onPrev={open > 0 ? () => setOpen(open - 1) : undefined}
        onNext={open !== null && open < steps.length - 1 ? () => setOpen(open + 1) : undefined}
      >
        {step && <img src={step.image} alt={step.alt} />}
      </Lightbox>
    </figure>
  )
}

// One side of a before → after pair. A plain image opens in a lightbox;
// `content` (an interactive phone) is shown as is.
function BeforeAfterSide({ image, alt, label, position, content, note }) {
  const [open, setOpen] = useState(false)
  return (
    <figure className={styles.baItem}>
      {content ? (
        <span className={styles.baPhone}>{content}</span>
      ) : (
        <ZoomButton className={styles.baPhone} onOpen={() => setOpen(true)}>
          <img src={image} alt={alt} className={styles.baImage} style={position ? { objectPosition: position } : undefined} loading="lazy" />
        </ZoomButton>
      )}
      <figcaption className={`${styles.baLabel} t-body-sm`}>
        {label}
        {note && <span className={`${styles.baNote} t-body-xs`}>{note}</span>}
      </figcaption>
      {!content && (
        <Lightbox open={open} onClose={() => setOpen(false)} label={label} caption={label}>
          {/* Same crop as on the page when the screenshot is taller than a
              phone screen (it may carry notes above and below). */}
          <img
            src={image}
            alt={alt}
            style={position ? { aspectRatio: '220 / 476', objectFit: 'cover', objectPosition: position } : undefined}
          />
        </Lightbox>
      )}
    </figure>
  )
}

// Before → after phone screens on a soft grey backdrop, each labelled.
// Each side: { image, alt, label, position?, content?, note? } (position =
// object-position, for screenshots taller than the phone frame; content
// replaces the image with any element that fills the frame; note is a small
// hint under the label). Plain images open larger when clicked.
export function BeforeAfter({ before, after }) {
  return (
    <div className={styles.beforeAfter}>
      <BeforeAfterSide {...before} />
      <span className={`${styles.baArrow} t-h3`} aria-hidden="true">
        →
      </span>
      <BeforeAfterSide {...after} />
    </div>
  )
}
