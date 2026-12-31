import '@fontsource/anton/latin-400.css'
import { useEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { createFrameCache, frameUrl } from './heroFrames'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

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
  [0, 0.5], [1.5, 0.5], [2.25, 0.345], [3.05, 0.345],
  [4.55, 0.655], [5.4, 0.655], [6, 0.47], [7.35, 0.47],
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
  // Pixel rounding at a stop should still display the exact label frame.
  if (Math.abs(step - Math.round(step)) < 0.002) return stops[Math.round(step)]
  const index = Math.min(Math.floor(step), lastStep - 1)
  let fraction = step - index
  if (index === 9) {
    // Spread the fast door close across more of the cabin-to-exterior move.
    fraction += 0.38 * Math.sin(Math.PI * fraction) / Math.PI
  } else if (index >= 1 && index <= 4) {
    // Spend more time on the camera move between stationary callouts.
    fraction += (index === 2 ? 0.65 : 0.32) * Math.sin(2 * Math.PI * fraction) / (2 * Math.PI)
  }
  return stops[index] + (stops[index + 1] - stops[index]) * fraction
}

export default function DoorwayHero() {
  const section = useRef(null)
  const canvas = useRef(null)
  const rewindRef = useRef(() => {})
  const [atEnd, setAtEnd] = useState(false)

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
    let lastAccepted = -Infinity
    let lastWheel = -Infinity
    let destination = 0
    let wheelDirection = 0
    let touchStart = null
    let swiped = false
    let showingEnd = false

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: () => '+=' + Math.max(1, track.offsetHeight - stage.clientHeight),
      onUpdate: schedule,
      onRefresh: schedule,
    })

    function measure() {
      const y = window.scrollY
      const step = clamp((y - trigger.start) / (trigger.end - trigger.start)) * lastStep
      return { step, pinned: y >= trigger.start - 1 && y <= trigger.end + 1 }
    }

    function moveOneStep(sign) {
      const { step, pinned } = measure()
      if (!pinned || reduce.matches) return false
      // Retarget from the current scroll position. A reversal should immediately
      // travel back toward the nearest stop, even halfway through a move.
      const ahead = transition && (destination - step) * sign > 0
      const base = ahead ? destination : step
      const next = sign > 0 ? Math.floor(base + 0.01) + 1 : Math.ceil(base - 0.01) - 1
      if (next < 0 || next > lastStep) return Boolean(transition)
      transition?.kill()
      destination = next
      const distance = Math.abs(stops[next] - frameAtStep(step))
      frames.prepare(Math.round(frameAtStep(step)), sign)
      // Wheel to light, bonnet, mirror and roof each have different pacing.
      const segment = Math.min(next, Math.round(step))
      const timing = { 0: 1.34, 1: 1.48, 2: 1.37, 3: 1.32, 4: 1.17, 9: 1.55 }
      const span = stops[segment + 1] - stops[segment]
      const duration = timing[segment] && span
        ? timing[segment] * Math.min(1, distance / span)
        : Math.min(1.45, 0.28 + distance / 64)
      transition = gsap.to(window, {
        scrollTo: { y: trigger.start + (trigger.end - trigger.start) * next / lastStep, autoKill: true },
        duration: Math.max(0.22, duration),
        ease: t => t * (1 + t - t * t),
        onUpdate: schedule,
        onComplete: () => { transition = null },
        onInterrupt: () => { transition = null },
      })
      return true
    }

    function onWheel(event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || !event.cancelable || reduce.matches) return
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX) || document.body.style.overflow === 'hidden') return
      const sign = Math.sign(event.deltaY)
      const now = performance.now()
      // A gesture ends after a quiet interval, even when momentum lasts longer than the tween.
      const wheelTick = event.deltaMode !== 0 || Math.abs(event.deltaY) >= 80
      const tail = sign === wheelDirection && (wheelTick
        ? now - lastAccepted < 165
        : now - lastWheel < 130 && now - lastAccepted < 480)
      lastWheel = now
      if (tail) {
        event.preventDefault()
        return
      }
      if (moveOneStep(sign)) {
        lastAccepted = now
        event.preventDefault()
        wheelDirection = sign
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
      const { image, index } = frames.sample(frame, painted)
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

    function update() {
      raf = 0
      if (reduce.matches) return
      const position = frameAtStep(measure().step)
      const next = Math.round(position)
      if (next !== frame) {
        const direction = Math.sign(next - frame)
        frame = next
        frames.prepare(frame, direction)
        track.style.setProperty('--cue', clamp(1 - frame / 32))
        const ended = frame >= stops[lastStep] - 24
        if (ended !== showingEnd) {
          showingEnd = ended
          setAtEnd(ended)
        }
      }
      paint()
    }

    function schedule() {
      if (!raf) raf = requestAnimationFrame(update)
    }

    function resize() {
      if (reduce.matches) {
        transition?.kill()
        track.style.setProperty('--cue', 1)
        return
      }
      const dpr = Math.min(devicePixelRatio, 2, 1920 / stage.clientWidth, 1440 / stage.clientHeight)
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

    rewindRef.current = () => {
      transition?.kill()
      destination = 0
      wheelDirection = 0
      if (reduce.matches) {
        window.scrollTo({ top: trigger.start, behavior: 'auto' })
        return
      }
      transition = gsap.to(window, {
        scrollTo: { y: trigger.start, autoKill: true },
        duration: 1.6,
        ease: 'power2.inOut',
        onUpdate: schedule,
        onComplete: () => { transition = null },
        onInterrupt: () => { transition = null },
      })
    }

    resize()
    window.addEventListener('wheel', onWheel, { passive: false })
    track.addEventListener('touchstart', onTouchStart, { passive: true })
    track.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('resize', resize)
    reduce.addEventListener('change', resize)
    return () => {
      transition?.kill()
      trigger.kill()
      cancelAnimationFrame(raf)
      frames.dispose()
      window.removeEventListener('wheel', onWheel)
      track.removeEventListener('touchstart', onTouchStart)
      track.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('resize', resize)
      reduce.removeEventListener('change', resize)
    }
  }, [])

  return (
    <section ref={section} className="relative h-[calc(750svh+100dvh)] motion-reduce:h-dvh">
      <div className="sticky top-0 h-dvh overflow-hidden bg-[#080d12]">
        <img src={frameUrl(0)} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <canvas ref={canvas} aria-label="A tour of the taxi, from the hillside exterior through the cabin and back outside" role="img" className="absolute inset-0 h-full w-full motion-reduce:hidden" />
        <h1
          className="pointer-events-none absolute inset-x-0 top-[32%] -translate-y-1/2 whitespace-nowrap text-center font-normal leading-none text-white"
          style={{
            fontFamily: 'Anton, sans-serif',
            fontSize: 'min(11.5vw, 18dvh)',
            opacity: 'var(--cue, 1)',
          }}
        >
          GoGo Tour&amp;Travel
        </h1>
        <div style={{ opacity: 'var(--cue, 1)' }} className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-8 pt-20 text-white sm:px-12">
          <p className="text-3xl font-semibold sm:text-6xl">Step inside</p>
          <p className="mt-2 text-sm motion-reduce:hidden">Scroll through the tour</p>
        </div>
        {atEnd && (
          <button
            type="button"
            onClick={() => rewindRef.current()}
            className="absolute bottom-8 left-4 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-black/75 px-4 py-2 text-xs font-normal tracking-wider text-white/90 transition-colors hover:bg-white hover:text-[#080d12] sm:left-12"
            style={{ fontFamily: 'DM Sans Variable, Manrope Variable, sans-serif' }}
          >
            <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>Rewind</span>
          </button>
        )}
        <a href="#book-ride" className="absolute bottom-8 right-4 inline-flex min-h-11 items-center rounded-full bg-black/70 px-4 py-2 text-sm text-white sm:right-12">Book a ride</a>
      </div>
    </section>
  )
}
