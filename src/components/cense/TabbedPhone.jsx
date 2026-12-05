import { useEffect, useRef, useState } from 'react'
import DemoPhone from './DemoPhone'
import styles from './cense.module.css'

// Decision 1 "after" phone (Cense case study): the card home screen with its
// "Next steps / Card details" switch.
// - On the page: every ~3s a soft tap ripple lands on the other tab and the
//   screen cross-fades to it (paused offscreen; still with reduced motion).
// - Clicked: opens larger in the lightbox, where you scroll the screen and
//   tap the tabs yourself (real buttons with aria-pressed). The app's tab bar
//   stays pinned to the bottom of the phone.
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

const RIPPLE_MS = 650
const HOLD_MS = 2350 // + the ripple ≈ one switch every 3s

// The phone's screen: both tabs' screenshots stacked (cross-fading), the tab
// switch (buttons when interactive, a ripple in the demo), a scroll hint and
// the pinned tab bar.
function TabScreens({ active, onSelect, interactive, ripple }) {
  const scrollRef = useRef(null)
  const [atEnd, setAtEnd] = useState(false)

  const onScroll = () => {
    const el = scrollRef.current
    if (el) setAtEnd(el.scrollTop + el.clientHeight >= el.scrollHeight - 2)
  }

  return (
    <div className={`${styles.phone} ${interactive ? '' : styles.flowDemo}`} aria-hidden={interactive ? undefined : 'true'}>
      <div
        ref={scrollRef}
        className={styles.phoneScroll}
        onScroll={onScroll}
        // Lenis (smooth page scrolling) leaves wheel events here alone.
        data-lenis-prevent
        // Focusable so the arrow keys can scroll it.
        tabIndex={interactive ? 0 : undefined}
        role={interactive ? 'region' : undefined}
        aria-label={interactive ? 'Cense card home screen (scrollable)' : undefined}
      >
        <div className={styles.screen}>
          {SCREENS.map(({ image, alt, label }, i) => (
            <img
              key={label}
              src={image}
              alt={interactive ? alt : ''}
              className={styles.shot}
              data-active={i === active || undefined}
              aria-hidden={interactive && i === active ? undefined : 'true'}
            />
          ))}
          <div
            role={interactive ? 'group' : undefined}
            aria-label={interactive ? 'Card tabs' : undefined}
            className={styles.tabs}
            style={{ top: `${SWITCH_TOP}cqw`, height: `${SWITCH_HEIGHT}cqw` }}
          >
            {SCREENS.map(({ label }, i) => {
              const style = { left: `${TAB_BOXES[i].left}cqw`, width: `${TAB_BOXES[i].width}cqw` }
              if (!interactive) {
                return ripple === i ? <span key={label} className={`${styles.ripple} ${styles.tabRipple}`} style={style} /> : null
              }
              return (
                <button
                  key={label}
                  type="button"
                  className={styles.tab}
                  style={style}
                  aria-pressed={i === active}
                  onClick={() => onSelect(i)}
                >
                  <span className="visually-hidden">{label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Scroll hint, gone once you reach the end. */}
      <span className={styles.fade} data-hidden={atEnd || undefined} aria-hidden="true" />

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

// On the page: ripple on the other tab, switch, hold, repeat.
function TabsDemo({ running }) {
  const [active, setActive] = useState(0)
  const [rippling, setRippling] = useState(false)

  useEffect(() => {
    if (!running) return undefined
    const t = rippling
      ? setTimeout(() => {
          setActive((a) => 1 - a)
          setRippling(false)
        }, RIPPLE_MS)
      : setTimeout(() => setRippling(true), HOLD_MS)
    return () => clearTimeout(t)
  }, [running, rippling])

  return <TabScreens active={active} interactive={false} ripple={running && rippling ? 1 - active : null} />
}

// In the lightbox: scroll and tap the tabs yourself.
function TabsExplore() {
  const [active, setActive] = useState(0)
  return <TabScreens active={active} onSelect={setActive} interactive />
}

function TabbedPhone() {
  return (
    <DemoPhone
      label="Cense card home screen with Next steps and Card details tabs. Open it larger to explore it yourself"
      dialogLabel="Cense card home screen"
      caption="Scroll and tap the tabs to explore."
      renderDemo={(running) => <TabsDemo running={running} />}
      renderExplore={() => <TabsExplore />}
    />
  )
}

export default TabbedPhone
