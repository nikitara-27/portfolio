import { useEffect, useRef, useState } from 'react'
import Lightbox from '../Lightbox'
import { PHONE, REDUCED_MOTION, useMediaQuery } from '../../hooks/useMediaQuery'
import styles from './cense.module.css'

// Decision 2 "after" phone (Cense case study).
// - On the page: a slow looping demo (tap ripple on Compare → compare screen
//   → back → ripple on the top match → card page → back …), paused while
//   offscreen. Clicking it opens the lightbox.
// - In the lightbox: a clickable prototype. Results → Compare side by side,
//   or → the top match's card page; the back arrow returns. Nothing plays
//   on its own there.
// Forward slides the new screen in from the right, back slides it out to the
// right (250ms). Each screen scrolls inside the phone and starts at the top;
// the app's tab bar stays pinned. Reduced motion: no demo (the results screen
// sits still) and screens swap instantly.
//
// Boxes are measured on the 780px-wide screenshots and given in cqw (percent
// of the screen's width), so they scale with the phone.

const IMG = '/assets/cense'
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

// The demo loop: each step does something, then waits `wait` ms.
const DEMO = [
  { wait: 1600 },
  { scrollEnd: true, wait: 700 }, // bring Compare out from under the tab bar
  { ripple: 'compare', wait: 650 },
  { go: 'compare', wait: SLIDE_MS + 2500 },
  { back: true, wait: SLIDE_MS + 1200 },
  { ripple: 'card', wait: 650 },
  { go: 'card', wait: SLIDE_MS + 2500 },
  { back: true, wait: SLIDE_MS + 1000 },
]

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

function Screen({ id, interactive, pulse, ripple, layerClass, inert, onGo, autoFocusLabel }) {
  const { image, alt, targets } = SCREENS[id]
  const scrollRef = useRef(null)
  const [atEnd, setAtEnd] = useState(false)

  // Keyboard users land on the new screen's control, not on <body>.
  useEffect(() => {
    if (!autoFocusLabel) return
    scrollRef.current?.querySelector(`button[aria-label="${autoFocusLabel}"]`)?.focus({ preventScroll: true })
  }, [autoFocusLabel])

  const onScroll = () => {
    const el = scrollRef.current
    if (el) setAtEnd(el.scrollTop + el.clientHeight >= el.scrollHeight - 2)
  }

  return (
    <div className={`${styles.flowLayer} ${layerClass ?? ''}`} inert={inert} data-current={inert ? undefined : ''}>
      <div ref={scrollRef} className={styles.phoneScroll} onScroll={onScroll} data-lenis-prevent data-scroller="">
        <div className={styles.screen}>
          <img src={image} alt={interactive ? alt : ''} className={styles.flowShot} draggable="false" />
          {targets.map(({ label, to, back, box: [left, top, width, height], round }) => {
            const style = { left: `${left}cqw`, top: `${top}cqw`, width: `${width}cqw`, height: `${height}cqw`, borderRadius: `${round}cqw` }
            if (!interactive) {
              return ripple === to ? <span key={label} className={styles.ripple} style={style} aria-hidden="true" /> : null
            }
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
      <span className={styles.fade} data-hidden={atEnd || undefined} aria-hidden="true" />
    </div>
  )
}

// The phone's screens (sliding layers) plus the pinned tab bar.
function FlowScreens({ view, go, interactive, pulse, ripple }) {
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
          interactive={interactive}
          layerClass={cls}
          inert={inert}
          pulse={pulse && id === 'results' && key === 0}
          ripple={inert ? null : ripple}
          onGo={go}
          autoFocusLabel={interactive && key === current.key && key !== 0 ? view.focus : null}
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

// On the page: the looping demo. `running` = in view, motion allowed and the
// lightbox closed.
function FlowDemo({ running }) {
  const rootRef = useRef(null)
  const [view, go] = useFlow(false)
  const [step, setStep] = useState(0)
  const ripple = running ? (DEMO[step].ripple ?? null) : null

  useEffect(() => {
    if (!running) return undefined
    const { scrollEnd, go: to, back, wait } = DEMO[step]
    if (scrollEnd) {
      const el = rootRef.current?.querySelector('[data-current] [data-scroller]')
      el?.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
    }
    if (to) go(to, false)
    if (back) go('results', true)
    const t = setTimeout(() => setStep((s) => (s + 1) % DEMO.length), wait)
    return () => clearTimeout(t)
    // `go` only calls setView, so it isn't a dependency.
  }, [running, step]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={rootRef} className={`${styles.phone} ${styles.flowDemo}`} aria-hidden="true">
      <FlowScreens view={view} go={go} interactive={false} ripple={ripple} />
    </div>
  )
}

// In the lightbox: the clickable prototype.
function FlowExplore({ reduced }) {
  const [view, go] = useFlow(reduced)
  return (
    <div className={styles.flowLarge}>
      <div className={styles.phone}>
        <FlowScreens view={view} go={go} interactive pulse={!reduced} />
      </div>
    </div>
  )
}

function FlowPhone() {
  const reduced = useMediaQuery(REDUCED_MOTION)
  const wrapRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [open, setOpen] = useState(false)
  // Bumped on close, so the demo restarts from the results screen.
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
        <FlowDemo key={demoKey} running={visible && !open && !reduced} />
        <button
          type="button"
          className={styles.flowOpen}
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label="Cense results screen with three card options. Open it larger to explore it yourself"
        />
      </div>
      <Lightbox
        open={open}
        onClose={() => {
          setOpen(false)
          setDemoKey((k) => k + 1)
        }}
        label="Cense results, compare and card screens"
        caption="Tap Compare or the top match to explore."
      >
        <FlowExplore reduced={reduced} />
      </Lightbox>
    </>
  )
}

export function FlowPhoneNote() {
  const phone = useMediaQuery(PHONE)
  return phone ? 'Tap to explore it yourself.' : 'Click to explore it yourself.'
}

export default FlowPhone
