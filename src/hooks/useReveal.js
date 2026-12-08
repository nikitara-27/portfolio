import { useEffect } from 'react'

// Fade-and-rise reveal for content blocks, the first time each one scrolls
// into view (styles: [data-reveal] in global.css). Once shown, a block stays.
//
// useReveal({ root, blocks, groups, exclude })
// - root: selector for the area to scan (e.g. the case study column).
// - blocks: selector for blocks that reveal on their own.
// - groups: selector for rows whose children reveal together, STAGGER_MS
//   apart (e.g. three-column rows).
// - exclude: selector; anything inside a match is left alone (sticky scenes,
//   autoplay demos with their own motion).
//
// - Progressive: content is only hidden once this runs (html.reveal-ready),
//   so without JS everything is visible. Reduced motion: does nothing.
// - Blocks already on screen when the page opens (or when the browser
//   restores the scroll position or jumps to a #section), before the visitor
//   has scrolled themselves, appear at once, without the fade.
// - A fast scroll can carry a block past the screen between two frames
//   without it ever counting as "in view"; anything already scrolled past
//   is shown too, so nothing stays invisible above you.
// - Once every block has been shown, the observer and listeners go.
const STAGGER_MS = 80
const READY = 'reveal-ready'

export function useReveal({ root, blocks, groups, exclude }) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const scope = document.querySelector(root)
    if (!scope) return undefined
    const keep = (el) => !(exclude && el.closest(exclude))

    // targets: what the observer watches; each maps to the elements it shows.
    const targets = new Map()
    scope.querySelectorAll(blocks).forEach((el) => {
      if (keep(el)) targets.set(el, [el])
    })
    if (groups) {
      scope.querySelectorAll(groups).forEach((group) => {
        if (!keep(group)) return
        const children = [...group.children]
        children.forEach((child, i) => child.style.setProperty('--reveal-delay', `${i * STAGGER_MS}ms`))
        targets.set(group, children)
      })
    }
    targets.forEach((els) => els.forEach((el) => el.setAttribute('data-reveal', '')))

    // Until the visitor scrolls (wheel, touch, keys, a click), reveals are instant.
    let userScrolled = false
    const onInput = () => {
      userScrolled = true
    }
    const inputs = ['wheel', 'touchmove', 'keydown', 'pointerdown']
    inputs.forEach((type) => window.addEventListener(type, onInput, { passive: true }))

    let frame = 0
    let done = false
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(sweep)
    }
    // Everything shown: nothing left to watch.
    const stop = () => {
      if (done) return
      done = true
      io.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      inputs.forEach((type) => window.removeEventListener(type, onInput))
    }

    const show = (target, instant) => {
      const els = targets.get(target)
      if (!els) return
      targets.delete(target)
      io.unobserve(target)
      els.forEach((el) => {
        if (instant) el.setAttribute('data-reveal-instant', '')
        el.setAttribute('data-revealed', '')
      })
      if (!targets.size) stop()
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const passed = entry.boundingClientRect.bottom < 0
          if (entry.isIntersecting || passed) show(entry.target, !userScrolled || passed)
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    )

    // Show what's on screen right now before anything is hidden.
    const vh = window.innerHeight
    targets.forEach((_, target) => {
      const r = target.getBoundingClientRect()
      if (r.top < vh * 0.9 && r.bottom > 0) show(target, true)
    })
    document.documentElement.classList.add(READY)
    targets.forEach((_, target) => io.observe(target))

    // Catch blocks a fast scroll skipped right past.
    function sweep() {
      frame = 0
      targets.forEach((_, target) => {
        if (target.getBoundingClientRect().bottom < 0) show(target, true)
      })
    }
    if (targets.size) window.addEventListener('scroll', onScroll, { passive: true })
    else stop()

    return () => {
      stop()
      document.documentElement.classList.remove(READY)
    }
  }, [root, blocks, groups, exclude])
}
