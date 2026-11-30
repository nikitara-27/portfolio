import { useCallback, useEffect, useRef, useState } from 'react'
import Footer from '../components/Footer'
import RhinestoneGif from '../components/RhinestoneGif'
import SectionHeader from '../components/SectionHeader'
// Instax scan (with its white border), served from /public. The previous
// portrait is kept at src/assets/images/niki-taradash1.jpg to switch back.
const PHOTO = '/assets/niki_kijitora.jpg'
import { HIDDEN } from '../config/hidden'
import styles from './About.module.css'

// Bio, as supplied by Niki (replaces the Figma frame's short bio).
const BIO = [
  'I am a senior graphic design and advertising dual-degree student at Boston University.',
  "Looking back on my childhood, I'd spend a month in Japan every summer attending the local elementary and middle school. Not only did that experience provide the ground work to my identity, but also an understanding of the simplicity and intentionality of Japanese design.",
  'As a product designer, I bring that practice into my work. When designing for users and thinking through their needs for functionality and usability, there is no room for clutter. Looking ahead, I want every product I build to feel like it was made with the same care.',
]

// Copy from the Figma "About — FINAL (option 1 + journey)" frame (519:1201).
// Photos aren't added yet, so every chapter shows the #F2F2F0 placeholder.
const CHAPTERS = [
  {
    title: 'Summers in Japan',
    text: 'Local school every summer taught me how much care lives in everyday things.',
  },
  {
    title: 'Collector era',
    text: 'Stationery, stickers, confetti — I’ve always gravitated to small, delightful things.',
  },
  { title: 'Graphic design @ BU', text: 'Type, layout and print. Learning to make things intentional.' },
  { title: 'Intro to web design', text: 'The class that pulled me toward interfaces and the people using them.' },
  { title: 'Spark!, BostonHacks & internships', text: 'Designing for real users, clients and teams.' },
  { title: 'Next', text: 'Looking for my first product design role — new grad 2027.', isNext: true },
]

// Side-scrolling chapter track with ←/→ buttons. Each button is dark while it
// can move and turns light (disabled) at that end, as in Figma.
function JourneyTrack() {
  const trackRef = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const update = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setAtStart(el.scrollLeft <= 1)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1)
  }, [])

  useEffect(() => {
    const el = trackRef.current
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [update])

  const step = (direction) => {
    const el = trackRef.current
    const panel = el.firstElementChild
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: direction * (panel.offsetWidth + gap), behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <>
      <div className={styles.journeyHeader}>
        <div className={styles.journeyIntro}>
          <h3 className={`${styles.journeyTitle} t-h1`}>Connecting the dots</h3>
          <p className={`${styles.journeySubtitle} t-ui`}>
            How a kid with a sticker collection became a product designer. Scroll sideways →
          </p>
        </div>
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.control}
            aria-label="Previous chapter"
            aria-controls="journey-track"
            disabled={atStart}
            onClick={() => step(-1)}
          >
            ←
          </button>
          <button
            type="button"
            className={styles.control}
            aria-label="Next chapter"
            aria-controls="journey-track"
            disabled={atEnd}
            onClick={() => step(1)}
          >
            →
          </button>
        </div>
      </div>

      {/* Focusable so keyboard users can scroll it with the arrow keys. */}
      <ol
        id="journey-track"
        ref={trackRef}
        className={styles.track}
        tabIndex={0}
        aria-label="Design journey chapters"
        data-lenis-prevent-wheel
      >
        {CHAPTERS.map(({ title, text, isNext }, i) => (
          <li key={title} className={styles.panel}>
            <div className={styles.connector} aria-hidden="true">
              <span className={`${styles.dot} ${isNext ? styles.dotNext : ''}`} />
              <span className={styles.line} />
            </div>
            <span className={`${styles.chapter} t-tag`}>Ch. {i + 1}</span>
            <div className={`${styles.photo} t-body-sm`}>Photo</div>
            <h4 className={`${styles.panelTitle} t-h3`}>{title}</h4>
            <p className={`${styles.panelText} t-body-sm`}>{text}</p>
          </li>
        ))}
      </ol>
    </>
  )
}

function About() {
  return (
    <>
      <main id="main" tabIndex={-1}>
        <section className={`container ${styles.hero}`}>
          <div className={styles.heroText}>
            <h1 className={styles.niki}>
              <RhinestoneGif
                gif="/assets/niki-script-once.gif"
                final="/assets/niki-script-final.png"
                alt="Niki"
                width="720"
                height="290"
                className={styles.nikiImg}
              />
            </h1>
            <p className={`${styles.statement} t-h1`}>
              I’m a product designer who believes the small details are where delight lives.
            </p>
            <div className={`${styles.bio} t-body`}>
              {BIO.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <img
            src={PHOTO}
            alt="Niki sipping an iced matcha, Instax photo."
            className={styles.portrait}
            width="629"
            height="980"
          />
        </section>

        {HIDDEN.showConnectingTheDots && (
          <section className={`container ${styles.journey}`} aria-labelledby="journey-label">
            <SectionHeader id="journey-label">My design journey</SectionHeader>
            <JourneyTrack />
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}

export default About
