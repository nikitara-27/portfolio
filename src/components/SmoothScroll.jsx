import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { setLenis } from '../lib/lenis'
import { CENSE_PATH } from '../config/hidden'

gsap.registerPlugin(ScrollTrigger)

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

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)

    const update = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
      lenis.destroy()
      setLenis(null)
    }
  }, [native])

  return null
}

export default SmoothScroll
