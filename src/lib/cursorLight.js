// The cursor as a soft white light. One shared tracker for the whole page:
// pointer/touch listeners only store the position, an rAF loop eases the
// light after it and writes CSS variables. Nothing reads layout in the event
// handlers. The loop stops as soon as everything has settled.
//
// On the layer element (not on :root, so a frame doesn't restyle the whole
//             document): --lx, --ly (smoothed viewport position, px),
//             --li (0..1 intensity). Only the glow and the grid read these.
// Per element with data-lit="surface" | "inset", only near the light:
//             --mx, --my (light position relative to the element, px)
//             --dx, --dy (direction from the element's centre to the light, -1..1)
//             --lit      (0..1, falls off with distance, times --li)
// The look lives in global.css (tokens --light-*).

// Share of the remaining distance per 60 fps frame. 0.18 feels like ~100 ms
const FOLLOW = 0.18
// Distance (px) below which the light jumps to the target
const SNAP = 0.5
// Durations (ms) for the intensity: light (or touch bloom) coming in, fading
// out after the mouse leaves the window, fading out after a touch ends
const FADE_IN = 150
const FADE_OUT_MOUSE = 400
const FADE_OUT_TOUCH = 900
// After a touch ends the light drifts on a little in the finger's direction
const DRIFT_MS = 140
// Elements a bit beyond the radius still get one last update to --lit: 0
const REACH = 1.15

