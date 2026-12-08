import { useEffect, useRef, useState } from 'react'
import DemoPhone from './DemoPhone'
import styles from './cense.module.css'

// Decision 2 "after" phone (Cense case study).
// - On the page: an autoplaying walkthrough (PhoneDemo, shared with
//   Decision 1): scroll, tap Compare → compare screen → back → tap the top
//   match → card page, then fade back to the start. Clicking it opens the
//   lightbox.
// - In the lightbox: a clickable prototype. Results → Compare side by side,
//   or → the top match's card page; the back arrow returns. Nothing plays
//   on its own there.
// In the lightbox, forward slides the new screen in from the right, back
// slides it out to the right (250ms). Each screen scrolls inside the phone and starts at the top;
// the app's tab bar stays pinned. Reduced motion: screens swap instantly.
//
// Boxes are measured on the 780px-wide screenshots and given in cqw (percent
// of the screen's width), so they scale with the phone.

const IMG = '/assets/cense'
// The smaller copy of a screenshot (scripts/make-image-sizes.py): 480px for
// the autoplay, 280px for the still first screen on phones. The lightbox
// shows the originals.
const small = (image, width) => image.replace(`${IMG}/`, `${IMG}/sized/`).replace('.png', `-${width}.webp`)
const SLIDE_MS = 250

// Height of the tab bar baked into the bottom of every screenshot (180 / 780).
// Swap in tabbar.png / tabbar-cards.png here once they exist.
const TAB_BAR = 23.08

// Back arrows (x 48–112, y 88–132) get a bigger box: x 0–203, y 16–187.
const BACK = { label: 'Back to results', to: 'results', back: true, box: [0, 2, 26, 22], round: 2 }

const SCREENS = {
  results: {
    image: `${IMG}/results-three-options.png`,
    alt: 'Results, “Maya, here’s your match”: the top match Discover it Student Cash Back (Likely fit, $48 year one), then Capital One Savor Students (Likely fit, $42) and Discover it Student Chrome (Stretch, $30), and a Compare side by side button',
    targets: [
      // Card: x 48–731, y 462–778.
      { label: 'Open Discover it Student Cash Back details', to: 'card', box: [6.15, 59.23, 87.6, 40.5], round: 3 },
      // Button: x 48–731, y 1452–1562.
      { label: 'Compare all three cards', to: 'compare', box: [6.15, 186.15, 87.6, 14.1], round: 3 },
    ],
  },
  compare: {
    image: `${IMG}/results-compare.png`,
    alt: 'Compare your three: Discover it Cash Back, Capital One Savor Students and Discover it Chrome side by side, by fit, estimated year-one value ($48, $42, $30), what each is best for and what to watch for, plus what’s the same on all three',
    targets: [BACK],
  },
  card: {
    image: `${IMG}/results-card-page.png`,
    alt: 'Discover it Student Cash Back card page: $0 annual fee, $48 year one, 0% foreign fee, why it fits (5% rotating categories, Cashback Match, free credit score), what the issuer looks for, and a Check if you’re preapproved button',
    targets: [BACK],
  },
}

// The autoplay walkthrough (timings: see TIMING in usePhoneAutoplay).
const DEMO = {
  screens: ['results', 'compare', 'card'].map((id) => ({
    id,
    image: small(SCREENS[id].image, 480),
    still: small(SCREENS[id].image, 280),
    tabBar: `calc(${TAB_BAR}cqw + 1px)`,
  })),
  targets: {
    compare: { screen: 'results', center: [49.95, 193.2], press: { box: [6.15, 186.15, 87.6, 14.1], round: 3, bg: '#fff' } },
    // The back arrow itself (x 48–112, y 88–132).
    back: { screen: 'compare', center: [10.26, 14.1], press: { box: [4.76, 8.6, 11, 11], round: '50%', bg: '#fff' } },
    card: { screen: 'results', center: [49.95, 79.5], press: { box: [6.15, 59.23, 87.6, 40.5], round: 3, bg: '#fff' } },
  },
  // scroll: 'end' on every screen: any taller than the phone scrolls down
  // and holds (today only Results; Compare and the card page fit exactly).
  steps: [
    // Top, then scroll (brings Compare out from under the tab bar) and hold.
    { screen: 'results', dwell: 1500, scroll: 'end', tap: 'compare' },
    { screen: 'compare', enter: 'push', dwell: 2400, scroll: 'end', tap: 'back' },
    // Back keeps Results where it was, already at the bottom.
    { screen: 'results', enter: 'back', dwell: 2200, scroll: 'end', tap: 'card' },
    { screen: 'card', enter: 'push', dwell: 3000, scroll: 'end' },
  ],
  // Starts 1.2s after Decision 1's, so the two never move in step.
  startDelay: 1800,
}

