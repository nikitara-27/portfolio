import { useRef, useState } from 'react'
import DemoPhone from './DemoPhone'
import styles from './cense.module.css'

// Decision 1 "after" phone (Cense case study): the card home screen with its
// "Next steps / Card details" switch.
// - On the page: an autoplaying walkthrough (PhoneDemo, shared with
//   Decision 2): Next steps scrolls down, the finger taps the card and Card
//   details pushes in, scrolls, then Next steps comes back and scrolls up.
// - Clicked: opens larger in the lightbox, where you scroll the screen and
//   tap the tabs yourself (real buttons with aria-pressed). The app's tab bar
//   stays pinned to the bottom of the phone.
//
// Positions are measured on the 780px-wide screenshots and given in cqw
// (percent of the screen's width), so they scale with the phone.

const IMG = '/assets/cense'
// Smaller copies for the page (scripts/make-image-sizes.py): 480px for the
// autoplay, 280px for the still first screen on phones. The lightbox shows
// the originals.
const SIZED = `${IMG}/sized`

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

// The autoplay walkthrough (timings: see TIMING in usePhoneAutoplay).
const DEMO = {
  screens: [
    {
      id: 'next',
      image: `${SIZED}/after-constellation-480.webp`,
      still: `${SIZED}/after-constellation-280.webp`,
      tabBar: SCREENS[0].tabBar,
    },
    { id: 'details', image: `${SIZED}/after-constellation2-480.webp`, tabBar: SCREENS[1].tabBar },
  ],
  targets: {
    // The purple card on the navy header (x 90–689, y 514–753).
    card: {
      screen: 'next',
      center: [49.9, 81.2],
      press: { box: [11.54, 65.9, 76.8, 30.6], round: 3, bg: '#0a1045' },
    },
    // The Next steps tab of the switch, on the lavender track.
    next: {
      screen: 'details',
      center: [TAB_BOXES[0].left + TAB_BOXES[0].width / 2, SWITCH_TOP + SWITCH_HEIGHT / 2],
      press: { box: [TAB_BOXES[0].left, SWITCH_TOP, TAB_BOXES[0].width, SWITCH_HEIGHT], round: '999px', bg: '#eceaf6' },
    },
  },
  // A seamless loop: it ends on exactly the frame it starts on (Next steps at
  // the top), so it carries straight on with no fade. Each screen keeps its
  // own scroll position, so Next steps comes back where it was left.
  steps: [
    // Top, scroll to the bottom, hold, tap the card.
    { screen: 'next', dwell: 1500, scroll: 'end', scrollMs: 1400, hold: 1000, tap: 'card' },
    // Pushed in. Top, scroll down, hold, back up, tap Next steps.
    { screen: 'details', enter: 'push', dwell: 1500, scroll: 'end', scrollMs: 1200, hold: 1000, back: 1000, tap: 'next' },
    // Slides back in at the bottom, then scrolls up to the top: frame one.
    { screen: 'next', enter: 'back', dwell: 0, scroll: 0, scrollMs: 1000, hold: 0 },
  ],
  startDelay: 600,
}

// The explorable phone: both tabs' screenshots stacked (cross-fading), the
// tab switch buttons, a scroll hint and the pinned tab bar.
function TabScreens({ active, onSelect }) {
  const scrollRef = useRef(null)
  const fadeRef = useRef(null)

  // Hides the scroll hint at the end (set on the element: no re-render).
  const onScroll = () => {
    const el = scrollRef.current
    if (el) fadeRef.current?.toggleAttribute('data-hidden', el.scrollTop + el.clientHeight >= el.scrollHeight - 2)
  }

  return (
    <div className={styles.phone}>
      <div
        ref={scrollRef}
        className={styles.phoneScroll}
        onScroll={onScroll}
        // Lenis (smooth page scrolling) leaves wheel events here alone.
        data-lenis-prevent
        // Focusable so the arrow keys can scroll it.
        tabIndex={0}
        role="region"
        aria-label="Cense card home screen (scrollable)"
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
            />
          ))}
          <div
            role="group"
            aria-label="Card tabs"
            className={styles.tabs}
            style={{ top: `${SWITCH_TOP}cqw`, height: `${SWITCH_HEIGHT}cqw` }}
          >
            {SCREENS.map(({ label }, i) => {
              const style = { left: `${TAB_BOXES[i].left}cqw`, width: `${TAB_BOXES[i].width}cqw` }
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
      <span ref={fadeRef} className={styles.fade} aria-hidden="true" />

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

// In the lightbox: scroll and tap the tabs yourself.
function TabsExplore() {
  const [active, setActive] = useState(0)
  return <TabScreens active={active} onSelect={setActive} />
}

function TabbedPhone() {
  return (
    <DemoPhone
      label="Cense card home screen with Next steps and Card details tabs. Open it larger to explore it yourself"
      dialogLabel="Cense card home screen"
      caption="Scroll and tap the tabs to explore."
      demo={DEMO}
      renderExplore={() => <TabsExplore />}
    />
  )
}

export default TabbedPhone
