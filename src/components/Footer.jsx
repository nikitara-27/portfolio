import { useEffect, useRef } from 'react'
import { initConfettiFooter } from '../lib/confettiFooter'
import { EMAIL, INSTAGRAM_URL, LINKEDIN_URL } from '../data/contact'
import RhinestoneGif from './RhinestoneGif'
import styles from './Footer.module.css'
const YEAR = new Date().getFullYear()
const PHONE_QUERY = '(max-width: 767.98px)'

// Figma "Footer" (504:190): a frosted film bar over tissue paper. The tissue
// is drawn by confettiFooter.js (reacts to cursor, touch and tilt; click or
// tap = confetti burst; respects prefers-reduced-motion). Text on the film is
// always #141414.
function Footer() {
  const footerRef = useRef(null)
  const filmRef = useRef(null)
  const bottomRef = useRef(null)

  useEffect(() => {
    const root = footerRef.current
    const isPhone = () => window.matchMedia(PHONE_QUERY).matches
    const rel = (el) => {
      const base = root.getBoundingClientRect()
      const r = el.getBoundingClientRect()
      return { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height }
    }
    // On phones, tissue may sit softly behind the frosted card, but never
    // directly behind the "Say hi!" GIF, the link text or the pill text.
    // Desktop keeps its original free placement.
    const avoid = () => {
      if (!isPhone()) return []
      const film = filmRef.current
      return [film.querySelector('img'), film.querySelector('ul'), ...bottomRef.current.children].map(rel)
    }
    const confetti = initConfettiFooter(root, { avoid, count: () => (isPhone() ? 22 : null) })
    if (import.meta.env.DEV) root.__confetti = confetti // for checking in dev tools

    // Re-spread whenever anything inside changes size: the GIF loading, web
    // fonts swapping in, or the layout switching between desktop and mobile.
    // (The footer's own size changes are handled inside the script.)
    let frame = 0
    const refresh = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => confetti.refresh())
    }
    const ro = new ResizeObserver(refresh)
    ;[filmRef.current, bottomRef.current, filmRef.current.querySelector('ul')].forEach((el) => ro.observe(el))
    const gif = filmRef.current.querySelector('img')
    gif.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)

    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      gif.removeEventListener('load', refresh)
      confetti.destroy()
    }
  }, [])

  return (
    <footer ref={footerRef} className={styles.footer}>
      <div ref={filmRef} className={styles.film}>
        <RhinestoneGif
          gif="/assets/say-hi-once.gif"
          final="/assets/say-hi-final.png"
          alt="Say hi!"
          width="214"
          height="110"
          className={styles.sayHi}
        />

        <nav aria-label="Footer" className={styles.nav}>
          <ul className={`${styles.links} t-ui`}>
            <li>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                LinkedIn
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}>Email</a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                Instagram
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div ref={bottomRef} className={`${styles.bottom} t-body-sm`}>
        <p className={styles.pill}>© {YEAR} Niki Taradash</p>
        <p className={styles.pill}>Made with love and lots of matcha!</p>
      </div>
    </footer>
  )
}

export default Footer
