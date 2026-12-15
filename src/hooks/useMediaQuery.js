import { useEffect, useState } from 'react'

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
export const PHONE = '(max-width: 720px)'

// The build-time page render (scripts/prerender.mjs) has no window, so it
// answers as a 390px-wide touch phone with no reduced-motion setting. The
// static HTML is then the phone layout: phones load only the media they keep
// once the app starts, and desktops, which have the memory, swap it for theirs.
const SERVER_WIDTH = 390
function serverMatches(query) {
  return query.split(',').some((part) => {
    const max = part.match(/max-width:\s*(\d+)px/)
    if (max) return SERVER_WIDTH <= Number(max[1])
    const min = part.match(/min-width:\s*(\d+)px/)
    if (min) return SERVER_WIDTH >= Number(min[1])
    if (/hover:\s*none/.test(part) || /pointer:\s*coarse/.test(part)) return true
    return false
  })
}

// True while the media query matches; updates when it changes.
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? serverMatches(query) : window.matchMedia(query).matches,
  )

  useEffect(() => {
    const mql = window.matchMedia(query)
    const update = () => setMatches(mql.matches)
    update()
    mql.addEventListener('change', update)
    return () => mql.removeEventListener('change', update)
  }, [query])

  return matches
}
