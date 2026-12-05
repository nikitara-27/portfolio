import { useEffect, useRef, useState } from 'react'
import Lightbox from '../Lightbox'
import PhoneDemo from './PhoneDemo'
import { PHONE, REDUCED_MOTION, useMediaQuery } from '../../hooks/useMediaQuery'
import styles from './cense.module.css'

// The "autoplay + click to explore" pattern for the Cense case study phones.
// On the page, `demo` autoplays (PhoneDemo). It pauses offscreen or while
// the browser tab is hidden and resumes where it was; opening the lightbox
// stops it cleanly, and closing it starts over from the first screen. With
// reduced motion it just shows the first screen. The whole phone is one
// button that opens renderExplore(reduced) in the lightbox.
function usePageVisible() {
  const [shown, setShown] = useState(() => !document.hidden)
  useEffect(() => {
    const update = () => setShown(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  return shown
}

function DemoPhone({ label, dialogLabel, caption, demo, renderExplore }) {
  const reduced = useMediaQuery(REDUCED_MOTION)
  const pageVisible = usePageVisible()
  const wrapRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [open, setOpen] = useState(false)
  const mode = reduced || open ? 'stop' : visible && pageVisible ? 'play' : 'pause'

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return undefined
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <>
      <div ref={wrapRef} className={styles.flowWrap}>
        <PhoneDemo demo={demo} mode={mode} />
        <button type="button" className={styles.flowOpen} onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={label} />
      </div>
      <Lightbox
        open={open}
        onClose={() => setOpen(false)}
        label={dialogLabel}
        caption={caption}
      >
        <div className={styles.flowLarge}>{renderExplore(reduced)}</div>
      </Lightbox>
    </>
  )
}

// Caption under an autoplaying phone.
export function DemoPhoneNote() {
  const phone = useMediaQuery(PHONE)
  return phone ? 'Tap to explore it yourself.' : 'Click to explore it yourself.'
}

export default DemoPhone
