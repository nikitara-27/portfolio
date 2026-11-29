/*
 * confetti-footer.js — tissue-paper confetti under a frosted film.
 * Ported from the Claude Design "Portfolio footer — vellum confetti" canvas.
 *
 * Usage (see components/Footer.jsx):
 *   const confetti = initConfettiFooter(footerEl)
 *   ...
 *   confetti.destroy()
 *
 * The footer element must be position: relative. Put your text inside an element
 * with position: relative (the "film"), so it sits above the confetti canvas.
 * Interactions: cursor / finger pushes the tissue aside, it drifts back;
 * click or tap anywhere = celebration burst; phone tilt slides the tissue
 * (first tap asks for motion access on iPhone).
 *
 * Motion: the idle drift only runs while someone is interacting with the
 * footer (pointer over it, or a touch in the last few seconds), so nothing
 * moves on its own indefinitely (WCAG 2.2.2). With prefers-reduced-motion the
 * tissue is completely still: no drift, no push, no tilt and no burst.
 */
const TISSUE = ['#E5655B', '#86C76F', '#5F82DA', '#F1D54E', '#E39BC8', '#6FC2DF', '#D93F3A', '#5DAE5E', '#D9D6CF'];

  function drawShape(ctx, k, s, c) {
    ctx.fillStyle = c;
    ctx.beginPath();
    if (k === 'star') {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const rr = i % 2 ? s * 0.27 : s * 0.56;
        const a = i * Math.PI / 5 - Math.PI / 2;
        pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
      }
      const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      const m0 = mid(pts[9], pts[0]);
      ctx.moveTo(m0[0], m0[1]);
      for (let i = 0; i < 10; i++) {
        const p = pts[i], m = mid(p, pts[(i + 1) % 10]);
        ctx.quadraticCurveTo(p[0], p[1], m[0], m[1]);
      }
      ctx.closePath();
    } else if (k === 'strip') {
      ctx.rect(-s * 0.75, -s * 0.16, s * 1.5, s * 0.32);
    } else {
      ctx.arc(0, 0, s * 0.3, 0, Math.PI * 2);
    }
    ctx.fill();
  }

  function makeCanvas(root, z) {
    const c = document.createElement('canvas');
    c.setAttribute('aria-hidden', 'true');
    Object.assign(c.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block', pointerEvents: 'none', zIndex: z });
    return c;
  }

export function initConfettiFooter(root, opts) {
    // avoid: optional () => [{ x, y, w, h }] areas (relative to root) that
    // tissue must not rest behind, e.g. the text on the mobile footer. Pieces
    // are placed outside them, and re-placed when the footer changes size.
    // count: optional fixed number of pieces (number or () => number|null).
    opts = Object.assign({ density: 1, onBurst: null, avoid: null, count: null }, opts || {});
    const field = makeCanvas(root, '0');
    const burst = makeCanvas(root, '3');
    root.insertBefore(field, root.firstChild);
    root.appendChild(burst);
    root.style.touchAction = root.style.touchAction || 'pan-y';

    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
    let W = 0, H = 0, dpr = 1, t = 0, last = performance.now(), raf = 0;
    let pieces = [], parts = [];
    const ptr = { x: -9999, y: -9999, on: false };
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    let tiltAsked = false;
    // Idle drift eases in while interacting and back out when it stops.
    const ACTIVE_FOR_MS = 3000;
    let lastActive = -Infinity, activity = 0;

    const avoidRects = () => (typeof opts.avoid === 'function' ? opts.avoid() || [] : []);

    // True if a piece (as a circle that covers it at any rotation) at hx, hy
    // stays clear of every avoid area, with a little breathing room.
    function isClear(hx, hy, k, s, rects) {
      const r = (k === 'strip' ? 0.78 : 0.58) * s, pad = 6;
      return rects.every(({ x, y, w, h }) => {
        const nx = Math.max(x - pad, Math.min(hx, x + w + pad));
        const ny = Math.max(y - pad, Math.min(hy, y + h + pad));
        return Math.hypot(hx - nx, hy - ny) >= r;
      });
    }

    function seed() {
      const fixed = typeof opts.count === 'function' ? opts.count() : opts.count;
      const n = fixed || Math.round(Math.min(70, Math.max(16, (W * H) / 21000)) * opts.density);
      const scale = Math.max(0.55, Math.min(1, W / 1200));
      const kinds = ['star', 'star', 'star', 'strip', 'strip', 'strip', 'dot'];
      const rects = avoidRects();
      pieces = [];
      for (let i = 0; i < n; i++) {
        let hx, hy, k, s;
        if (rects.length) {
          // Keep-out areas (mobile): gather several valid spots and keep the
          // one farthest from pieces already placed, so tissue spreads around
          // all the edges and into the card's free space instead of clumping.
          let best = null, found = 0, shrink = 1;
          for (let tries = 0; tries < 200 && found < 12; tries++) {
            // After every 25 misses try a slightly smaller piece.
            if (tries && tries % 25 === 0 && !found) shrink = Math.max(0.5, shrink * 0.85);
            const ck = kinds[Math.floor(Math.random() * kinds.length)];
            const cs = (ck === 'strip' ? 90 + Math.random() * 90 : 80 + Math.random() * 90) * scale * shrink;
            // Centres stay close enough that most of each piece shows.
            const m = cs * 0.25;
            const cx = -m + Math.random() * (W + 2 * m), cy = -m + Math.random() * (H + 2 * m);
            if (!isClear(cx, cy, ck, cs, rects)) continue;
            found++;
            const spread = pieces.reduce((d, p) => Math.min(d, Math.hypot(p.hx - cx, p.hy - cy)), Infinity);
            if (!best || spread > best.spread) best = { cx, cy, ck, cs, spread };
          }
          if (!best) continue; // genuinely no room left
          hx = best.cx; hy = best.cy; k = best.ck; s = best.cs;
        } else {
          hx = -40 + Math.random() * (W + 80); hy = -40 + Math.random() * (H + 80);
          k = kinds[Math.floor(Math.random() * kinds.length)];
          s = (k === 'strip' ? 90 + Math.random() * 90 : 80 + Math.random() * 90) * scale;
        }
        const vr0 = (Math.random() - 0.5) * 0.004;
        pieces.push({ hx, hy, x: hx, y: hy, vx: 0, vy: 0, r: Math.random() * 6.28, vr: 0, vr0, // starts still
          s, k, c: TISSUE[i % TISSUE.length], ph: Math.random() * 6.28, z: 0.6 + Math.random() * 0.9, a: 0.7 + Math.random() * 0.22 });
      }
    }

    function resize() {
      const oldW = W, oldH = H;
      W = root.clientWidth; H = root.clientHeight;
      if (!W || !H) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      [field, burst].forEach(c => { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); });
      // With avoid areas the layout itself may have changed, so re-place.
      if (!pieces.length || !oldW || avoidRects().length) { seed(); return; }
      const sx = W / oldW, sy = H / oldH;
      pieces.forEach(p => { p.hx *= sx; p.hy *= sy; p.x *= sx; p.y *= sy; });
    }

    function local(e) { const r = root.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }

    function shock(x, y, power, R) {
      pieces.forEach(p => {
        const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) || 1;
        if (d < R) { const f = (1 - d / R) * power; p.vx += dx / d * f; p.vy += dy / d * f; p.vr += (Math.random() - 0.5) * 0.3 * (1 - d / R); }
      });
    }

    function onOrient(e) {
      if (e.gamma == null) return;
      const c = v => Math.max(-1, Math.min(1, v));
      tilt.tx = c(e.gamma / 25);
      tilt.ty = c(((e.beta == null ? 45 : e.beta) - 45) / 25);
    }
    function askTilt() {
      if (reduced || tiltAsked) return; tiltAsked = true;
      const DOE = window.DeviceOrientationEvent;
      if (DOE && typeof DOE.requestPermission === 'function') {
        DOE.requestPermission().then(r => { if (r === 'granted') window.addEventListener('deviceorientation', onOrient); }).catch(() => {});
      }
    }

    function celebrate(e) {
      if (reduced) return;
      const o = e && e.clientX != null ? local(e) : { x: W / 2, y: H / 2 };
      const n = reduced ? 40 : 150;
      for (let i = 0; i < n; i++) {
        const ang = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.2;
        const sp = 6 + Math.random() * 13;
        parts.push({ x: o.x, y: o.y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4,
          s: 16 + Math.random() * 22, k: ['star', 'strip', 'star', 'strip', 'dot'][i % 5], c: TISSUE[i % TISSUE.length],
          life: 1, decay: 0.32 + Math.random() * 0.3, wob: Math.random() * 6.28 });
      }
      shock(o.x, o.y, 16, 460);
      if (typeof opts.onBurst === 'function') opts.onBurst();
    }

    const onMove = e => { const p = local(e); ptr.x = p.x; ptr.y = p.y; ptr.on = true; lastActive = performance.now(); };
    const onLeave = () => { ptr.on = false; };
    const onDown = e => { const p = local(e); ptr.x = p.x; ptr.y = p.y; lastActive = performance.now(); if (!reduced) shock(p.x, p.y, 7, 170); askTilt(); };
    const onClick = e => { if (e.target.closest('a, button')) return; celebrate(e); };
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('click', onClick);

    const DOE = window.DeviceOrientationEvent;
    if (!reduced && DOE && isTouch && typeof DOE.requestPermission !== 'function') window.addEventListener('deviceorientation', onOrient);

    function loop(now) {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now; t += dt;
      const f = dt * 60;
      tilt.x += (tilt.tx - tilt.x) * 0.08 * f; tilt.y += (tilt.ty - tilt.y) * 0.08 * f;
      const interacting = !reduced && (ptr.on || now - lastActive < ACTIVE_FOR_MS);
      activity += ((interacting ? 1 : 0) - activity) * 0.04 * f;
      if (!interacting && activity < 0.001) activity = 0;
      const drift = activity, damp = Math.pow(0.86, f);
      const fc = field.getContext('2d');
      fc.setTransform(dpr, 0, 0, dpr, 0, 0);
      fc.globalCompositeOperation = 'source-over'; fc.globalAlpha = 1;
      fc.fillStyle = '#FFFFFF'; fc.fillRect(0, 0, W, H);
      fc.globalCompositeOperation = 'multiply';
      for (const p of pieces) {
        const tx = p.hx + Math.sin(t * 0.7 + p.ph) * 6 * drift + tilt.x * 48 * p.z;
        const ty = p.hy + Math.cos(t * 0.6 + p.ph) * 6 * drift + tilt.y * 48 * p.z;
        let ax = (tx - p.x) * 0.035, ay = (ty - p.y) * 0.035;
        if (ptr.on && !reduced) {
          const dx = p.x - ptr.x, dy = p.y - ptr.y, d = Math.hypot(dx, dy) || 1, R = 190;
          if (d < R) { const k = 1 - d / R; ax += dx / d * k * 2.4; ay += dy / d * k * 2.4; p.vr += (dx > 0 ? 1 : -1) * k * 0.006; }
        }
        p.vx = (p.vx + ax * f) * damp; p.vy = (p.vy + ay * f) * damp;
        p.x += p.vx * f; p.y += p.vy * f;
        p.vr += (p.vr0 * drift - p.vr) * 0.03 * f; // idle spin also only while interacting
        if (!interacting) {
          // Snap leftover motion to rest so a settled footer is truly still.
          if (Math.abs(p.vr) < 1e-4) p.vr = 0;
          if (Math.abs(p.vx) < 0.01 && Math.abs(tx - p.x) < 0.05) { p.vx = 0; p.x = tx; }
          if (Math.abs(p.vy) < 0.01 && Math.abs(ty - p.y) < 0.05) { p.vy = 0; p.y = ty; }
        }
        p.r += p.vr * f + tilt.x * 0.003 * f;
        fc.save(); fc.globalAlpha = p.a; fc.translate(p.x, p.y); fc.rotate(p.r); drawShape(fc, p.k, p.s, p.c); fc.restore();
      }
      fc.globalCompositeOperation = 'source-over'; fc.globalAlpha = 1;

      const bc = burst.getContext('2d');
      bc.setTransform(dpr, 0, 0, dpr, 0, 0); bc.clearRect(0, 0, W, H);
      const keep = [];
      for (const q of parts) {
        q.vy += 0.32 * f; q.vx *= Math.pow(0.985, f);
        q.x += q.vx * f + Math.sin(q.wob + t * 6) * 0.6; q.y += q.vy * f;
        q.r += q.vr * f; q.life -= q.decay * dt;
        if (q.life > 0 && q.y < H + 40) {
          keep.push(q);
          bc.save(); bc.globalAlpha = Math.min(0.88, q.life * 1.6); bc.translate(q.x, q.y); bc.rotate(q.r); drawShape(bc, q.k, q.s, q.c); bc.restore();
        }
      }
      parts = keep;
    }

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro) ro.observe(root);
    resize();
    raf = requestAnimationFrame(loop);

    return {
      celebrate,
      // Re-spread the pieces, e.g. after the layout inside the footer changed.
      refresh() { if (W && H) seed(); },
      get pieceCount() { return pieces.length; },
      destroy() {
        cancelAnimationFrame(raf);
        if (ro) ro.disconnect();
        window.removeEventListener('deviceorientation', onOrient);
        root.removeEventListener('pointermove', onMove);
        root.removeEventListener('pointerleave', onLeave);
        root.removeEventListener('pointerdown', onDown);
        root.removeEventListener('click', onClick);
        field.remove();
        burst.remove();
      },
    };
}
