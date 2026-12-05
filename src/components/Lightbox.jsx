import { useEffect, useRef } from 'react'
import { getLenis } from '../lib/lenis'
import styles from './Lightbox.module.css'

// Modal lightbox on a native <dialog> (showModal): the page behind is inert,
// so focus stays inside; Esc, the X button or a click outside the content
// closes it, and focus goes back to whatever opened it. Optional prev/next
// buttons also answer to the ← → keys and, on touch, a sideways swipe. Full screen on phones (the browser's
// own pinch-zoom still works). With reduced motion it just appears.
//
// open: show it. onClose: called for every way of closing.
// label: the dialog's accessible name. caption: shown under the content.
function Lightbox({ open, onClose, label, caption, onPrev, onNext, children }) {
  const ref = useRef(null)
  const returnTo = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      returnTo.current = document.activeElement
      dialog.showModal()
      getLenis()?.stop()
      document.documentElement.classList.add('lightbox-open')
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  // Runs however it closed.
  const handleClose = () => {
    getLenis()?.start()
    document.documentElement.classList.remove('lightbox-open')
    returnTo.current?.focus?.({ preventScroll: true })
    if (open) onClose()
  }

  const onKeyDown = (e) => {
    // Keep Tab cycling inside the dialog (not out to the browser's controls).
    if (e.key === 'Tab') {
      const items = [...ref.current.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')].filter(
        (el) => !el.closest('[inert]'),
      )
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
      return
    }
    if (e.key === 'ArrowLeft' && onPrev) {
      e.preventDefault()
      onPrev()
    } else if (e.key === 'ArrowRight' && onNext) {
      e.preventDefault()
      onNext()
    }
  }

  // Touch: a sideways swipe steps to the previous / next screen (one finger,
  // clearly more sideways than up or down; pinch-zoom is left alone).
  const touch = useRef(null)
  const onTouchStart = (e) => {
    touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null
  }
  const onTouchEnd = (e) => {
    const start = touch.current
    touch.current = null
    if (!start || e.changedTouches.length !== 1) return
    const dx = e.changedTouches[0].clientX - start.x
    const dy = e.changedTouches[0].clientY - start.y
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return
    if (dx < 0) onNext?.()
    else onPrev?.()
  }

  // Clicks on the empty area around the content close it.
  const onClick = (e) => {
    if (e.target === e.currentTarget || e.target.dataset.lightboxBackdrop !== undefined) onClose()
  }

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClose={handleClose}
      onKeyDown={onKeyDown}
      onClick={onClick}
    >
      {open && (
        <div className={styles.stage} data-lightbox-backdrop onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close" autoFocus>
            <span aria-hidden="true">×</span>
          </button>
          {onPrev && (
            <button type="button" className={`${styles.step} ${styles.prev}`} onClick={onPrev} aria-label="Previous screen">
              <span aria-hidden="true">←</span>
            </button>
          )}
          <figure className={styles.figure}>
            {children}
            {caption && <figcaption className={`${styles.caption} t-body-sm`}>{caption}</figcaption>}
          </figure>
          {onNext && (
            <button type="button" className={`${styles.step} ${styles.next}`} onClick={onNext} aria-label="Next screen">
              <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      )}
    </dialog>
  )
}

export default Lightbox
