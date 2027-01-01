import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useHorizontal, useSectionIndex } from './layoutContext.js'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery.js'
import styles from './Timeline.module.css'

// Experience as a "metro" timeline. A line draws itself while you scroll; when
// its tip reaches a stop, the dot pops, the stem draws along its elbow and then
// the card fades in. Scrolling back plays it in reverse.
// - horizontal mode: the line runs left to right through the middle of the
//   stage, entries alternate above and below. The section grows with the
//   number of entries (width in Timeline.module.css).
// - vertical mode: the same, running downwards.
// - reduced motion: static, everything visible.
// Only transform and opacity are animated. Sizes are measured on resize, never
// inside scroll callbacks.

/**
 * @param {object} props
 * @param {React.ReactNode} props.heading section heading, sits before the first stop
 * @param {{ id: string, year: string, period: string, role: string, company: string, text: string, education?: string }[]} props.entries
 */
function Timeline({ heading, entries }) {
  const horizontal = useHorizontal()
  const reduced = usePrefersReducedMotion()
  if (horizontal && !reduced) {
    return <MetroTimeline heading={heading} entries={entries} />
  }
  return (
    <VerticalTimeline heading={heading} entries={entries} still={reduced} />
  )
}

// Education stops have a hollow dot
const dotClass = (base, entry) =>
  entry.education ? `${base} ${styles.hollow}` : base

// Card content, the same in all modes
function Card({ entry }) {
  return (
    <>
      {entry.education && <p className={styles.education}>{entry.education}</p>}
      <h3>{entry.role}</h3>
      <p className={styles.company}>{entry.company}</p>
      {entry.text && <p className={styles.text}>{entry.text}</p>}
    </>
  )
}

// --- Horizontal ------------------------------------------------------------

