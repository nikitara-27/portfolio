import { useRef, useState } from 'react'
import { PHONE, REDUCED_MOTION, useMediaQuery } from '../../hooks/useMediaQuery'
import styles from './cense.module.css'

// Decision 1 "after" phone (Cense case study): the card home screen scrolls
// inside the phone frame, the app's tab bar stays pinned to the bottom, and
// invisible buttons over the "Next steps / Card details" switch cross-fades
// between the two tabs' screenshots.
// - Phones: no inner scrolling (page scrolling is never caught by the phone);
//   the tabs still switch.
// - Reduced motion: a static Next steps screenshot, as in the Figma frame.
//
// Positions are measured on the 780px-wide screenshots and given in cqw
// (percent of the screen's width), so they scale with the phone.

const IMG = '/assets/cense'

// Swap in card-details.png / tabbar.png here once they exist.
const SCREENS = [
  {
    label: 'Next steps',
    image: `${IMG}/after-constellation.png`,
    alt: 'Card home, Next steps tab: “Your first month: 2 of 3” over a constellation with two of three stars lit, card balances, and the next steps: autopay and a spend limit done, first statement up next',
    // Height of the app's tab bar at the bottom of this screenshot (176 / 780).
    tabBar: 22.6,
  },
  {
    label: 'Card details',
    image: `${IMG}/after-constellation2.png`,
    alt: 'Card home, Card details tab: the same constellation header and balances, then Rewards, Fees and rates, and Why it fits you',
    tabBar: 23.1, // 180 / 780
  },
]

// The two-tab switch in the screenshots (y 1262–1348, x 60–380 / 400–729).
const SWITCH_TOP = 161.8
const SWITCH_HEIGHT = 11
const TAB_BOXES = [
  { left: 7.7, width: 41.2 },
  { left: 51.3, width: 42.2 },
]

function TabbedPhone() {
  const reduced = useMediaQuery(REDUCED_MOTION)
  const phone = useMediaQuery(PHONE)
  const [active, setActive] = useState(0)
  const [atEnd, setAtEnd] = useState(false)
  const scrollRef = useRef(null)

  if (reduced) {
    return <img src={SCREENS[0].image} alt={SCREENS[0].alt} className={styles.staticShot} loading="lazy" />
  }

  const onScroll = () => {
    const el = scrollRef.current
    if (el) setAtEnd(el.scrollTop + el.clientHeight >= el.scrollHeight - 2)
  }

  return (
    <div className={styles.phone}>
      <div
        ref={scrollRef}
        className={styles.phoneScroll}
        onScroll={onScroll}
        // Lenis (smooth page scrolling) leaves wheel events here alone.
        data-lenis-prevent
        // Focusable on desktop so the arrow keys can scroll it.
        tabIndex={phone ? undefined : 0}
        role={phone ? undefined : 'region'}
        aria-label={phone ? undefined : 'Cense card home screen (scrollable)'}
      >
        <div className={styles.screen}>
          {SCREENS.map(({ image, alt, label }, i) => (
            <img
              key={label}
              src={image}
              alt={alt}
              className={styles.shot}
              data-active={i === active || undefined}
              aria-hidden={i === active ? undefined : 'true'}
              loading="lazy"
            />
          ))}
          <div role="group" aria-label="Card tabs" className={styles.tabs} style={{ top: `${SWITCH_TOP}cqw`, height: `${SWITCH_HEIGHT}cqw` }}>
            {SCREENS.map(({ label }, i) => (
              <button
                key={label}
                type="button"
                className={styles.tab}
                style={{ left: `${TAB_BOXES[i].left}cqw`, width: `${TAB_BOXES[i].width}cqw` }}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                <span className="visually-hidden">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint, gone once you reach the end (and on phones). */}
      <span className={styles.fade} data-hidden={atEnd || phone || undefined} aria-hidden="true" />

      {/* The tab bar, pinned: the bottom strip of the current screenshot. */}
      <span className={styles.tabBar} aria-hidden="true">
        {SCREENS.map(({ image, tabBar, label }, i) => (
          <span
            key={label}
            className={styles.tabBarLayer}
            data-active={i === active || undefined}
            style={{ backgroundImage: `url(${image})`, height: `${tabBar}cqw` }}
          />
        ))}
      </span>
    </div>
  )
}

// The small hint under the phone (none when it's static).
export function TabbedPhoneNote() {
  const reduced = useMediaQuery(REDUCED_MOTION)
  const phone = useMediaQuery(PHONE)
  if (reduced) return null
  return phone ? 'Tap the tabs to explore.' : 'Scroll and tap the tabs to explore.'
}

export default TabbedPhone
