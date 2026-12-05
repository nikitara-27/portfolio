import { useRef } from 'react'
import { usePhoneAutoplay } from './usePhoneAutoplay'
import styles from './cense.module.css'

// An autoplaying phone walkthrough (Cense case study). Every screen is
// stacked in the same frame (no src swaps) with the app's tab bar pinned on
// top; usePhoneAutoplay moves them. Decorative: the button around it carries
// the label.
//
// demo = {
//   screens: [{ id, image, tabBar }]  // tabBar: height of the baked-in bar (cqw or CSS length)
//   targets: { id: { screen, center: [x, y], press: { box: [left, top, width, height], round, bg } } }
//   steps:   [{ screen, enter: 'push' | 'back' | 'swap', dwell, scroll: 'end' | cqw, scrollMs, hold,
//              back (ms to scroll back to the top after the hold), tap: targetId }]
//            (scroll, hold and back are skipped when the screen fits the phone)
//   If the steps end back on the first screen at the top, the loop just
//   continues (no fade back).
//   startDelay,
// }
// Positions are in cqw (percent of the screen's width) on the screenshots.

const cqw = (n) => (typeof n === 'number' ? `${n}cqw` : n)

// The press copy reaches a little past the element, so its border never
// peeks out from behind the copy while it dips.
const PAD = 0.6

function PhoneDemo({ demo, mode }) {
  const rootRef = useRef(null)
  usePhoneAutoplay(rootRef, demo, mode)
  const { screens, targets } = demo
  const firstId = demo.steps[0].screen
  const first = screens.find((s) => s.id === firstId)

  return (
    <div ref={rootRef} className={`${styles.phone} ${styles.demo}`} data-demo="" aria-hidden="true">
      {screens.map(({ id, image }) => (
        <div key={id} className={styles.demoLayer} data-layer={id} data-first={id === firstId || undefined}>
          <div className={styles.demoContent} data-content="">
            <img src={image} alt="" className={styles.flowShot} draggable="false" />
            {Object.entries(targets)
              .filter(([, t]) => t.screen === id && t.press)
              .map(([targetId, { press }]) => {
                const [l, t, w, h] = press.box
                const [left, top, width, height] = [l - PAD, t - PAD, w + PAD * 2, h + PAD * 2]
                const round = typeof press.round === 'number' ? press.round + PAD : press.round
                return (
                  <span
                    key={targetId}
                    className={styles.demoPress}
                    data-press={targetId}
                    style={{ left: cqw(left), top: cqw(top), width: cqw(width), height: cqw(height), borderRadius: cqw(round), background: press.bg }}
                  >
                    <span style={{ backgroundImage: `url(${image})`, backgroundPosition: `${-left}cqw ${-top}cqw` }} />
                  </span>
                )
              })}
          </div>
        </div>
      ))}

      {/* The first screen, unscrolled, faded in over everything at the end
          of each loop. */}
      <div className={`${styles.demoLayer} ${styles.demoRestart}`} data-restart="">
        <img src={first.image} alt="" className={styles.flowShot} draggable="false" />
      </div>

      <span className={styles.demoBars}>
        {screens.map(({ id, image, tabBar }) => (
          <span
            key={id}
            className={styles.demoBar}
            data-bar={id}
            data-first={id === firstId || undefined}
            style={{ backgroundImage: `url(${image})`, height: cqw(tabBar) }}
          />
        ))}
      </span>

      <span className={styles.demoRipple} data-ripple="">
        <span />
      </span>
      <span className={styles.demoDot} data-dot="">
        <span />
      </span>
    </div>
  )
}

export default PhoneDemo
