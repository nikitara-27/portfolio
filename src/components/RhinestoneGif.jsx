import { useEffect, useRef, useState } from 'react'

// A 1×1 transparent GIF: shows nothing but keeps the <img> (and its alt text)
// in place, while the CSS size holds the space so the layout doesn't jump.
const EMPTY = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

// Rhinestone script that "writes itself" when it scrolls into view.
//
// Nothing shows until at least half the image is on screen; then the
// play-once GIF loads with a cache-busting query so it always starts from the
// first frame, draws itself once and stays on its last frame. It only plays
// the first time it comes into view on each page visit. With reduced motion
// the finished-frame PNG shows straight away instead.
//
// gif: play-once GIF; final: PNG of the finished last frame.
function RhinestoneGif({ gif, final, alt, className, width, height }) {
  const ref = useRef(null)
  const [src, setSrc] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? final : EMPTY,
  )

  useEffect(() => {
    const img = ref.current
    if (!img || src !== EMPTY) return undefined

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect() // first time only
        setSrc(`${gif}?t=${Date.now()}`)
      },
      { threshold: 0.5 },
    )
    io.observe(img)
    return () => io.disconnect()
    // Runs once per mount (each page visit); later src changes must not
    // re-arm the observer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gif])

  return <img ref={ref} src={src} alt={alt} className={className} width={width} height={height} decoding="async" />
}

export default RhinestoneGif
