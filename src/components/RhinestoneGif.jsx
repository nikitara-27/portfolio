import { useEffect, useRef, useState } from 'react'

// The rhinestone "writes itself" GIFs loop forever, which would keep them
// moving indefinitely (WCAG 2.2.2). This plays the GIF once when it scrolls
// into view, then settles on its finished still frame. With reduced motion it
// shows only the still.
//
// gif / still: URLs of the animation and its final frame; duration: one play
// of the GIF in ms.
function RhinestoneGif({ gif, still, duration, alt, className, width, height }) {
  const ref = useRef(null)
  const [src, setSrc] = useState(still)

  useEffect(() => {
    const img = ref.current
    if (!img || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let timer
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        setSrc(gif)
        timer = setTimeout(() => setSrc(still), duration)
      },
      { threshold: 0.5 },
    )
    io.observe(img)
    return () => {
      io.disconnect()
      clearTimeout(timer)
    }
  }, [gif, still, duration])

  return <img ref={ref} src={src} alt={alt} className={className} width={width} height={height} decoding="async" />
}

export default RhinestoneGif
