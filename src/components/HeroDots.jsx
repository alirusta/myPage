import { useEffect, useRef } from 'react'
import { subscribeLight } from '../lib/cursorLight.js'
import { useHorizontal } from './layoutContext.js'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery.js'
import styles from './HeroDots.module.css'

// Dot field behind the hero. The dots sit on the same grid as the cursor
// light. Near the light they get brighter and bigger and a slow wave runs
// outwards (small radial offset). Same falloff as the light, same reach.
// Cheap on purpose: the idle dots are CSS, the canvas is only as big as the
// light's reach and follows it with a transform, and the loop only runs while
// the hero is on screen, the tab is visible and the light is on.
// Reduced motion: no wave, no easing, the dots just brighten near the pointer.

const WAVE_LENGTH = 3 // grid cells
const WAVE_PERIOD = 2200 // ms
const IDLE_MS = 1500 // wave keeps going this long after the last light change
const DOT = 1.15 // dot radius in px, matches the CSS dots

// Same curve as --light-falloff: gaussian, eased to 0 at the edge
const falloff = (r) => Math.exp(-4.2 * r * r) * (1 - r * r * r * r)

function HeroDots({ end = false }) {
  const reduced = usePrefersReducedMotion()
  const horizontal = useHorizontal()
  const fieldRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const field = fieldRef.current
    const canvas = canvasRef.current
    if (!field || !canvas) return undefined
    const ctx = canvas.getContext('2d')
    const tokens = getComputedStyle(document.documentElement)
    const local = getComputedStyle(field)
    const num = (styles, name, fallback) =>
      parseFloat(styles.getPropertyValue(name)) || fallback
    const grid = num(tokens, '--light-grid', 23)
    const reach = num(tokens, '--light-radius', 150)
    const ripple = num(local, '--hero-dots-ripple', 2.5)
    const peak = num(local, '--hero-dots-peak', 0.55)
    const color =
      tokens.getPropertyValue('--light-color').trim() || '255 255 255'
    const size = Math.ceil((reach + ripple + 4) * 2)

    let dpr = 1
    const setSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.height = Math.round(size * dpr)
      canvas.style.width = canvas.style.height = size + 'px'
    }
    setSize()

    // Latest light position (viewport px) and strength 0..1
    const light = { x: 0, y: 0, i: 0 }
    let visible = false
    let frame = 0
    let drawn = false
    let lastActive = 0

    const clear = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      drawn = false
    }

    const schedule = () => {
      if (!frame && visible && !document.hidden) {
        frame = requestAnimationFrame(draw)
      }
    }

    function draw(now) {
      frame = 0
      if (!visible || document.hidden || light.i < 0.002) {
        if (drawn) clear()
        return
      }
      const rect = field.getBoundingClientRect()
      const lx = light.x - rect.left
      const ly = light.y - rect.top
      // Canvas origin on a whole pixel, dots are placed relative to it
      const ox = Math.round(lx - size / 2)
      const oy = Math.round(ly - size / 2)
      canvas.style.transform = 'translate(' + ox + 'px, ' + oy + 'px)'
      clear()
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = 'rgb(' + color + ')'
      const phase = (now / WAVE_PERIOD) * Math.PI * 2
      const k = (Math.PI * 2) / (grid * WAVE_LENGTH)
      const i0 = Math.floor((lx - reach) / grid)
      const i1 = Math.ceil((lx + reach) / grid)
      const j0 = Math.floor((ly - reach) / grid)
      const j1 = Math.ceil((ly + reach) / grid)
      for (let j = j0; j <= j1; j++) {
        for (let i = i0; i <= i1; i++) {
          // Dot centres match the CSS background (tile centre)
          const cx = (i + 0.5) * grid
          const cy = (j + 0.5) * grid
          const dx = cx - lx
          const dy = cy - ly
          const d = Math.hypot(dx, dy)
          if (d >= reach) continue
          const f = falloff(d / reach) * light.i
          if (f < 0.01) continue
          const wave = reduced ? 0 : Math.sin(d * k - phase)
          const push = (wave * f * ripple) / (d || 1)
          const r = DOT * (1 + 0.55 * f + 0.3 * wave * f)
          ctx.globalAlpha = Math.min(1, peak * f * (0.8 + 0.2 * wave))
          ctx.beginPath()
          ctx.arc(cx + dx * push - ox, cy + dy * push - oy, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      drawn = true
      // The wave keeps moving while the light is on, but rests once the
      // cursor hasn't moved for a moment: redrawing every frame while idle
      // cost Firefox a lot. Reduced motion draws once per change instead
      if (!reduced && now - lastActive < IDLE_MS) schedule()
    }

    const onLight = (x, y, i) => {
      // Only a real change wakes the wave, not the tracker's scroll updates
      if (x !== light.x || y !== light.y || i !== light.i) {
        lastActive = performance.now()
      }
      light.x = x
      light.y = y
      light.i = i
      schedule()
    }

    let unsubscribe = () => {}
    let stopPointer = () => {}
    if (reduced) {
      // The tracker is off with reduced motion: plain pointer events, no easing
      const move = (event) => onLight(event.clientX, event.clientY, 1)
      const leave = () => onLight(light.x, light.y, 0)
      window.addEventListener('pointermove', move, { passive: true })
      window.addEventListener('pointerdown', move, { passive: true })
      window.addEventListener('pointerup', leave, { passive: true })
      window.addEventListener('pointercancel', leave, { passive: true })
      document.documentElement.addEventListener('mouseleave', leave)
      stopPointer = () => {
        window.removeEventListener('pointermove', move)
        window.removeEventListener('pointerdown', move)
        window.removeEventListener('pointerup', leave)
        window.removeEventListener('pointercancel', leave)
        document.documentElement.removeEventListener('mouseleave', leave)
      }
    } else {
      unsubscribe = subscribeLight(onLight)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) {
        schedule()
      } else {
        cancelAnimationFrame(frame)
        frame = 0
        if (drawn) clear()
      }
    })
    observer.observe(field)

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame)
        frame = 0
      } else {
        schedule()
      }
    }
    const onResize = () => {
      setSize()
      drawn = false
      schedule()
    }
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(frame)
      unsubscribe()
      stopPointer()
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
    }
  }, [reduced])

  const className = [styles.field, horizontal ? '' : styles.vertical, end ? styles.end : ''].join(' ')
  return (
    <div ref={fieldRef} className={className} aria-hidden="true" data-hero-dots>
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  )
}

export default HeroDots
