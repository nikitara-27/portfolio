import { useEffect, useRef, useState } from 'react'
import Lightbox from '../Lightbox'
import PhoneDemo from './PhoneDemo'
import { REDUCED_MOTION, useMediaQuery } from '../../hooks/useMediaQuery'
import styles from './cense.module.css'

// The "autoplay + click to explore" pattern for the Cense case study phones.
// - 768px and up: `demo` autoplays (PhoneDemo). It pauses offscreen or while
//   the browser tab is hidden and resumes where it was; opening the lightbox
//   stops it cleanly, and closing it starts over from the first screen. With
//   reduced motion it just shows the first screen.
// - Under 768px: no autoplay (and none of its code runs): the first screen,
//   still, with a small "Tap to explore" label. Only that one small image
//   loads.
// The whole phone is one button that opens renderExplore(reduced) in the
// lightbox (its full-size screens load only then).
const STILL = '(max-width: 767px)'

function usePageVisible() {
  const [shown, setShown] = useState(() => typeof document === 'undefined' || !document.hidden)
  useEffect(() => {
    const update = () => setShown(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  return shown
}

// Plays while at least half of it is on screen and the tab is showing.
function AutoplayPhone({ demo, wrapRef, stopped }) {
  const pageVisible = usePageVisible()
  const [visible, setVisible] = useState(false)
  const mode = stopped ? 'stop' : visible && pageVisible ? 'play' : 'pause'

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return undefined
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [wrapRef])

  return <PhoneDemo demo={demo} mode={mode} />
}

// The first screen, still, with its pinned tab bar and the hint.
function StillPhone({ demo }) {
  const first = demo.screens.find((s) => s.id === demo.steps[0].screen)
  const image = first.still ?? first.image
  return (
    <div className={`${styles.phone} ${styles.demo}`} aria-hidden="true">
      <div className={styles.demoLayer} data-first="">
        <div className={styles.demoContent}>
          <img src={image} alt="" className={styles.flowShot} loading="lazy" decoding="async" draggable="false" />
        </div>
      </div>
      <span className={styles.demoBars}>
        <span
          className={styles.demoBar}
          data-first=""
          style={{ backgroundImage: `url(${image})`, height: typeof first.tabBar === 'number' ? `${first.tabBar}cqw` : first.tabBar }}
        />
      </span>
      <span className={`${styles.tapHint} t-body-xs`}>Tap to explore</span>
    </div>
  )
}

function DemoPhone({ label, dialogLabel, caption, demo, renderExplore }) {
  const reduced = useMediaQuery(REDUCED_MOTION)
  const still = useMediaQuery(STILL)
  const wrapRef = useRef(null)
  const [open, setOpen] = useState(false)

  return (
    <>
      <div ref={wrapRef} className={styles.flowWrap}>
        {still ? <StillPhone demo={demo} /> : <AutoplayPhone demo={demo} wrapRef={wrapRef} stopped={reduced || open} />}
        <button type="button" className={styles.flowOpen} onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={label} />
      </div>
      <Lightbox open={open} onClose={() => setOpen(false)} label={dialogLabel} caption={caption}>
        <div className={styles.flowLarge}>{renderExplore(reduced)}</div>
      </Lightbox>
    </>
  )
}

// Caption under an autoplaying phone. Under 768px the phone carries its own
// "Tap to explore" label, so there's no caption.
export function DemoPhoneNote() {
  const still = useMediaQuery(STILL)
  const touch = useMediaQuery('(hover: none)')
  if (still) return null
  return touch ? 'Tap to explore it yourself.' : 'Click to explore it yourself.'
}

export default DemoPhone
