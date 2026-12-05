import { useEffect, useState } from 'react'

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
export const PHONE = '(max-width: 720px)'

// True while the media query matches; updates when it changes.
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const mql = window.matchMedia(query)
    const update = () => setMatches(mql.matches)
    update()
    mql.addEventListener('change', update)
    return () => mql.removeEventListener('change', update)
  }, [query])

  return matches
}
