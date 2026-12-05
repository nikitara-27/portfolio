import { useEffect } from 'react'
import styles from './CenseHero.module.css'

// The animated, cursor-reactive Cense hero (public/assets/cense-hero.js, a
// self-contained <cense-hero> web component). The script is loaded on first
// use, so its ~230 KB stays out of the main bundle. It stops its looping
// animations and cursor effect under prefers-reduced-motion.
// Bump ?v= whenever the file is replaced so browsers fetch the new copy.
const SCRIPT_SRC = '/assets/cense-hero.js?v=3'

function loadScript() {
  if (customElements.get('cense-hero') || document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return
  const script = document.createElement('script')
  script.src = SCRIPT_SRC
  script.async = true
  document.head.appendChild(script)
}

// `fill` makes it cover its positioned parent instead of sizing to 16:9.
function CenseHero({ alt, fill = false }) {
  useEffect(loadScript, [])
  return <cense-hero alt={alt} className={fill ? styles.fill : undefined} />
}

export default CenseHero
