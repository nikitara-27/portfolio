import { useEffect, useRef, useState } from 'react'
import Lightbox from '../Lightbox'
import Picture from '../Picture'
import Tag from '../Tag'
import { REDUCED_MOTION, useMediaQuery } from '../../hooks/useMediaQuery'
import styles from './blocks.module.css'

// Content blocks for case study sections (Figma 530:297). Image and video
// slots fall back to the #F2F2F0 placeholder, labelled, until real media is
// added.

export function Paragraph({ children }) {
  return <p className={`${styles.paragraph} t-body`}>{children}</p>
}

// A link to another site on its own line (opens in a new tab), e.g. a press recap.
export function ExternalLink({ href, children }) {
  return (
    <p className={`${styles.externalLink} t-ui`}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children} <span aria-hidden="true">↗</span>
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
    </p>
  )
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
// With a title (e.g. "Developer handoff"), it gets a small grey heading and
// roomier padding.
export function Callout({ title, children }) {
  if (!title) return <div className={`${styles.callout} t-body`}>{children}</div>
  return (
    <div className={`${styles.callout} ${styles.calloutTitled}`}>
      <h3 className={`${styles.calloutTitle} t-h4`}>{title}</h3>
      <p className={`${styles.calloutText} t-body`}>{children}</p>
    </div>
  )
}

// Large accent numbers in open columns (an Impact row): each a value and a
// short grey line under a hairline. Stacks on phones.
// countUp: the first time the row is ~40% in view, numeric values ("100%",
// "18") count up from 0 together (COUNT_MS, ease-out) and word values
// ("Live") fade in and rise as the counts finish. The final values are always
// in the HTML (a visually hidden copy for screen readers; the counting copy
// is aria-hidden), each number's box is sized by an invisible copy of its
// final value so nothing shifts, and reduced motion shows the final values.
const COUNT_MS = 1200
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

