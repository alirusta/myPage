import { useCallback, useLayoutEffect, useRef } from 'react'
import { useMotionValueEvent } from 'motion/react'
import { useHorizontal } from './layoutContext.js'
import styles from './FlowLine.module.css'

// Dashed line from the hero through all sections, horizontal mode only.
// It runs above or below each section's content and swings through the gaps
// between sections, so it never crosses text. Built when the layout changes
// (resize or content size change), never while scrolling. Drawing in: the
// path only moves rightwards, so a mask with a soft-edged gradient reveals it
// up to an x position that follows the scroll.

const CONTENT = 'h1, h2, h3, p, a, img, li, form, [data-lit]'
// length of the soft end of the drawn part
const FADE = 160
// keep the line this far from content and from the bottom edge
const MARGIN = 14
const MAX_WAVE = 36

function FlowLine() {
  const { scrolled, layout } = useHorizontal()
  const svgRef = useRef(null)
  const lineRef = useRef(null)
  const maskRectRef = useRef(null)
  const gradientRef = useRef(null)
  const trackWidth = useRef(0)

  // The drawn part reaches 75 % of the stage, and the end of the track when
  // the scroll does
  const update = useCallback(
    (v) => {
      if (!layout) return
      const end = layout.range || 1
      const tip = v + layout.stageWidth * (0.75 + 0.25 * Math.min(v / end, 1))
      const x = Math.min(tip, trackWidth.current)
      gradientRef.current.setAttribute('x1', x)
      gradientRef.current.setAttribute('x2', x + FADE)
    },
    [layout],
  )

  useMotionValueEvent(scrolled, 'change', update)

  useLayoutEffect(() => {
    if (!layout) return undefined
    const svg = svgRef.current
    const track = svg.parentElement
    const sections = [...track.children].filter(
      (el) => el.tagName === 'SECTION',
    )

    const build = () => {
      const box = track.getBoundingClientRect()
      const height = track.clientHeight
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
      maskRectRef.current.setAttribute('width', width)
      maskRectRef.current.setAttribute('height', height)
      trackWidth.current = width
      update(scrolled.get())
    }

    build()
    // The sections' own size can stay the same while their content changes
    // (language switch, wrapping text), so watch the content boxes too
    const observer = new ResizeObserver(build)
    for (const section of sections) observer.observe(section.lastElementChild)
    return () => observer.disconnect()
  }, [layout, scrolled, update])

  return (
    <svg ref={svgRef} className={styles.flow} aria-hidden="true">
      <linearGradient
        ref={gradientRef}
        id="flow-fade"
        gradientUnits="userSpaceOnUse"
        x1="0"
        x2={FADE}
      >
        <stop offset="0" stopColor="#fff" />
        <stop offset="1" stopColor="#000" />
      </linearGradient>
      <mask id="flow-mask" maskUnits="userSpaceOnUse">
        <rect ref={maskRectRef} fill="url(#flow-fade)" />
      </mask>
      <path ref={lineRef} className={styles.line} mask="url(#flow-mask)" />
    </svg>
  )
}

export default FlowLine
