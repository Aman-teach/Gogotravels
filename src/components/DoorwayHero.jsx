import { useEffect, useRef } from 'react'
import { createFrameCache, frameUrl } from './heroFrames'

// gogo-hero-single-camera-clean.mp4 at 24 fps. These are the clearest frames
// of each feature, from the first wide view through the drive away.
const stops = [0, 68, 115, 164, 198, 224, 247, 293, 389, 455, 506, 571]
const lastStep = stops.length - 1
const clamp = (value) => Math.max(0, Math.min(1, value))

function smoothStep(value) {
  const t = clamp(value)
  return t * t * (3 - 2 * t)
}

// Keep each detail and its embedded label together in the portrait crop.
const focusPoints = [
  [0, 0.5], [1.5, 0.5], [2.25, 0.345], [3.35, 0.345],
  [4.15, 0.655], [5.4, 0.655], [6, 0.47], [7.35, 0.47],
  [8, 0.40], [8.65, 0.40], [10, 0.47], [11.1, 0.65],
  [13, 0.65], [14, 0.64], [15.5, 0.67], [17, 0.67],
  [18, 0.60], [19.8, 0.60], [21, 0.45], [22, 0.51],
  [23, 0.46], [23.7, 0.40],
]

function portraitFocus(seconds) {
  for (let i = 1; i < focusPoints.length; i++) {
    const [end, to] = focusPoints[i]
    if (seconds > end) continue
    const [start, from] = focusPoints[i - 1]
    return from + (to - from) * smoothStep((seconds - start) / (end - start))
  }
  return focusPoints.at(-1)[1]
}

function frameAtStep(step) {
  const index = Math.min(Math.floor(step), lastStep - 1)
  const fraction = smoothStep((step - index - 0.05) / 0.9)
  return stops[index] + (stops[index + 1] - stops[index]) * fraction
}