function MetroTimeline({ heading, entries }) {
  const { scrolled, layout } = useHorizontal()
  const index = useSectionIndex()
  const fillRef = useRef(null)
  const tailRef = useRef(null)
  // length: first to last dot in px, tail: extra scroll after the last dot
  const [size, setSize] = useState({ length: 0, tail: 1 })

  useLayoutEffect(() => {
    const measure = () => {
      const length = fillRef.current.offsetWidth
      const tail = Math.max(1, tailRef.current.offsetWidth)
      setSize((prev) =>
        prev.length === length && prev.tail === tail ? prev : { length, tail },
      )
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(fillRef.current)
    observer.observe(tailRef.current)
    return () => observer.disconnect()
  }, [])

  const offset = layout?.offsets[index] ?? 0
  // u: how far the track has scrolled into this section, in px. 0 = the
  // section's left edge is at the left of the stage ("arrival"), negative
  // while it's still coming in from the right
  const u = useTransform(scrolled, (v) => v - offset)
  // Scroll distance over which the line draws: the section's extra width
  // minus the tail, during which the last card plays. The line is longer than
  // that, so the tip moves to the right across the screen while drawing
  const width = layout?.widths[index] ?? 0
  const travel = Math.max(1, width - (layout?.stageWidth ?? 0) - size.tail)
  const step = entries.length > 1 ? travel / (entries.length - 1) : 0
  const fill = useTransform(u, [0, travel], [0, 1])
  const tipX = useTransform(u, [0, travel], [0, size.length])

  return (
    <div className={styles.metro} style={{ '--n': entries.length }}>
      <div className={styles.metroHeading}>{heading}</div>
      <div className={styles.rail} aria-hidden="true" />
      <motion.div
        ref={fillRef}
        className={styles.fill}
        style={{ scaleX: fill }}
        aria-hidden="true"
      />
      <motion.div
        className={styles.tip}
        style={{ x: tipX }}
        aria-hidden="true"
      />
      <span ref={tailRef} className={styles.tailProbe} aria-hidden="true" />
      <ol className={styles.stops}>
        {entries.map((entry, i) => (
          <MetroStop
            key={entry.id}
            entry={entry}
            index={i}
            u={u}
            // entry 0 plays while the section comes in, so it's complete on
            // arrival; the others start when the tip reaches their dot
            start={i === 0 ? -size.tail : i * step}
            span={size.tail}
          />
        ))}
      </ol>
    </div>
  )
}

function MetroStop({ entry, index, u, start, span }) {
  const above = index % 2 === 0
  const at = (f) => start + f * span
  const dot = useTransform(u, [at(0), at(0.15), at(0.3)], [0, 1.4, 1])
  const label = useTransform(u, [at(0), at(0.3)], [0, 1])
  const stemV = useTransform(u, [at(0.15), at(0.45)], [0, 1])
  const stemH = useTransform(u, [at(0.45), at(0.6)], [0, 1])
  const card = useTransform(u, [at(0.55), at(1)], [0, 1])
  const cardY = useTransform(u, [at(0.55), at(1)], [above ? 8 : -8, 0])
  // Parallax: the year moves at 85 % of the content's speed
  const yearX = useTransform(u, (v) => (v - start) * 0.15)

  return (
    <li
      className={`${styles.stop} ${above ? styles.above : styles.below}`}
      style={{ '--i': index }}
    >
      <motion.span
        className={styles.year}
        style={{ x: yearX, opacity: card }}
        aria-hidden="true"
      >
        {entry.year}
      </motion.span>
      <motion.span
        className={dotClass(styles.dot, entry)}
        style={{ scale: dot }}
      />
      <motion.p className={styles.period} style={{ opacity: label }}>
        {entry.period}
      </motion.p>
      <motion.span
        className={styles.stemV}
        style={{ scaleY: stemV }}
        aria-hidden="true"
      />
      <motion.span
        className={styles.stemH}
        style={{ scaleX: stemH }}
        aria-hidden="true"
      />
      <motion.div
        className={styles.card}
        data-lit="surface"
        style={{ opacity: card, y: cardY }}
      >
        <Card entry={entry} />
      </motion.div>
    </li>
  )
}

// --- Vertical --------------------------------------------------------------

// Center of the last dot, measured from the top of the vertical track
function lastDotCenter(track) {
  const dots = track.querySelectorAll(`.${styles.vdot}`)
  const last = dots[dots.length - 1]
  if (!last) return 0
  const dot = getComputedStyle(last)
  return (
    last.parentElement.getBoundingClientRect().top -
    track.getBoundingClientRect().top +
    parseFloat(dot.top) +
    parseFloat(dot.height) / 2
  )
}

function VerticalTimeline({ heading, entries, still }) {
  const staticRef = useRef(null)

  useLayoutEffect(() => {
    const track = staticRef.current
    if (!track) return
    const measure = () =>
      track.style.setProperty('--line-end', `${lastDotCenter(track)}px`)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    return () => observer.disconnect()
  }, [still, entries.length])

  return (
    <div>
      {heading}
      {still ? (
        <div ref={staticRef} className={styles.vtrack}>
          <span className={styles.vrail} aria-hidden="true" />
          <ol className={styles.vlist}>
            {entries.map((entry) => (
              <li key={entry.id} className={styles.vstop}>
                <span className={styles.year} aria-hidden="true">
                  {entry.year}
                </span>
                <span className={dotClass(styles.vdot, entry)} />
                <span className={styles.vstem} aria-hidden="true" />
                <div className={styles.card} data-lit="surface">
                  <p className={styles.period}>{entry.period}</p>
                  <Card entry={entry} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <AnimatedVerticalList entries={entries} />
      )}
    </div>
  )
}

function AnimatedVerticalList({ entries }) {
  const listRef = useRef(null)
  // height: track height in px, stops: each dot's position as a share of it
  const [size, setSize] = useState({
    height: 1,
    end: 0,
    stops: entries.map(() => 0),
  })

  useLayoutEffect(() => {
    const list = listRef.current
    const measure = () => {
      const height = Math.max(1, list.offsetHeight)
      const end = lastDotCenter(list)
      const stops = [...list.querySelectorAll('li')].map(
        (li) => (li.offsetTop + 18) / height,
      )
      setSize((prev) =>
        prev.height === height &&
        prev.end === end &&
        prev.stops.join() === stops.join()
          ? prev
          : { height, end, stops },
      )
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    return () => observer.disconnect()
  }, [entries.length])

  // 0 when the list top reaches 75 % of the viewport, 1 when its end does
  const { scrollYProgress: p } = useScroll({
    target: listRef,
    offset: ['start 0.75', 'end 0.75'],
  })
  // Leave enough scroll for the last card to appear completely
  const progress = useTransform(p, (v) =>
    size.end ? v * Math.max(1, size.end / size.height + 0.12) : v,
  )
  // Stop drawing at the last dot
  const tipY = useTransform(progress, (v) =>
    Math.min(v * size.height, size.end),
  )
  const fillY = useTransform(progress, (v) =>
    size.end ? Math.min((v * size.height) / size.end, 1) : 0,
  )

  return (
    <div
      ref={listRef}
      className={styles.vtrack}
      style={{ '--line-end': size.end ? `${size.end}px` : undefined }}
    >
      <span className={styles.vrail} aria-hidden="true" />
      <motion.span
        className={styles.vfill}
        style={{ scaleY: fillY }}
        aria-hidden="true"
      />
      <motion.span
        className={styles.vtip}
        style={{ y: tipY }}
        aria-hidden="true"
      />
      <ol className={styles.vlist}>
        {entries.map((entry, i) => (
          <VerticalStop
            key={entry.id}
            entry={entry}
            p={progress}
            start={size.stops[i] ?? 0}
          />
        ))}
      </ol>
    </div>
  )
}

function VerticalStop({ entry, p, start }) {
  // Share of the list progress one stop takes to play
  const span = 0.12
  const at = (f) => start + f * span
  const dot = useTransform(p, [at(0), at(0.2), at(0.35)], [0, 1.4, 1])
  const stem = useTransform(p, [at(0.2), at(0.5)], [0, 1])
  const card = useTransform(p, [at(0.45), at(1)], [0, 1])
  const cardY = useTransform(p, [at(0.45), at(1)], [10, 0])
  // Parallax: the year drifts down a little while the content scrolls up
  const yearY = useTransform(p, [start - 0.3, start + 0.3], [-24, 24])

  return (
    <li className={styles.vstop}>
      <motion.span
        className={styles.year}
        style={{ y: yearY, opacity: card }}
        aria-hidden="true"
      >
        {entry.year}
      </motion.span>
      <motion.span
        className={dotClass(styles.vdot, entry)}
        style={{ scale: dot }}
      />
      <motion.span
        className={styles.vstem}
        style={{ scaleX: stem }}
        aria-hidden="true"
      />
      <motion.div
        className={styles.card}
        data-lit="surface"
        style={{ opacity: card, y: cardY }}
      >
        <p className={styles.period}>{entry.period}</p>
        <Card entry={entry} />
      </motion.div>
    </li>
  )
}

export default Timeline