// Other effects (the hero dot field) can follow the same light without their
// own pointer loop: fn(x, y, intensity, touch) runs once per tracker frame
const listeners = new Set()
export function subscribeLight(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

const readPx = (styles, name, fallback) =>
  parseFloat(styles.getPropertyValue(name)) || fallback

export function startCursorLight(layer, root = document.documentElement) {
  const target = { x: innerWidth / 2, y: innerHeight / 2 }
  const pos = { ...target }
  let intensity = 0
  // Timed tween for the intensity, eased out
  let fade = { from: 0, to: 0, start: 0, duration: 1 }
  const fadeTo = (to, duration) => {
    if (fade.to === to) return
    fade = { from: intensity, to, start: performance.now(), duration }
  }
  let touch = false
  let velocity = { x: 0, y: 0 }
  let lastMove = 0

  let radius = 150
  let touchRadius = 210
  const readTokens = () => {
    const styles = getComputedStyle(root)
    radius = readPx(styles, '--light-radius', 150)
    touchRadius = readPx(styles, '--light-radius-touch', 210)
  }
  readTokens()

  // Lit elements. Only the ones on screen are measured (IntersectionObserver),
  // their viewport rects are cached
  let elements = []
  const visible = new Set()
  const rects = new Map()
  const active = new Set()
  let listDirty = true
  let rectsDirty = true
  // Only touch the attribute when the mode changes: a write per pointermove
  // would invalidate styles for nothing
  const setMode = (mode) => {
    if (root.dataset.light !== mode) root.dataset.light = mode
  }

  // Frames to keep reading rects after a scroll: the horizontal track moves a
  // frame later (motion writes its transform after the scroll event)
  let scrollFrames = 0

  const resizeObserver = new ResizeObserver(() => {
    rectsDirty = true
    kick()
  })
  // A bit of margin, so elements just outside the viewport are ready when
  // they scroll in
  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          visible.add(entry.target)
        } else {
          visible.delete(entry.target)
          rects.delete(entry.target)
          if (active.delete(entry.target)) {
            entry.target.style.setProperty('--lit', '0')
          }
        }
      }
      rectsDirty = true
      kick()
    },
    { rootMargin: '200px' },
  )
  const refreshList = () => {
    resizeObserver.disconnect()
    intersectionObserver.disconnect()
    visible.clear()
    elements = [...document.querySelectorAll('[data-lit]')]
    elements.forEach((el) => {
      resizeObserver.observe(el)
      intersectionObserver.observe(el)
    })
    for (const el of active) {
      if (!elements.includes(el)) active.delete(el)
    }
    listDirty = false
    rectsDirty = true
  }
  // Sections mount and unmount (mode switch), so watch for new lit elements
  const mutationObserver = new MutationObserver(() => {
    listDirty = true
    kick()
  })
  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true,
    // e.g. the active nav item gets data-lit when it becomes active
    attributes: true,
    attributeFilter: ['data-lit'],
  })

  let frame = 0
  let lastTime = 0
  const kick = () => {
    if (frame || document.hidden) return
    // 0 = first frame after a pause, counts as one normal frame
    lastTime = 0
    frame = requestAnimationFrame(tick)
  }

  function tick(now) {
    frame = 0
    const dt = lastTime ? Math.min(64, Math.max(1, now - lastTime)) : 16.7
    lastTime = now

    // Frame-rate independent easing
    const follow = 1 - Math.pow(1 - FOLLOW, dt / 16.7)
    pos.x += (target.x - pos.x) * follow
    pos.y += (target.y - pos.y) * follow
    // The last half pixel isn't visible, snap so the loop can stop
    if (Math.hypot(target.x - pos.x, target.y - pos.y) < SNAP) {
      pos.x = target.x
      pos.y = target.y
    }
    const t = Math.min(1, Math.max(0, (now - fade.start) / fade.duration))
    const eased = 1 - Math.pow(1 - t, 3)
    intensity = fade.from + (fade.to - fade.from) * eased

    layer.style.setProperty('--lx', `${pos.x.toFixed(1)}px`)
    layer.style.setProperty('--ly', `${pos.y.toFixed(1)}px`)
    layer.style.setProperty('--li', intensity.toFixed(3))

    if (listDirty) {
      refreshList()
      // Elements that were lit may have lost data-lit (nav item no longer
      // active). The observer's attributeFilter can't tell which one changed
      for (const el of active) {
        if (!el.hasAttribute('data-lit')) {
          el.style.removeProperty('--lit')
          active.delete(el)
        }
      }
    }
    if (rectsDirty || scrollFrames > 0) {
      // Read all rects first, then write: one layout per frame at most
      for (const el of visible) rects.set(el, el.getBoundingClientRect())
      rectsDirty = false
      if (scrollFrames > 0) scrollFrames--
    }
    updateElements()
    for (const fn of listeners) fn(pos.x, pos.y, intensity, touch)

    const moving =
      pos.x !== target.x || pos.y !== target.y || t < 1 || scrollFrames > 0
    if (moving) kick()
  }

  function updateElements() {
    const r = touch ? touchRadius : radius
    for (const el of visible) {
      const rect = rects.get(el)
      if (!rect) continue
      // Distance from the light to the nearest point of the element
      const nx = Math.max(rect.left, Math.min(pos.x, rect.right))
      const ny = Math.max(rect.top, Math.min(pos.y, rect.bottom))
      const distance = Math.hypot(pos.x - nx, pos.y - ny)
      if (distance > r * REACH || intensity < 0.001) {
        if (active.has(el)) {
          el.style.setProperty('--lit', '0')
          active.delete(el)
        }
        continue
      }
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const len = Math.hypot(pos.x - cx, pos.y - cy) || 1
      const falloff = Math.max(0, 1 - distance / r)
      el.style.setProperty('--mx', `${(pos.x - rect.left).toFixed(1)}px`)
      el.style.setProperty('--my', `${(pos.y - rect.top).toFixed(1)}px`)
      el.style.setProperty('--dx', ((pos.x - cx) / len).toFixed(3))
      el.style.setProperty('--dy', ((pos.y - cy) / len).toFixed(3))
      el.style.setProperty('--lit', (falloff * falloff * intensity).toFixed(3))
      active.add(el)
    }
  }

  // --- Input ------------------------------------------------------------

  const onPointerMove = (event) => {
    if (event.pointerType === 'touch') return
    touch = false
    setMode('mouse')
    target.x = event.clientX
    target.y = event.clientY
    // First move after the light was off: start right at the cursor
    if (intensity < 0.01) {
      pos.x = target.x
      pos.y = target.y
    }
    fadeTo(1, FADE_IN)
    kick()
  }

  const onMouseLeave = () => {
    if (touch) return
    fadeTo(0, FADE_OUT_MOUSE)
    kick()
  }

  const moveTouch = (t, now) => {
    const dt = Math.max(1, now - lastMove)
    velocity = {
      x: (t.clientX - target.x) / dt,
      y: (t.clientY - target.y) / dt,
    }
    lastMove = now
    target.x = t.clientX
    target.y = t.clientY
  }

  const onTouchStart = (event) => {
    const t = event.touches[0]
    if (!t) return
    touch = true
    setMode('touch')
    target.x = pos.x = t.clientX
    target.y = pos.y = t.clientY
    velocity = { x: 0, y: 0 }
    lastMove = performance.now()
    fadeTo(1, FADE_IN)
    rectsDirty = true
    kick()
  }

  const onTouchMove = (event) => {
    const t = event.touches[0]
    if (!t) return
    moveTouch(t, performance.now())
    kick()
  }

  const onTouchEnd = (event) => {
    if (event.touches.length) return
    // Drift on a little, then fade out
    target.x += velocity.x * DRIFT_MS
    target.y += velocity.y * DRIFT_MS
    fadeTo(0, FADE_OUT_TOUCH)
    kick()
  }

  const onScroll = () => {
    scrollFrames = 6
    kick()
  }

  const onResize = () => {
    readTokens()
    rectsDirty = true
    kick()
  }

  const onVisibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(frame)
      frame = 0
    } else {
      rectsDirty = true
      kick()
    }
  }

  // All passive, nothing calls preventDefault: scrolling stays untouched
  const passive = { passive: true }
  window.addEventListener('pointermove', onPointerMove, passive)
  document.documentElement.addEventListener('mouseleave', onMouseLeave)
  window.addEventListener('blur', onMouseLeave)
  window.addEventListener('touchstart', onTouchStart, passive)
  window.addEventListener('touchmove', onTouchMove, passive)
  window.addEventListener('touchend', onTouchEnd, passive)
  window.addEventListener('touchcancel', onTouchEnd, passive)
  window.addEventListener('scroll', onScroll, passive)
  window.addEventListener('resize', onResize)
  document.addEventListener('visibilitychange', onVisibility)

  return function stopCursorLight() {
    cancelAnimationFrame(frame)
    window.removeEventListener('pointermove', onPointerMove)
    document.documentElement.removeEventListener('mouseleave', onMouseLeave)
    window.removeEventListener('blur', onMouseLeave)
    window.removeEventListener('touchstart', onTouchStart)
    window.removeEventListener('touchmove', onTouchMove)
    window.removeEventListener('touchend', onTouchEnd)
    window.removeEventListener('touchcancel', onTouchEnd)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onResize)
    document.removeEventListener('visibilitychange', onVisibility)
    resizeObserver.disconnect()
    intersectionObserver.disconnect()
    mutationObserver.disconnect()
    for (const name of ['--lx', '--ly', '--li'])
      layer.style.removeProperty(name)
    delete root.dataset.light
    for (const el of active) el.style.setProperty('--lit', '0')
  }
}
