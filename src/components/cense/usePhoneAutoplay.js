import { useEffect, useRef } from 'react'

// The motion system for the Cense case study's autoplaying phones
// (Decision 1 and Decision 2). One timeline engine: it walks a demo's steps
// (show a screen, dwell, maybe scroll, tap the next target), moving only
// transform and opacity with the Web Animations API, so it can pause and
// resume exactly where it was and stop cleanly at any point.
//
// All timings live in TIMING so both demos move the same way.

export const TIMING = {
  // A forward / back page push, like iOS.
  push: 450,
  pushShift: 24, // px the screens slide
  pushEase: 'cubic-bezier(0.32, 0.72, 0, 1)',
  // Switching tabs within one screen (a screenshot swap).
  swap: 250,
  // The pinned tab bar cross-fades when the screen changes.
  tabBar: 200,
  // Scrolling inside the phone, then a beat before the tap.
  scroll: 800,
  scrollEase: 'cubic-bezier(0.65, 0, 0.35, 1)',
  scrollSettle: 300,
  // The tap indicator: fade in, glide to the target, pause, press.
  dotIn: 200,
  glide: 600,
  glideEase: 'ease-in-out',
  aim: 250,
  press: 300,
  dotOut: 150,
  // End of the loop: fade back to the first screen, then wait.
  restart: 500,
  loopWait: 1000,
}

const ABORT = 'phone-autoplay-stopped'

// A small clock + animation tracker that can be paused, resumed and stopped.
function createRunner() {
  const anims = new Set()
  const timers = new Set()
  let paused = false
  let stopped = false

  const stoppedError = () => Object.assign(new Error(ABORT), { name: ABORT })

  const arm = (t) => {
    t.armed = true
    t.started = performance.now()
    t.id = setTimeout(() => {
      timers.delete(t)
      t.resolve()
    }, t.remaining)
  }

  return {
    get stopped() {
      return stopped
    },
    wait(ms) {
      if (stopped) return Promise.reject(stoppedError())
      return new Promise((resolve, reject) => {
        const t = { remaining: ms, resolve, reject, armed: false }
        timers.add(t)
        if (!paused) arm(t)
      })
    },
    // Runs a WAAPI animation; when it ends, its final frame is written to the
    // element's inline style so the next animation starts from there.
    animate(el, keyframes, options) {
      if (stopped) return Promise.reject(stoppedError())
      if (!el) return Promise.resolve()
      const a = el.animate(keyframes, { fill: 'forwards', ...options })
      anims.add(a)
      if (paused) a.pause()
      return a.finished.then(
        () => {
          anims.delete(a)
          if (stopped) return
          try {
            a.commitStyles()
          } catch {
            // Element not rendered: nothing to keep.
          }
          a.cancel()
        },
        () => {
          anims.delete(a)
          throw stoppedError()
        },
      )
    },
    pause() {
      if (paused || stopped) return
      paused = true
      anims.forEach((a) => a.pause())
      timers.forEach((t) => {
        if (!t.armed) return
        clearTimeout(t.id)
        t.armed = false
        t.remaining = Math.max(0, t.remaining - (performance.now() - t.started))
      })
    },
    resume() {
      if (!paused || stopped) return
      paused = false
      anims.forEach((a) => a.play())
      timers.forEach(arm)
    },
    stop() {
      if (stopped) return
      stopped = true
      anims.forEach((a) => a.cancel())
      anims.clear()
      timers.forEach((t) => {
        clearTimeout(t.id)
        t.reject(stoppedError())
      })
      timers.clear()
    },
  }
}

// Every element the engine moves, found by data attributes in the demo.
function queryParts(root) {
  const one = (sel) => root.querySelector(sel)
  return {
    layer: (id) => one(`[data-layer="${id}"]`),
    content: (id) => one(`[data-layer="${id}"] [data-content]`),
    bar: (id) => one(`[data-bar="${id}"]`),
    press: (id) => one(`[data-press="${id}"]`),
    restart: one('[data-restart]'),
    dot: one('[data-dot]'),
    dotInner: one('[data-dot] > span'),
    ripple: one('[data-ripple]'),
    rippleInner: one('[data-ripple] > span'),
  }
}

// Removes every transform / opacity / z-index the engine wrote, so the demo
// shows its first frame (as set in CSS) again.
const MOVED = '[data-layer], [data-content], [data-bar], [data-press], [data-press] > span, [data-restart], [data-dot], [data-dot] > span, [data-ripple], [data-ripple] > span'
function clearInline(root) {
  root.querySelectorAll(MOVED).forEach((el) => {
    el.style.transform = ''
    el.style.opacity = ''
    el.style.zIndex = ''
  })
}

