import { useEffect } from 'react'
import Picture from './Picture'
import { sized } from '../lib/images'
import { useMediaQuery } from '../hooks/useMediaQuery'
import styles from './CenseHero.module.css'

// The animated, cursor-reactive Cense hero (public/assets/cense-hero.js, a
// self-contained <cense-hero> web component). The script is loaded on first
// use, so its ~450 KB stays out of the main bundle. It pauses its looping
// animations offscreen, runs its spring only while the cursor moves, cleans
// up when removed, and stops its loops under prefers-reduced-motion.
// Bump ?v= whenever the file is replaced so browsers fetch the new copy.
const SCRIPT_SRC = '/assets/cense-hero.js?v=3'

// Touch screens and phones get a still image of it at rest instead: the live
// one is a 1920 × 1080 stack of 3D layers and big embedded screenshots,
// too heavy for a phone's memory, and its cursor effect needs a mouse.
const STATIC = '(hover: none), (max-width: 767px)'

const SIZED = '/assets/cense/sized'
// The resting frame, rendered at the two shapes it's shown in.
const FRAMES = {
  // Project cards (724 × 480).
  card: {
    image: sized([`${SIZED}/cense-hero-card-720.webp`, 720], [`${SIZED}/cense-hero-card-1200.webp`, 1200], [`${SIZED}/cense-hero-card-1600.webp`, 1600]),
    sizes: '(max-width: 767px) 100vw, (max-width: 1488px) 42vw, 602px',
  },
  // The case study hero (1488 × 820).
  page: {
    image: sized([`${SIZED}/cense-hero-page-720.webp`, 720], [`${SIZED}/cense-hero-page-1600.webp`, 1600]),
    sizes: '100vw',
  },
}

function loadScript() {
  if (customElements.get('cense-hero') || document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return
  const script = document.createElement('script')
  script.src = SCRIPT_SRC
  script.async = true
  document.head.appendChild(script)
}

// `fill` makes it cover its positioned parent instead of sizing to 16:9.
// frame: which shape the still image is cut to ('card' or 'page').
// priority: the still image is above the fold (load it right away).
function CenseHero({ alt, fill = false, frame = 'card', priority = false }) {
  const still = useMediaQuery(STATIC)

  useEffect(() => {
    if (!still) loadScript()
  }, [still])

  if (still) {
    const { image, sizes } = FRAMES[frame]
    return (
      <Picture
        image={image}
        sizes={sizes}
        alt={alt}
        className={`${styles.still} ${fill ? styles.fill : ''}`}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    )
  }
  return <cense-hero alt={alt} className={fill ? styles.fill : undefined} />
}

export default CenseHero