// Screen history: current / leaving are { id, key }. key changes on every
// visit, so a screen you come back to is a fresh one, scrolled to the top.
const START = { current: { id: 'results', key: 0 }, leaving: null, dir: null, focus: null }

function useFlow(instant) {
  const [view, setView] = useState(START)

  // Drop the leaving screen once its slide is done.
  useEffect(() => {
    if (!view.leaving) return undefined
    const t = setTimeout(() => setView((v) => ({ ...v, leaving: null, dir: null })), SLIDE_MS + 30)
    return () => clearTimeout(t)
  }, [view.leaving])

  const go = (to, back) =>
    setView((v) => {
      // Back: focus the control that led to the screen you're leaving.
      const focus = back
        ? SCREENS.results.targets.find((t) => t.to === v.current.id)?.label
        : SCREENS[to].targets[0].label
      return {
        current: { id: to, key: v.current.key + 1 },
        leaving: instant ? null : v.current,
        dir: instant ? null : back ? 'back' : 'forward',
        focus,
      }
    })

  return [view, go]
}

function Screen({ id, pulse, layerClass, inert, onGo, autoFocusLabel }) {
  const { image, alt, targets } = SCREENS[id]
  const scrollRef = useRef(null)
  const fadeRef = useRef(null)

  // Keyboard users land on the new screen's control, not on <body>.
  useEffect(() => {
    if (!autoFocusLabel) return
    scrollRef.current?.querySelector(`button[aria-label="${autoFocusLabel}"]`)?.focus({ preventScroll: true })
  }, [autoFocusLabel])

  // Hides the scroll hint at the end (set on the element: no re-render).
  const onScroll = () => {
    const el = scrollRef.current
    if (el) fadeRef.current?.toggleAttribute('data-hidden', el.scrollTop + el.clientHeight >= el.scrollHeight - 2)
  }

  return (
    <div className={`${styles.flowLayer} ${layerClass ?? ''}`} inert={inert} data-current={inert ? undefined : ''}>
      <div ref={scrollRef} className={styles.phoneScroll} onScroll={onScroll} data-lenis-prevent>
        <div className={styles.screen}>
          <img src={image} alt={alt} className={styles.flowShot} draggable="false" />
          {targets.map(({ label, to, back, box: [left, top, width, height], round }) => {
            const style = { left: `${left}cqw`, top: `${top}cqw`, width: `${width}cqw`, height: `${height}cqw`, borderRadius: `${round}cqw` }
            return (
              <button
                key={label}
                type="button"
                className={styles.hotspot}
                style={style}
                aria-label={label}
                data-pulse={(pulse && !back) || undefined}
                onClick={() => onGo(to, back)}
              />
            )
          })}
        </div>
      </div>
      <span ref={fadeRef} className={styles.fade} aria-hidden="true" />
    </div>
  )
}

// The phone's screens (sliding layers) plus the pinned tab bar.
function FlowScreens({ view, go, pulse }) {
  const { current, leaving, dir } = view
  const layers = leaving
    ? dir === 'back'
      ? [
          { ...current, cls: styles.flowRevealBack },
          { ...leaving, cls: styles.flowExitBack, inert: true },
        ]
      : [
          { ...leaving, cls: styles.flowUnder, inert: true },
          { ...current, cls: styles.flowEnter },
        ]
    : [current]

  return (
    <>
      {layers.map(({ id, key, cls, inert }) => (
        <Screen
          key={key}
          id={id}
          layerClass={cls}
          inert={inert}
          pulse={pulse && id === 'results' && key === 0}
          onGo={go}
          autoFocusLabel={key === current.key && key !== 0 ? view.focus : null}
        />
      ))}

      {/* Pinned tab bar: the bottom strip of the current screenshot, the same
          height as the baked-in bar, so the two line up and never double. */}
      <span className={styles.tabBar} aria-hidden="true">
        <span
          className={styles.tabBarLayer}
          data-active
          style={{ backgroundImage: `url(${SCREENS[current.id].image})`, height: `calc(${TAB_BAR}cqw + 1px)` }}
        />
      </span>
    </>
  )
}

// In the lightbox: the clickable prototype.
function FlowExplore({ reduced }) {
  const [view, go] = useFlow(reduced)
  return (
    <div className={styles.phone}>
      <FlowScreens view={view} go={go} pulse={!reduced} />
    </div>
  )
}

function FlowPhone() {
  return (
    <DemoPhone
      label="Cense results screen with three card options. Open it larger to explore it yourself"
      dialogLabel="Cense results, compare and card screens"
      caption="Tap Compare or the top match to explore."
      demo={DEMO}
      renderExplore={(reduced) => <FlowExplore reduced={reduced} />}
    />
  )
}

export default FlowPhone
