import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { routeMeta } from '../config/routeMeta'

// Sets the page title and description on every route change (src/config/routeMeta.js)
// and, after client-side navigation (not the first load), moves focus to the
// new page's <main> so keyboard and screen-reader users start at the new
// content instead of on the link they just used.
function RouteFocus() {
  const { pathname } = useLocation()
  const firstRender = useRef(true)

  useEffect(() => {
    const { title, description } = routeMeta(pathname)
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])

  return null
}

export default RouteFocus