export function BigStats({ items, countUp = false }) {
  const listRef = useRef(null)

  useEffect(() => {
    const list = listRef.current
    if (!countUp || !list || window.matchMedia(PREFERS_REDUCED_MOTION).matches) return undefined
    const counters = [...list.querySelectorAll('[data-count]')]
    const words = [...list.querySelectorAll('[data-appear]')]
    const show = (p) => {
      counters.forEach((el) => {
        el.textContent = `${Math.round(Number(el.dataset.count) * p)}${el.dataset.suffix}`
      })
    }
    show(0)
    words.forEach((el) => el.setAttribute('data-appear', 'hidden'))

    let frame = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        let wordsShown = false
        const step = (now) => {
          const t = Math.min(1, (now - start) / COUNT_MS)
          const p = easeOutCubic(t)
          show(p)
          // Words appear as soon as the numbers read their final values (the
          // ease-out reaches them a little before the time is up).
          if (!wordsShown && (p >= 0.995 || t === 1)) {
            wordsShown = true
            words.forEach((el) => el.setAttribute('data-appear', 'shown'))
          }
          if (t < 1) frame = requestAnimationFrame(step)
        }
        frame = requestAnimationFrame(step)
      },
      { threshold: 0.4 },
    )
    io.observe(list)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      show(1)
      words.forEach((el) => el.setAttribute('data-appear', ''))
    }
  }, [countUp])

  return (
    <ul ref={listRef} className={styles.bigStats}>
      {items.map(({ value, text }) => {
        const number = /^(\d+)(.*)$/.exec(value)
        return (
          <li key={value} className={styles.bigStat}>
            <p className={styles.bigStatValue}>
              <span className="visually-hidden">{value}</span>
              <span className={styles.bigStatFigure} aria-hidden="true">
                <span className={styles.bigStatSizer}>{value}</span>
                {number ? (
                  <span data-count={number[1]} data-suffix={number[2]}>
                    {value}
                  </span>
                ) : (
                  <span className={styles.bigStatWord} data-appear="">
                    {value}
                  </span>
                )}
              </span>
            </p>
            <p className={`${styles.bigStatText} t-body-sm`}>{text}</p>
          </li>
        )
      })}
    </ul>
  )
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
  const [reduced] = useState(() => typeof window !== 'undefined' && window.matchMedia(PREFERS_REDUCED_MOTION).matches)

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
// picture / sizes: smaller copies shown on the page instead of `image` (a
// sized image, see Picture); `image` (the original) is what the lightbox opens.
function MediaItem({ image, picture, sizes, video, poster, alt = '', placeholder, className, aspectRatio, crop, badge, bordered }) {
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
      <Picture
        image={picture ?? image}
        sizes={sizes}
        alt={alt}
        className={frameClass}
        style={aspectRatio ? { aspectRatio } : undefined}
        loading="lazy"
        decoding="async"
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
// zoom (images only): click to open it larger in the lightbox; a string is
// used as the lightbox caption. The lightbox loads the original only when
// it's opened.
export function Media({ caption, zoom, ...item }) {
  const [open, setOpen] = useState(false)
  const media = <MediaItem {...item} placeholder="Final screen / video" className={styles.mediaLarge} />
  const zoomable = zoom && item.image
  return (
    <figure className={styles.media}>
      {zoomable ? (
        <ZoomButton className={styles.mediaZoom} onOpen={() => setOpen(true)}>
          {media}
        </ZoomButton>
      ) : (
        media
      )}
      {caption && <figcaption className={`${styles.caption} t-body-sm`}>{caption}</figcaption>}
      {zoomable && (
        <Lightbox
          open={open}
          onClose={() => setOpen(false)}
          label={item.alt}
          caption={typeof zoom === 'string' ? zoom : undefined}
        >
          <img src={item.image} alt={item.alt} />
        </Lightbox>
      )}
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

// A row of phone screens joined by arrows, each with a short label. Every
// screen opens in a lightbox with previous / next (buttons, ← →, swipe).
// - 768px and up: a sticky horizontal scroll. The screens are 520px tall and
//   the strip is wider than the column. It pins at the middle of the screen,
//   holds still a moment, then glides left as you scroll (slowed and
//   smoothed, see JourneyScrub), from the first screen on the column's left
//   edge to the last on the page's right margin, holds, then lets go. The
//   current step's label (from the scroll progress) turns accent.
// - Under 768px: a native swipe row (snaps one screen at a time, the next one
//   peeking in) with a "Swipe →" hint that goes after the first swipe.
// - Reduced motion (any width): a native scrollable row with arrow buttons.
const NARROW = '(max-width: 767px)'

export function Journey({ steps, caption }) {
  const [open, setOpen] = useState(null)
  const reduced = useMediaQuery(REDUCED_MOTION)
  const narrow = useMediaQuery(NARROW)
  const step = open === null ? null : steps[open]
  const Strip = !reduced && !narrow ? JourneyScrub : JourneyRow

  return (
    <figure className={styles.journeyFigure}>
      <Strip steps={steps} onOpen={setOpen} withButtons={reduced} />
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

// Each step: { image (the original, opened in the lightbox), thumb? (a smaller
// sized copy for the strip, see Picture), alt, label }.
function JourneyList({ steps, onOpen, listRef, className, eager, onScroll }) {
  return (
    <ol ref={listRef} className={`${styles.journey} ${className}`} onScroll={onScroll}>
      {steps.map(({ image, thumb, alt, label }, i) => (
        <li key={label} className={styles.journeyStep} data-current={(eager && i === 0) || undefined}>
          <ZoomButton className={styles.journeyShot} onOpen={() => onOpen(i)}>
            <Picture image={thumb ?? image} alt={alt} className={styles.journeyImage} loading={eager ? 'eager' : 'lazy'} decoding="async" />
          </ZoomButton>
          <span className={`${styles.journeyLabel} t-body-sm`}>{label}</span>
        </li>
      ))}
    </ol>
  )
}

// Desktop: the sticky strip. It never takes over the wheel or trackpad, and
// the page always scrolls natively (no smooth-scroll library on this page).
// - Pinning is plain CSS: the track's height gives the stage (position:
//   sticky) room to stay put, and it lets go when the track ends.
// - JS only slides the strip sideways (translateX, from scroll progress)
//   and marks the current step's label. The slide eases LERP of the way to
//   the real progress each frame; in the last SNAP of the progress it jumps
//   straight there, so Ask Penny is fully shown before the stage lets go. It never moves anything vertically,
//   sets top / height / margin during a scroll, or scrolls the window.
// - Slower: the strip's travel is spread over SLOW × as much scrolling.
// - A catch: LEAD of the viewport height of scrolling where the strip sits
//   still before it moves, and TAIL after it reaches the end.
// Track height = stage height + LEAD + travel × SLOW + TAIL, where travel =
// strip width − column width (first screen on the column's left edge, last
// on the page's right margin). Measured once the images have loaded and on
// a debounced resize, never mid-scroll.
const SLOW = 1.8
const LEAD = 0.25 // × viewport height
const TAIL = 0.25 // × viewport height
const LERP = 0.15 // per 60fps frame (scaled for other frame rates)
const SNAP = 0.02 // of the progress, at the end

function JourneyScrub({ steps, onOpen }) {
  const trackRef = useRef(null)
  const stageRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    const stage = stageRef.current
    const list = listRef.current
    const items = [...list.children]
    let current = 0 // the step whose label is marked (data-current)
    let travel = 0
    let lead = 0
    let stickyTop = 0
    let frame = 0
    let last = 0
    let shown = 0 // the eased progress the strip is drawn at
    let resizeTimer = 0

    const target = () => {
      const into = stickyTop - track.getBoundingClientRect().top
      const run = travel * SLOW
      return run > 0 ? Math.min(1, Math.max(0, (into - lead) / run)) : 0
    }

    // Moves the strip and marks the current step's label, straight on the
    // elements (no React re-render per frame).
    const draw = () => {
      list.style.transform = `translate3d(${-shown * travel}px, 0, 0)`
      const next = Math.round(shown * (steps.length - 1))
      if (next === current) return
      items[current]?.removeAttribute('data-current')
      items[next]?.setAttribute('data-current', '')
      current = next
    }

    const tick = (now) => {
      frame = 0
      const p = target()
      const dt = last ? Math.min(64, now - last) : 16.7
      last = now
      const gap = p - shown
      if (p >= 1 - SNAP || p <= 0 || Math.abs(gap * travel) <= 0.5) shown = p
      else shown += gap * (1 - Math.pow(1 - LERP, dt / 16.7))
      draw()
      if (shown !== p) frame = requestAnimationFrame(tick)
      else last = 0
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const measure = () => {
      const rect = track.getBoundingClientRect()
      // The stage reaches out to the window's right edge (screens slide in
      // from there); the column's left edge clips them on the left.
      const bleed = Math.max(0, document.documentElement.clientWidth - rect.right)
      stage.style.setProperty('--bleed', `${bleed}px`)
      travel = Math.max(0, list.offsetWidth - rect.width)
      lead = window.innerHeight * LEAD
      stage.style.setProperty('--stage-h', `${stage.offsetHeight}px`)
      track.style.height = `${stage.offsetHeight + lead + travel * SLOW + window.innerHeight * TAIL}px`
      stickyTop = parseFloat(getComputedStyle(stage).top) || 0
      // No glide on load or resize: straight to the right place.
      shown = target()
      draw()
    }

    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(measure, 150)
    }

    let cancelled = false
    measure()
    // Once every image has loaded (they're eager), measure one final time.
    const imgs = [...list.querySelectorAll('img')]
    Promise.all(
      imgs.map((img) =>
        img.complete
          ? null
          : new Promise((done) => {
              img.addEventListener('load', done, { once: true })
              img.addEventListener('error', done, { once: true })
            }),
      ),
    ).then(() => {
      if (!cancelled) measure()
    })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      clearTimeout(resizeTimer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      list.style.transform = ''
      track.style.height = ''
    }
  }, [steps.length])

  return (
    <div ref={trackRef} className={styles.journeyTrack}>
      <div ref={stageRef} className={styles.journeyStage}>
        <JourneyList steps={steps} onOpen={onOpen} listRef={listRef} className={styles.journeyScrub} eager />
      </div>
    </div>
  )
}

// Phones and reduced motion: a native sideways-scrolling row. No scroll
// work in JS beyond hiding the "Swipe →" hint after the first swipe and
// (reduced motion) disabling an arrow at either end; both are set straight
// on the elements, so scrolling never re-renders anything.
function JourneyRow({ steps, onOpen, withButtons }) {
  const listRef = useRef(null)
  const hintRef = useRef(null)
  const prevRef = useRef(null)
  const nextRef = useRef(null)

  const onScroll = () => {
    const el = listRef.current
    if (!el) return
    if (el.scrollLeft > 8) hintRef.current?.setAttribute('data-hidden', '')
    if (prevRef.current) prevRef.current.disabled = el.scrollLeft < 4
    if (nextRef.current) nextRef.current.disabled = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
  }

  // One screen (plus the gap) per press.
  const stepBy = (dir) => {
    const el = listRef.current
    const item = el?.querySelector('li')
    if (!el || !item) return
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    el.scrollBy({ left: dir * (item.offsetWidth + gap), behavior: 'auto' })
  }

  return (
    <div className={styles.journeyRowWrap}>
      <JourneyList steps={steps} onOpen={onOpen} listRef={listRef} className={styles.journeyRow} onScroll={onScroll} />
      {withButtons ? (
        <div className={styles.journeyButtons}>
          <button ref={prevRef} type="button" className={styles.journeyButton} onClick={() => stepBy(-1)} disabled aria-label="Previous screens">
            <span aria-hidden="true">←</span>
          </button>
          <button ref={nextRef} type="button" className={styles.journeyButton} onClick={() => stepBy(1)} aria-label="Next screens">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      ) : (
        <p ref={hintRef} className={`${styles.journeyHint} t-body-sm`} aria-hidden="true">
          Swipe →
        </p>
      )}
    </div>
  )
}

// One side of a before → after pair. A plain image opens in a lightbox;
// `content` (an interactive phone) is shown as is.
function BeforeAfterSide({ image, thumb, alt, label, position, content, note }) {
  const [open, setOpen] = useState(false)
  return (
    <figure className={styles.baItem}>
      {content ? (
        <span className={styles.baPhone}>{content}</span>
      ) : (
        <ZoomButton className={styles.baPhone} onOpen={() => setOpen(true)}>
          <Picture
            image={thumb ?? image}
            alt={alt}
            className={styles.baImage}
            style={position ? { objectPosition: position } : undefined}
            loading="lazy"
            decoding="async"
          />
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
// Each side: { image, thumb?, alt, label, position?, content?, note? } (thumb =
// a smaller sized copy shown on the page, the lightbox opens image; position =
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
