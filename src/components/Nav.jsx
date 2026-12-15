import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router-dom'
import { getLenis } from '../lib/lenis'
import { CASE_STUDIES_ID, useWorkLinkHandler } from '../hooks/useWorkLinkHandler'
import { PLAY_PATH, SHOW_PLAY } from '../config/hidden'
import styles from './Nav.module.css'

// Play only appears while it's switched on (src/config/hidden.js).
const LINKS = [
  { page: 'Case studies', to: `/#${CASE_STUDIES_ID}` },
  ...(SHOW_PLAY ? [{ page: 'Play', to: PLAY_PATH }] : []),
  { page: 'About', to: '/about' },
]

// Matches the mobile breakpoint in Nav.module.css / variables.css.
const DESKTOP_QUERY = '(min-width: 721px)'

// Scroll lock for the open menu: native scrolling and Lenis.
function lockScroll() {
  document.documentElement.style.overflow = 'hidden'
  getLenis()?.stop()
}

function unlockScroll() {
  document.documentElement.style.overflow = ''
  getLenis()?.start()
}

function pageFromPath(pathname) {
  if (pathname === '/' || pathname.startsWith('/work')) return 'Case studies'
  if (pathname.startsWith('/play')) return 'Play'
  if (pathname.startsWith('/about')) return 'About'
  if (pathname.startsWith('/resume')) return 'Resume'
  return null
}

// The link list, shared by the desktop bar and the mobile menu panel.
function NavLinks({ current, onWorkClick, onNavigate, inPanel = false }) {
  const linkClass = inPanel ? `${styles.panelLink} t-h2` : `${styles.link} t-ui`
  return (
    <ul className={inPanel ? styles.panelLinks : styles.links}>
      {LINKS.map(({ page, to }) => (
        <li key={page}>
          <Link
            to={to}
            className={linkClass}
            aria-current={current === page ? 'page' : undefined}
            onClick={(e) => {
              // Close (and unlock scrolling) first, so the smooth scroll to
              // the case studies isn't swallowed by the scroll lock.
              onNavigate?.()
              if (page === 'Case studies') onWorkClick?.(e)
            }}
          >
            {page}
          </Link>
        </li>
      ))}
      {/* Desktop: outlined pill. Mobile menu: a regular link like the others. */}
      <li>
        <Link
          to="/resume"
          className={inPanel ? linkClass : `${styles.resume} t-ui`}
          aria-current={current === 'Resume' ? 'page' : undefined}
          onClick={() => onNavigate?.()}
        >
          Resume <span aria-hidden="true">→</span>
        </Link>
      </li>
    </ul>
  )
}

// Contents of the open mobile menu: its own bar (wordmark + Close) and the
// links. Rendered inside the modal <dialog> by Nav, and on its own (inert) by
// the /components preview to show the open state statically.
export function MobileMenuPanel({ current, onClose, onHomeClick, onWorkClick, closeButtonRef }) {
  return (
    <div className={styles.panel}>
      <div className={styles.panelBar}>
        <Link to="/" className={`${styles.wordmark} t-h4`} onClick={onHomeClick}>
          Niki Taradash
        </Link>
        <button ref={closeButtonRef} type="button" className={`${styles.menuButton} t-ui`} onClick={onClose}>
          Close
        </button>
      </div>
      <nav aria-label="Main" className={styles.panelNav}>
        <NavLinks current={current} onWorkClick={onWorkClick} onNavigate={onClose} inPanel />
      </nav>
    </div>
  )
}

// Figma "Nav" (node 531:603). Four states: Work / Play / About put an accent
// dot under the current link; Resume fills the Resume button black.
// On mobile the links move into a full-screen menu: a modal <dialog> portaled
// to <body>. showModal() puts it in the browser's top layer, so no ancestor's
// overflow, transform or z-index can clip or cover it, and the page behind is
// inert (Escape closes it). Page scrolling is locked while it's open.
//
// `page` overrides the state derived from the URL, and `layout` ('mobile' /
// 'desktop') pins one layout regardless of width — both for the /components
// preview; normally they're left out.
function Nav({ page, layout, onHomeClick }) {
  const { pathname } = useLocation()
  const current = page ?? pageFromPath(pathname)
  const handleWorkClick = useWorkLinkHandler()
  const dialogId = useId()
  const dialogRef = useRef(null)
  const menuButtonRef = useRef(null)
  const closeButtonRef = useRef(null)

  // The menu remembers the path it was opened on, so it closes itself
  // whenever the route changes.
  const [openOnPath, setOpenOnPath] = useState(null)
  const menuOpen = openOnPath === pathname
  const openMenu = () => setOpenOnPath(pathname)
  const closeMenu = () => {
    setOpenOnPath(null)
    unlockScroll()
  }

  // Keep the <dialog> in sync with state.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (menuOpen && !dialog.open) {
      dialog.showModal()
      closeButtonRef.current?.focus()
    } else if (!menuOpen && dialog.open) {
      dialog.close()
      menuButtonRef.current?.focus({ preventScroll: true })
    }
  }, [menuOpen])

  // Lock page scrolling while the menu is open. The cleanup also covers the
  // menu closing because the route changed, or Nav unmounting.
  useEffect(() => {
    if (!menuOpen) return undefined
    lockScroll()
    return unlockScroll
  }, [menuOpen])

  // If the window grows to desktop width while open, close the menu (the
  // desktop bar takes over).
  useEffect(() => {
    if (!menuOpen || layout === 'mobile') return undefined
    const mq = window.matchMedia(DESKTOP_QUERY)
    const onChange = () => {
      if (mq.matches) setOpenOnPath(null)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [menuOpen, layout])

  const handleHomeClick = () => {
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
    onHomeClick?.()
    closeMenu()
  }

  return (
    <header className={styles.nav} data-layout={layout}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={`${styles.wordmark} t-h4`} onClick={handleHomeClick}>
          Niki Taradash
        </Link>

        <nav aria-label="Main" className={styles.desktopNav}>
          <NavLinks current={current} onWorkClick={handleWorkClick} />
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className={`${styles.menuButton} t-ui`}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          aria-controls={dialogId}
          onClick={openMenu}
        >
          Menu
        </button>
      </div>

      {/* The closed menu dialog lives in <body>; the build-time page render
          (scripts/prerender.mjs) has no document, so it's added in the browser only. */}
      {typeof document !== 'undefined' && createPortal(
        <dialog
          ref={dialogRef}
          id={dialogId}
          className={styles.dialog}
          aria-label="Menu"
          // Fires for Escape and for close() — keeps state in sync either way
          // and returns focus to the Menu button.
          onClose={() => {
            setOpenOnPath(null)
            menuButtonRef.current?.focus({ preventScroll: true })
          }}
        >
          <MobileMenuPanel
            current={current}
            onClose={closeMenu}
            onHomeClick={handleHomeClick}
            onWorkClick={handleWorkClick}
            closeButtonRef={closeButtonRef}
          />
        </dialog>,
        document.body,
      )}
    </header>
  )
}

export default Nav
