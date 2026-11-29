import { useEffect } from 'react'

// Per-page cursor setting. Pages call usePageCursor('dot') to swap the yellow
// star for the small dot (styles in global.css); leaving the page restores
// the star. Touch devices never get a custom cursor either way.
export function usePageCursor(kind) {
  useEffect(() => {
    if (!kind || kind === 'star') return undefined
    const root = document.documentElement
    root.dataset.cursor = kind
    return () => {
      delete root.dataset.cursor
    }
  }, [kind])
}
