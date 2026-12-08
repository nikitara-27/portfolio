import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../Footer'
import Picture from '../Picture'
import { getLenis } from '../../lib/lenis'
import { isHiddenPath } from '../../config/hidden'
import { CASE_STUDIES_ID, useWorkLinkHandler } from '../../hooks/useWorkLinkHandler'
import styles from './CaseStudyPage.module.css'

// Figma "Case study template — FINAL" (530:297): header (back link, label,
// headline, meta row), full-width hero, then a sticky contents list beside a
// ~900px column of numbered sections, a Next project link and the footer.
//
// sections: [{ id, title, navTitle?, content }] — numbered 01, 02, …
//   automatically. navTitle: a different name in the contents list.
//   content can also be a function ({ heading }) => node, for a section that
//   places its own numbered heading (e.g. inside a sticky stage).
// meta: [{ label, value, href? }]
// hero: { src, alt } (omit for the #F2F2F0 placeholder), or heroContent: any
//   element that fills the hero frame (e.g. <CenseHero fill />).
// summary: optional [{ label, text }] shown in a tint strip under the hero.
// metaFit: lay the meta row out at natural widths (one line on desktop)
//   instead of equal columns; for rows with long values.
// className: extra class on <main> for page-specific styles.
// next: { href, title, description, shortDescription, image, imageAlt, cover? }
//   image: a URL or a sized image (Picture: phones get its small copy).
//   cover: an element shown instead of the image (e.g. the animated Cense hero).
//   shortDescription: 2–4 words shown in place of the title on phones.
function CaseStudyPage({
  label,
  title,
  meta = [],
  metaFit = false,
  hero,
  heroContent,
  summary,
  sections,
  next,
  className,
}) {
  const activeId = useActiveSection(sections)
  const listRef = useRef(null)
  const handleWorkClick = useWorkLinkHandler()
  const atEnd = useContentsRow(listRef, activeId)

  const goTo = (e, id) => {
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = getLenis()
    // Lenis honours the section's scroll-margin-top (clears the sticky nav).
    if (lenis) lenis.scrollTo(el, { immediate: reduce })
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <>
      <main id="main" tabIndex={-1} className={className}>
        <header className={`container ${styles.header}`}>
          {/* Back to the landing page's case studies, like the nav link. */}
          <Link to={`/#${CASE_STUDIES_ID}`} className={`${styles.back} t-body-sm`} onClick={handleWorkClick}>
            ← All work
          </Link>
          <p className={`${styles.label} t-label`}>
            <span className={styles.labelDot} aria-hidden="true" />
            Case study · {label}
          </p>
          <h1 className={`${styles.title} t-display`}>{title}</h1>
          <dl className={`${styles.meta} ${metaFit ? styles.metaFit : ''}`}>
            {meta.map(({ label: name, value, href }) => (
              <div key={name} className={styles.metaItem}>
                <dt className="t-label">{name}</dt>
                <dd className="t-ui">
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className={styles.metaLink}>
                      {value} <span aria-hidden="true">↗</span>
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <div className={`container ${styles.hero}`}>
          {heroContent ? (
            <div className={`${styles.heroImage} ${styles.heroFrame}`}>{heroContent}</div>
          ) : hero ? (
            <img src={hero.src} alt={hero.alt} className={styles.heroImage} fetchPriority="high" />
          ) : (
            <div className={`${styles.heroImage} ${styles.placeholder} t-body-sm`}>Hero mockup</div>
          )}
        </div>

        {summary && (
          <div className={`container ${styles.summaryWrap}`}>
            <dl className={styles.summary}>
              {summary.map(({ label: name, text }) => (
                <div key={name} className={styles.summaryItem}>
                  <dt className="t-ui">{name}</dt>
                  <dd className="t-body">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        <div className={`container ${styles.body}`}>
          <nav className={styles.contents} aria-label="Contents">
            <p className={`${styles.contentsLabel} t-label`}>Contents</p>
            {/* On phones this is a sticky, sideways-scrolling row (see CSS). */}
            <ol ref={listRef} className={styles.contentsList} data-at-end={atEnd || undefined}>
              {sections.map(({ id, title: sectionTitle, navTitle }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={`${styles.contentsLink} t-body-sm`}
                    aria-current={activeId === id ? 'location' : undefined}
                    onClick={(e) => goTo(e, id)}
                  >
                    <span className={styles.contentsDot} aria-hidden="true" />
                    {navTitle ?? sectionTitle}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className={styles.column}>
            {sections.map(({ id, title: sectionTitle, content }, i) => {
              const heading = (
                <h2 id={`${id}-title`} className={styles.sectionHeading}>
                  <span className={`${styles.sectionNumber} t-card`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className="t-h2">{sectionTitle}</span>
                </h2>
              )
              return (
                <section key={id} id={id} className={styles.section} aria-labelledby={`${id}-title`}>
                  {typeof content === 'function' ? (
                    content({ heading })
                  ) : (
                    <>
                      {heading}
                      {content}
                    </>
                  )}
                </section>
              )
            })}
          </div>
        </div>

        {/* No Next project card for a project hidden in src/config/hidden.js. */}
        {next && !isHiddenPath(next.href) && (
          <div className={`container ${styles.next}`}>
            <Link to={next.href} className={styles.nextLink} aria-label={`Next project: ${next.title}`}>
              {/* Plain pass-through on desktop; on phones a 112 × 80 frame that
                  shows the whole image. */}
              <span className={styles.nextThumb}>
                {next.cover ? (
                  <span className={`${styles.nextCover} ${styles.nextCoverFill}`}>{next.cover}</span>
                ) : next.image ? (
                  <Picture image={next.image} sizes="280px" className={styles.nextCover} loading="lazy" decoding="async" />
                ) : (
                  <span className={`${styles.nextCover} ${styles.placeholder} t-body-sm`}>Cover</span>
                )}
              </span>
              <span className={styles.nextText}>
                <span className={`${styles.nextLabel} t-label`}>Next project</span>
                <span className={`${styles.nextTitle} t-card`}>{next.title}</span>
                {/* Phones show this instead of the title. */}
                {next.shortDescription && <span className={styles.nextShort}>{next.shortDescription}</span>}
                <span className={`${styles.nextDescription} t-h2`}>{next.description}</span>
              </span>
              <span className={`${styles.nextArrow} t-h2`} aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}

// Mobile contents row: reports whether it's scrolled to its end (so the
// right-edge fade can go), and slides the current section's link into view
// as the page scrolls. Does nothing when the list isn't scrollable (desktop).
// "At the end" = the last link fully in view, watched by an observer (no
// scroll listener).
function useContentsRow(listRef, activeId) {
  const [atEnd, setAtEnd] = useState(true)

  useEffect(() => {
    const list = listRef.current
    const last = list?.lastElementChild
    if (!last) return undefined
    const io = new IntersectionObserver(([entry]) => setAtEnd(entry.intersectionRatio >= 0.98), {
      root: list,
      threshold: [0.9, 0.98, 1],
    })
    io.observe(last)
    return () => io.disconnect()
  }, [listRef])

  useEffect(() => {
    const list = listRef.current
    if (!list || list.scrollWidth <= list.clientWidth) return
    const link = list.querySelector('[aria-current="location"]')
    if (!link) return
    const left = link.offsetLeft
    const right = left + link.offsetWidth
    if (left >= list.scrollLeft && right <= list.scrollLeft + list.clientWidth) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollTo({ left: Math.max(0, left - 24), behavior: reduce ? 'auto' : 'smooth' })
  }, [listRef, activeId])

  return atEnd
}

// The last section whose top has passed a line 30% down the viewport is the
// current one in the contents list. An observer watches that line, so this
// only runs when a section crosses it (no scroll listener).
function useActiveSection(sections) {
  const [activeId, setActiveId] = useState(sections[0]?.id)

  useEffect(() => {
    const els = sections.map(({ id }) => document.getElementById(id)).filter(Boolean)
    const update = () => {
      const line = window.innerHeight * 0.3
      let current = els[0]?.id
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id
      }
      setActiveId(current)
    }
    // A thin band at 30% of the viewport height.
    const io = new IntersectionObserver(update, { rootMargin: '-30% 0px -69% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [sections])

  return activeId
}

export default CaseStudyPage