export default function DoorwayHero() {
  const section = useRef(null)
  const canvas = useRef(null)

  useEffect(() => {
    const track = section.current
    const stage = canvas.current
    const ctx = stage.getContext('2d')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    if (!ctx) return

    const frames = createFrameCache(stops, schedule)
    let raf = 0
    let painted = -1
    let frame = -1
    let edgeFade = null
    let transition = null
    let lastWheel = -Infinity
    let lastStepTime = -Infinity
    let wheelDirection = 0
    let touchStart = null
    let swiped = false

    function measure() {
      const rect = track.getBoundingClientRect()
      const span = Math.max(1, rect.height - stage.clientHeight)
      const step = clamp(-rect.top / span) * lastStep
      return { step, span, top: rect.top + window.scrollY, pinned: rect.top <= 1 && rect.top >= -span - 1 }
    }

    function moveOneStep(sign) {
      const { step, span, top, pinned } = measure()
      if (!pinned || reduce.matches) return false
      const next = sign > 0 ? Math.floor(step + 0.01) + 1 : Math.ceil(step - 0.01) - 1
      if (next < 0 || next > lastStep) return false

      const from = painted < 0 ? frameAtStep(step) : painted
      const to = stops[next]
      transition = {
        from, to, step: next, start: performance.now(),
        duration: Math.min(760, 280 + Math.abs(to - from) * 6),
      }
      window.scrollTo({ top: top + span * next / lastStep, behavior: 'instant' })
      schedule()
      return true
    }

    function onWheel(event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || !event.cancelable || reduce.matches) return
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return
      const sign = Math.sign(event.deltaY)
      const now = performance.now()
      // A trackpad flick emits a train of events. Ignore its tail, but let a
      // change of direction reverse the camera immediately.
      const repeat = sign === wheelDirection && now - lastWheel < 125
      lastWheel = now
      const distinctTick = event.deltaMode !== 0 || Math.abs(event.deltaY) >= 80
      if (repeat && now - lastStepTime < (distinctTick ? 90 : 420)) {
        event.preventDefault()
        return
      }
      if (moveOneStep(sign)) {
        event.preventDefault()
        wheelDirection = sign
        lastStepTime = now
      } else {
        wheelDirection = 0
      }
    }

    function onTouchStart(event) {
      touchStart = event.touches.length === 1 ? event.touches[0] : null
      swiped = false
    }

    function onTouchMove(event) {
      if (!touchStart || event.touches.length !== 1 || !event.cancelable || reduce.matches) return
      const dx = touchStart.clientX - event.touches[0].clientX
      const dy = touchStart.clientY - event.touches[0].clientY
      if (Math.abs(dx) > Math.abs(dy)) return
      if (!swiped) {
        const { step, pinned } = measure()
        if (!pinned || (step < 0.01 && dy < 0) || (step > lastStep - 0.01 && dy > 0)) return
        if (Math.abs(dy) > 28) swiped = moveOneStep(Math.sign(dy))
      }
      event.preventDefault()
    }

    function paint() {
      const { image, index } = frames.nearest(frame, painted)
      if (!image || index === painted) return
      const { width, height } = stage
      const ratio = width / height
      const portraitWeight = clamp((1.35 - ratio) / 0.5)
      const focus = 0.5 + (portraitFocus(index / 24) - 0.5) * portraitWeight
      const scale = Math.max(width / image.width, Math.min(height, width * 1.2) / image.height)
      const w = Math.round(image.width * scale)
      const h = Math.round(image.height * scale)
      const left = Math.round(Math.max(width - w, Math.min(0, width / 2 - w * focus)))
      const top = Math.round((height - h) / 2)
      ctx.imageSmoothingQuality = stops.includes(index) ? 'high' : 'low'
      ctx.drawImage(image, left, top, w, h)
      if (edgeFade) {
        ctx.fillStyle = edgeFade
        ctx.fillRect(0, 0, width, height)
      }
      painted = index
    }

    function update(now) {
      raf = 0
      if (reduce.matches) return
      const { step } = measure()
      // The scrollbar, keyboard and booking link can seek independently.
      if (transition && Math.abs(transition.step - step) > 0.01) transition = null
      let position = frameAtStep(step)
      if (transition) {
        const { start, duration, from, to } = transition
        const t = clamp((now - start) / duration)
        const ease = t * (1 + t - t * t)
        position = from + (to - from) * ease
        if (t === 1) transition = null
        else schedule()
      }
      const next = Math.round(position)
      if (next !== frame) {
        const direction = Math.sign(next - frame)
        frame = next
        frames.prepare(frame, direction)
        track.style.setProperty('--cue', clamp(1 - frame / 32))
      }
      paint()
    }

    function schedule() {
      if (!raf) raf = requestAnimationFrame(update)
    }

    function resize() {
      if (reduce.matches) {
        transition = null
        track.style.setProperty('--cue', 1)
        return
      }
      const dpr = Math.min(devicePixelRatio, 2)
      stage.width = Math.round(stage.clientWidth * dpr)
      stage.height = Math.round(stage.clientHeight * dpr)
      const inset = Math.max(0, (stage.height - stage.width * 1.2) / (2 * stage.height))
      if (inset > 0) {
        const fade = Math.min(0.08, inset)
        edgeFade = ctx.createLinearGradient(0, 0, 0, stage.height)
        edgeFade.addColorStop(inset, '#080d12')
        edgeFade.addColorStop(inset + fade, '#080d1200')
        edgeFade.addColorStop(1 - inset - fade, '#080d1200')
        edgeFade.addColorStop(1 - inset, '#080d12')
      } else {
        edgeFade = null
      }
      painted = -1
      frame = -1
      schedule()
    }

    resize()
    track.addEventListener('wheel', onWheel, { passive: false })
    track.addEventListener('touchstart', onTouchStart, { passive: true })
    track.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', resize)
    reduce.addEventListener('change', resize)
    return () => {
      cancelAnimationFrame(raf)
      frames.dispose()
      track.removeEventListener('wheel', onWheel)
      track.removeEventListener('touchstart', onTouchStart)
      track.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', resize)
      reduce.removeEventListener('change', resize)
    }
  }, [])

  return (
    <section ref={section} className="relative h-[calc(750svh+100dvh)] motion-reduce:h-dvh">
      <div className="sticky top-0 h-dvh overflow-hidden bg-[#080d12]">
        <img src={frameUrl(0)} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <canvas ref={canvas} aria-label="A tour of the taxi, from the hillside exterior through the cabin and back outside" role="img" className="absolute inset-0 h-full w-full motion-reduce:hidden" />
        <div style={{ opacity: 'var(--cue, 1)' }} className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-8 pt-20 text-white sm:px-12">
          <h1 className="text-3xl font-semibold sm:text-6xl">Step inside</h1>
          <p className="mt-2 text-sm motion-reduce:hidden">Scroll through the tour</p>
        </div>
        <a href="#book-ride" className="absolute bottom-8 right-4 inline-flex min-h-11 items-center rounded-full bg-black/70 px-4 py-2 text-sm text-white sm:right-12">Book a ride</a>
      </div>
    </section>
  )
}