// Plays a demo: { screens, targets, steps, startDelay } (see PhoneDemo).
async function play(root, demo, run) {
  const { targets, steps, startDelay = 0 } = demo
  const T = TIMING
  const p = queryParts(root)
  const scrolled = new Map() // screen id → px scrolled
  const first = steps[0].screen
  let current = first
  // Where the finger rests before its first tap (share of width / height).
  const rest = () => ({ x: root.clientWidth * 0.62, y: root.clientHeight * 0.72 })
  let finger = rest()

  const place = (el, { x, y }) => {
    if (el) el.style.transform = `translate(${x}px, ${y}px)`
  }

  // Back to the very first frame: no inline styles left anywhere.
  const reset = () => {
    clearInline(root)
    scrolled.clear()
    current = first
    finger = rest()
    place(p.dot, finger)
  }

  // Nothing pops in mid-transition: decode every screen first.
  await Promise.all([...root.querySelectorAll('img')].map((img) => img.decode().catch(() => {})))
  if (run.stopped) return
  reset()
  await run.wait(startDelay)

  const swapBars = (from, to) =>
    from === to
      ? Promise.resolve()
      : Promise.all([
          run.animate(p.bar(from), [{ opacity: 1 }, { opacity: 0 }], { duration: T.tabBar, easing: 'ease' }),
          run.animate(p.bar(to), [{ opacity: 0 }, { opacity: 1 }], { duration: T.tabBar, easing: 'ease' }),
        ])

  // Moves from the current screen to `to`: push (forward), back, or swap.
  const go = (to, how) => {
    const from = current
    current = to
    const inEl = p.layer(to)
    const outEl = p.layer(from)
    inEl.style.zIndex = '2'
    outEl.style.zIndex = '1'
    const d = T.pushShift
    const moves =
      how === 'swap'
        ? [
            run.animate(inEl, [{ opacity: 0 }, { opacity: 1 }], { duration: T.swap, easing: 'ease' }),
            run.animate(outEl, [{ opacity: 1 }, { opacity: 0 }], { duration: T.swap, easing: 'ease' }),
          ]
        : [
            run.animate(
              inEl,
              [
                { transform: `translateX(${how === 'back' ? -d : d}px)`, opacity: 0 },
                { transform: 'translateX(0)', opacity: 1 },
              ],
              { duration: T.push, easing: T.pushEase },
            ),
            run.animate(
              outEl,
              [
                { transform: 'translateX(0)', opacity: 1 },
                { transform: `translateX(${how === 'back' ? d : -d}px)`, opacity: 0 },
              ],
              { duration: T.push, easing: T.pushEase },
            ),
          ]
    return Promise.all([...moves, swapBars(from, to)])
  }

  // One eased scroll of the current screen; 'end' = to the bottom.
  const scroll = async (to) => {
    const el = p.content(current)
    const max = Math.max(0, el.offsetHeight - root.clientHeight)
    const target = to === 'end' ? max : Math.min(max, (to * root.clientWidth) / 100)
    const from = scrolled.get(current) ?? 0
    scrolled.set(current, target)
    await run.animate(el, [{ transform: `translateY(${-from}px)` }, { transform: `translateY(${-target}px)` }], {
      duration: T.scroll,
      easing: T.scrollEase,
    })
  }

  // The finger: fade in, glide, aim, press (dot shrinks, ripple, the
  // element dips to 0.97).
  const tap = async (id) => {
    const { center, screen } = targets[id]
    const cqw = root.clientWidth / 100
    const point = { x: center[0] * cqw, y: center[1] * cqw - (scrolled.get(screen) ?? 0) }

    place(p.dot, finger)
    await run.animate(p.dotInner, [{ opacity: 0, transform: 'scale(1)' }, { opacity: 1, transform: 'scale(1)' }], {
      duration: T.dotIn,
      easing: 'ease-out',
    })
    await run.animate(p.dot, [{ transform: `translate(${finger.x}px, ${finger.y}px)` }, { transform: `translate(${point.x}px, ${point.y}px)` }], {
      duration: T.glide,
      easing: T.glideEase,
    })
    finger = point
    await run.wait(T.aim)

    place(p.ripple, point)
    const press = p.press(id)
    if (press) press.style.opacity = '1'
    await Promise.all([
      run.animate(p.dotInner, [{ transform: 'scale(1)' }, { transform: 'scale(0.85)' }], { duration: T.press, easing: 'ease-out' }),
      run.animate(p.rippleInner, [{ opacity: 0.5, transform: 'scale(0.4)' }, { opacity: 0, transform: 'scale(1)' }], {
        duration: T.press,
        easing: 'ease-out',
      }),
      run.animate(press?.firstElementChild, [{ transform: 'scale(1)' }, { transform: 'scale(0.97)', offset: 0.4 }, { transform: 'scale(1)' }], {
        duration: T.press,
        easing: 'ease-in-out',
      }),
    ])
    if (press) press.style.opacity = ''
  }

  const hideDot = () => run.animate(p.dotInner, [{ opacity: 1 }, { opacity: 0 }], { duration: T.dotOut, easing: 'ease-in' })

  // Loop end: the first screen fades in over whatever is showing, everything
  // underneath resets, then the overlay goes.
  const restart = async () => {
    await Promise.all([
      run.animate(p.restart, [{ opacity: 0 }, { opacity: 1 }], { duration: T.restart, easing: 'ease-in-out' }),
      swapBars(current, first),
    ])
    reset()
  }

  for (;;) {
    for (const [i, step] of steps.entries()) {
      if (i > 0) await Promise.all([go(step.screen, step.enter ?? 'push'), hideDot()])
      await run.wait(step.dwell)
      if (step.scroll != null) {
        await scroll(step.scroll)
        await run.wait(T.scrollSettle)
      }
      if (step.tap) await tap(step.tap)
    }
    await restart()
    await run.wait(T.loopWait)
  }
}

// Drives a PhoneDemo. mode: 'play' (runs / resumes), 'pause' (freezes where
// it is) or 'stop' (cancels mid-anything and snaps back to the first screen;
// the next 'play' starts over).
export function usePhoneAutoplay(rootRef, demo, mode) {
  const runRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (mode === 'stop') {
      runRef.current?.stop()
      runRef.current = null
      // Nothing half-faded left behind: back to the first frame.
      if (root) clearInline(root)
      return
    }
    if (mode === 'pause') {
      runRef.current?.pause()
      return
    }
    if (runRef.current) {
      runRef.current.resume()
      return
    }
    if (!root) return
    const run = createRunner()
    runRef.current = run
    play(root, demo, run).catch((err) => {
      if (err?.name !== ABORT) throw err
    })
  }, [mode, rootRef, demo])

  useEffect(
    () => () => {
      runRef.current?.stop()
      runRef.current = null
    },
    [],
  )
}
