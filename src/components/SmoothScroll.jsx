import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { setLenis } from '../lib/lenis'
import { CENSE_PATH } from '../config/hidden'

// Pages that keep the browser's own scrolling. The Cense case study's sticky
// scroll sections need native scrolling to stay stiff: eased scrolling made
// the content around them float and bounce on a trackpad.
const NATIVE_SCROLL_PATHS = [CENSE_PATH]

function SmoothScroll() {
  const { pathname } = useLocation()
  const native = NATIVE_SCROLL_PATHS.includes(pathname.replace(/\/$/, ''))

  useEffect(() => {
    if (native) return undefined
    // Smooth (eased) scrolling is motion: skip it entirely for people who've
    // asked for reduced motion, leaving the browser's normal scrolling.
    // Everything that scrolls the page falls back to native scrolling when
    // getLenis() is null.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    // Touch screens: Lenis leaves touch scrolling native anyway, so skip it
    // and the animation-frame loop that drives it.
    if (window.matchMedia('(hover: none)').matches) return undefined

    // autoRaf: Lenis runs its own animation-frame loop (stopped by destroy();
    // browsers pause it while the tab is hidden).
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      autoRaf: true,
    })

    setLenis(lenis)

    return () => {
      lenis.destroy()
      setLenis(null)
    }
  }, [native])

  return null
}

export default SmoothScroll
