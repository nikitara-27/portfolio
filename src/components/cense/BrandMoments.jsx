import { useEffect, useRef } from 'react'
import Picture from '../Picture'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import styles from './cense.module.css'

// The opening of 04 Design system (Cense case study): the section heading,
// the intro, then "Why a galaxy? / Why Penny?".
// 768px and up: a tall scroll track (200vh) with one sticky stage holding
// all of it, stuck with the section heading just under the nav, so it looks
// like the section's natural opening. At 40% of the pinned scroll only the
// galaxy block cross-fades to Penny (its heading, image and text together,
// opacity only; both states share one grid cell); the section heading and
// intro never move or fade. Back on the way up; Penny holds for the rest of
// the track. Reduced motion keeps the sticky but swaps instantly.
// Under 768px: no sticky and no scroll listeners; heading, intro, then both
// states one after the other.
// Images: smaller copies (scripts/make-image-sizes.py), the palette already
// cropped to what's shown.

const STACKED = '(max-width: 767px)'
const SWITCH_AT = 0.4

const SIZED = '/assets/cense/sized'
const PENNY = { phone: `${SIZED}/astronautpenny-260.webp`, src: `${SIZED}/astronautpenny-360.webp` }

const STATES = [
  {
    title: 'Why a galaxy?',
    image: (
      <span className={styles.paletteFrame}>
        {/* Cropped to the Primary and Secondary palettes only. */}
        <span className={styles.paletteCrop}>
          <Picture
            image={{ phone: `${SIZED}/palette-720.webp`, src: `${SIZED}/palette-960.webp` }}
            alt="Cense color palette. Primary: violet, light blue, indigo-black, deep navy and white. Secondary: off-white, soft coral, amber flame and light green"
            className={styles.palette}
            loading="lazy"
            decoding="async"
          />
        </span>
      </span>
    ),
    text: [
      'Cense started out green, like most finance apps. Katie joked about a galaxy theme, I pitched it to the team, and it gave our colors a reason to exist while making money feel less serious.',
    ],
  },
  {
    title: 'Why Penny?',
    image: (
      <span className={styles.pennyFrame}>
        <Picture
          image={PENNY}
          alt="Penny, a pink pig in an astronaut suit and helmet"
          className={styles.penny}
          loading="lazy"
          decoding="async"
        />
      </span>
    ),
    text: [
      'I came up with Penny, named for the alliteration, because learning from a friendly mascot is more fun than reading plain text. She’s now an astronaut and the face of Ask Penny.',
    ],
    credit: 'Penny illustrated by Mabelle, one of our developers.',
  },
]

function BrandState({ title, image, text, credit, layered, active, stateRef }) {
  return (
    <div
      ref={stateRef}
      className={`${styles.brandState} ${layered ? styles.brandLayer : ''}`}
      data-active={active || undefined}
      // Screen readers read only the state that's showing.
      aria-hidden={layered ? !active : undefined}
    >
      <h3 className={`${styles.brandTitle} t-h4`}>{title}</h3>
      <div className={styles.brandRow}>
        <div className={styles.brandMedia}>{image}</div>
        <div className={styles.brandText}>
          {text.map((paragraph) => (
            <p key={paragraph} className="t-body-sm">
              {paragraph}
            </p>
          ))}
          {credit && <p className={`${styles.brandCredit} t-body-sm`}>{credit}</p>}
        </div>
      </div>
    </div>
  )
}

function PinnedBrand({ heading, intro }) {
  const wrapRef = useRef(null)
  const stageRef = useRef(null)
  const statesRef = useRef([]) // the two state elements

  useEffect(() => {
    let frame = 0
    let second = false
    // Shows one state and hides the other, straight on the elements (no
    // React re-render while scrolling).
    const show = (toSecond) => {
      second = toSecond
      statesRef.current.forEach((el, i) => {
        if (!el) return
        const active = (i === 1) === toSecond
        el.toggleAttribute('data-active', active)
        el.setAttribute('aria-hidden', String(!active))
      })
    }
    const update = () => {
      frame = 0
      const wrap = wrapRef.current
      const stage = stageRef.current
      if (!wrap || !stage) return
      const stickyTop = parseFloat(getComputedStyle(stage).top) || 0
      const travel = wrap.offsetHeight - stage.offsetHeight
      const progress = travel > 0 ? (stickyTop - wrap.getBoundingClientRect().top) / travel : 0
      if (progress >= SWITCH_AT !== second) show(progress >= SWITCH_AT)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    // Penny (the small copy desktop shows) is decoded before the switch, so
    // she never pops in.
    const penny = new Image()
    penny.src = PENNY.src
    penny.decode?.().catch(() => {})
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    // The track is 200vh; the stage sticks under the nav while it scrolls by.
    <div ref={wrapRef} className={styles.brandScroll}>
      <div ref={stageRef} className={styles.brandStage}>
        {heading}
        {intro}
        <div className={styles.brandStates}>
          {STATES.map((state, i) => (
            <BrandState key={state.title} {...state} layered active={i === 0} stateRef={(el) => (statesRef.current[i] = el)} />
          ))}
        </div>
      </div>
    </div>
  )
}

function BrandMoments({ heading, intro }) {
  const stacked = useMediaQuery(STACKED)

  if (stacked) {
    return (
      <>
        {heading}
        {intro}
        <div className={styles.brandStack}>
          {STATES.map((state) => (
            <BrandState key={state.title} {...state} />
          ))}
        </div>
      </>
    )
  }
  return <PinnedBrand heading={heading} intro={intro} />
}

export default BrandMoments
