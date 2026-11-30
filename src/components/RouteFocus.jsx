import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

const SITE = 'Niki Taradash'

// Page titles, so each page is identifiable in tabs, history and screen readers.
const TITLES = {
  '/': `${SITE} — Product Designer`,
  '/about': `About — ${SITE}`,
  '/resume': `Resume — ${SITE}`,
  '/play': `Play — ${SITE}`,
  '/work/homeward': `Homeward case study — ${SITE}`,
  '/work/bostonhacks': `BostonHacks case study — ${SITE}`,
  '/work/immigrationenforcementreporter': `Immigration Enforcement Reporter case study — ${SITE}`,
}

// Sets the page title on every route change and, after client-side
// navigation (not the first load), moves focus to the new page's <main> so
// keyboard and screen-reader users start at the new content instead of on
// the link they just used.
function RouteFocus() {
  const { pathname } = useLocation()
  const firstRender = useRef(true)

  useEffect(() => {
    document.title = TITLES[pathname] ?? SITE
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])

  return null
}

export default RouteFocus
