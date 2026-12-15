import { useCallback, useLayoutEffect, useRef } from 'react'
import { motion, useMotionValue, useMotionValueEvent } from 'motion/react'
import { useHorizontal } from './layoutContext.js'
import styles from './FlowLine.module.css'

// Dashed line from the hero through all sections, horizontal mode only.
// It runs above or below each section's content and swings through the gaps
// between sections, so it never crosses text. Built when the layout changes
// (resize), never while scrolling. Drawing in: a solid copy of the path masks
// the dashed one, its stroke-dashoffset follows the scroll.

const CONTENT = 'h1, h2, h3, p, a, img, li, form, [data-lit]'
const SAMPLES = 200
// keep the line this far from content and from the bottom edge
const MARGIN = 14
const MAX_WAVE = 36

function FlowLine() {
  const { scrolled, layout } = useHorizontal()
  const svgRef = useRef(null)
  const lineRef = useRef(null)
  const maskRef = useRef(null)
  // x of evenly spaced points along the path, for x -> drawn fraction
  const samplesRef = useRef(null)
  const offset = useMotionValue(1)

  // Tip of the line sits at 75 % of the stage and reaches the end of the
  // track when the scroll does
  const update = useCallback(
    (v) => {
      const xs = samplesRef.current
      if (!xs || !layout) return
      const end = layout.range || 1
      const reach = v + layout.stageWidth * (0.75 + 0.25 * Math.min(v / end, 1))
      let lo = 0
      let hi = xs.length - 1
      if (reach >= xs[hi]) return offset.set(0)
      if (reach <= xs[0]) return offset.set(1)
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1
        if (xs[mid] <= reach) lo = mid
        else hi = mid
      }
      const f = (lo + (reach - xs[lo]) / (xs[hi] - xs[lo] || 1)) / SAMPLES
      offset.set(1 - f)
    },
    [layout, offset],
  )

  useMotionValueEvent(scrolled, 'change', update)

  useLayoutEffect(() => {
    if (!layout) return
    const svg = svgRef.current
    const track = svg.parentElement
    const box = track.getBoundingClientRect()
    const height = track.clientHeight
    const sections = [...track.children].filter(
      (el) => el.tagName === 'SECTION',
    )
    // below the nav pill (= the sections' top padding)
    const ceiling = parseFloat(getComputedStyle(sections[0]).paddingTop)

    const lanes = sections.map((section, i) => {
      let top = Infinity
      let bottom = -Infinity
      let left = Infinity
      let right = -Infinity
      for (const el of section.querySelectorAll(CONTENT)) {
        const r = el.getBoundingClientRect()
        if (!r.width || !r.height) continue
        top = Math.min(top, r.top - box.top)
        bottom = Math.max(bottom, r.bottom - box.top)
        left = Math.min(left, r.left - box.left)
        right = Math.max(right, r.right - box.left)
      }
      const above = [ceiling, top - MARGIN]
      const below = [bottom + MARGIN, height - MARGIN]
      const room = ([a, b]) => b - a
      // alternate below / above, unless that side has no room
      let band = i % 2 ? above : below
      const other = i % 2 ? below : above
      if (room(band) < 24 && room(other) > room(band)) band = other
      const wave = Math.max(0, Math.min(MAX_WAVE, room(band) / 2 - 4))
      return { left, right, y: (band[0] + band[1]) / 2, wave }
    })

    const n = (v) => Math.round(v * 10) / 10
    let d = ''
    lanes.forEach(({ left, right, y, wave }, i) => {
      if (i === 0) d = `M${n(left)} ${n(y)}`
      else {
        // S-curve through the gap to this section's lane
        const prev = lanes[i - 1]
        const k = Math.max(0, left - prev.right) * 0.6
        d += ` C${n(prev.right + k)} ${n(prev.y)} ${n(left - k)} ${n(y)} ${n(left)} ${n(y)}`
      }
      // gentle wave along the content
      const w = right - left
      const s = i % 2 ? 1 : -1
      d += ` C${n(left + w / 3)} ${n(y - s * wave)} ${n(left + (2 * w) / 3)} ${n(y + s * wave)} ${n(right)} ${n(y)}`
    })

    const width = layout.offsets.at(-1) + layout.widths.at(-1)
    svg.setAttribute('width', width)
    svg.setAttribute('height', height)
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`)
    lineRef.current.setAttribute('d', d)
    maskRef.current.setAttribute('d', d)

    const path = maskRef.current
    const total = path.getTotalLength()
    samplesRef.current = Array.from(
      { length: SAMPLES + 1 },
      (_, i) => path.getPointAtLength((total * i) / SAMPLES).x,
    )
    update(scrolled.get())
  }, [layout, scrolled, update])

  return (
    <svg ref={svgRef} className={styles.flow} aria-hidden="true">
      <mask id="flow-mask" maskUnits="userSpaceOnUse">
        <motion.path
          ref={maskRef}
          className={styles.draw}
          pathLength="1"
          strokeDasharray="1 1"
          style={{ strokeDashoffset: offset }}
        />
      </mask>
      <path ref={lineRef} className={styles.line} mask="url(#flow-mask)" />
    </svg>
  )
}

export default FlowLine
