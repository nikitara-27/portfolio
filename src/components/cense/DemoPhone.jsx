import { Fragment, useEffect, useRef, useState } from 'react'
import Lightbox from '../Lightbox'
import { PHONE, REDUCED_MOTION, useMediaQuery } from '../../hooks/useMediaQuery'
import styles from './cense.module.css'

// The "autoplay + click to explore" pattern for the Cense case study phones.
// On the page, renderDemo(running) plays by itself while the phone is in
// view (running is false offscreen, while the lightbox is open, and with
// reduced motion). The whole phone is one button that opens
// renderExplore(reduced) in the lightbox; closing it restarts the demo from
// its first screen.
function DemoPhone({ label, dialogLabel, caption, renderDemo, renderExplore }) {
  const reduced = useMediaQuery(REDUCED_MOTION)
  const wrapRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [open, setOpen] = useState(false)
  const [demoKey, setDemoKey] = useState(0)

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
        <Fragment key={demoKey}>{renderDemo(visible && !open && !reduced)}</Fragment>
        <button type="button" className={styles.flowOpen} onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={label} />
      </div>
      <Lightbox
        open={open}
        onClose={() => {
          setOpen(false)
          setDemoKey((k) => k + 1)
        }}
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
