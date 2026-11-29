import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { initConfettiFooter } from '../lib/confettiFooter'
import { useWorkLinkHandler } from '../hooks/useWorkLinkHandler'
import { EMAIL, INSTAGRAM_URL, LINKEDIN_URL } from '../data/contact'
import RhinestoneGif from './RhinestoneGif'
import styles from './Footer.module.css'
const YEAR = new Date().getFullYear()

// Figma "Footer" (504:190): a frosted film bar over tissue paper. The tissue
// is drawn by confettiFooter.js (reacts to cursor, touch and tilt; click or
// tap = confetti burst; respects prefers-reduced-motion). Text on the film is
// always #141414.
function Footer() {
  const footerRef = useRef(null)
  const handleWorkClick = useWorkLinkHandler()

  useEffect(() => {
    const confetti = initConfettiFooter(footerRef.current)
    return () => confetti.destroy()
  }, [])

  return (
    <footer ref={footerRef} className={styles.footer}>
      <div className={styles.film}>
        <RhinestoneGif
          gif="/assets/say-hi-transparent.gif"
          still="/assets/say-hi-still.png"
          duration={4500}
          alt="Say hi!"
          width="214"
          height="110"
          className={styles.sayHi}
        />

        <nav aria-label="Footer">
          <ul className={`${styles.links} t-ui`}>
            <li>
              <Link to="/" onClick={handleWorkClick}>
                Work
              </Link>
            </li>
            <li>
              <Link to="/play">Play</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/resume">Resume</Link>
            </li>
            <li>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}>Email</a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
          </ul>
        </nav>

        <a href={`mailto:${EMAIL}`} className={`${styles.emailButton} t-ui`}>
          Email me <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className={`${styles.bottom} t-body-sm`}>
        <p className={styles.pill}>© {YEAR} Niki Taradash</p>
        <p className={styles.pill}>Made with love and lots of matcha!</p>
      </div>
    </footer>
  )
}

export default Footer
