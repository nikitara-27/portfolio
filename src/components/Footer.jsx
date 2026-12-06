import { useEffect, useRef, useState } from 'react'
import { EMAIL, INSTAGRAM_URL, LINKEDIN_URL, RESUME_PDF_URL } from '../data/contact'
import styles from './Footer.module.css'

const YEAR = new Date().getFullYear()
const COPIED_MS = 2000

// The cats (trimmed from the 1000px PNGs, 2× their largest size on screen).
const CAT_LOAF = '/assets/images/cat-loaf.webp' // 488 × 300
const CAT_SITTING = '/assets/images/cat-sitting.webp' // 906 × 834
// A 1px transparent GIF: what screens under 1024px get instead of the
// sitting cat, so they never download it.
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

const LINKS = [
  { label: 'Email', href: `mailto:${EMAIL}?subject=Hi%20Niki`, email: true },
  { label: 'Resume', href: RESUME_PDF_URL, newTab: true },
  { label: 'LinkedIn', href: LINKEDIN_URL, newTab: true },
  { label: 'Instagram', href: INSTAGRAM_URL, newTab: true },
]

// Site footer: a white strip where a loaf cat naps on the top edge of the
// Sky (tint) footer, then "Say hi" with four link rows, a sitting cat on
// the right (1024px and up), and the sign-off. Both cats are decorative.
// Email also copies the address (for anyone without a mail app) and says so;
// the address itself is never shown.
function Footer() {
  const footerRef = useRef(null)
  const [copied, setCopied] = useState(false)
  const copiedTimer = useRef(0)

  // The loaf fades in and settles 6px the first time the footer comes into
  // view. Only hidden once this runs, and not at all with reduced motion.
  useEffect(() => {
    const footer = footerRef.current
    if (!footer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    footer.dataset.loaf = 'waiting'
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        footer.dataset.loaf = 'in'
        io.disconnect()
      },
      { threshold: 0.2 },
    )
    io.observe(footer)
    return () => {
      io.disconnect()
      delete footer.dataset.loaf
    }
  }, [])

  useEffect(() => () => clearTimeout(copiedTimer.current), [])

  // Lets the mailto: link open as usual, and copies the address too.
  const copyEmail = () => {
    navigator.clipboard
      ?.writeText(EMAIL)
      .then(() => {
        setCopied(true)
        clearTimeout(copiedTimer.current)
        copiedTimer.current = setTimeout(() => setCopied(false), COPIED_MS)
      })
      .catch(() => {})
  }

  return (
    <footer ref={footerRef} className={styles.footer}>
      <div className={styles.sky}>
        <div className={`container ${styles.inner}`}>
          <img
            src={CAT_LOAF}
            alt=""
            aria-hidden="true"
            width="488"
            height="300"
            loading="lazy"
            decoding="async"
            className={styles.loaf}
          />

          <div className={styles.main}>
            <div className={styles.say}>
              <h2 className={styles.heading}>Say hi</h2>
              <nav aria-label="Footer">
                <ul className={styles.links}>
                  {LINKS.map(({ label, href, newTab, email }) => (
                    <li key={label} className={styles.item}>
                      <a
                        href={href}
                        className={styles.row}
                        onClick={email ? copyEmail : undefined}
                        {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        <span className={styles.word}>{label}</span>
                        {newTab && <span className="visually-hidden"> (opens in a new tab)</span>}
                        <span className={styles.arrow} aria-hidden="true">
                          ↗
                        </span>
                      </a>
                      {email && (
                        <span role="status" aria-live="polite" className={styles.copied}>
                          {copied ? 'Email copied' : ''}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* 1024px and up only; smaller screens get the blank GIF instead. */}
            <picture className={styles.sitting}>
              <source media="(min-width: 1024px)" srcSet={CAT_SITTING} width="906" height="834" />
              <img src={BLANK} alt="" aria-hidden="true" width="906" height="834" loading="lazy" decoding="async" />
            </picture>
          </div>

          <div className={styles.signoff}>
            <p>© {YEAR} Niki Taradash</p>
            <p>Made with love and lots of matcha</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
