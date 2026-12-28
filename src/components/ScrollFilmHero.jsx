import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin, Navigation } from 'lucide-react'
import { COLORS } from '../data/gogoData'

// Exact 600-frame progression across 6 cinematic beats:
// 01 (0-95): Tyre close-up & turn
// 02 (95-155): Camera pulls back for full stance
// 03 (155-245): Approach & door opening
// 04 (245-365): Driver & steering cockpit
// 05 (365-475): Rear seats & interior cabin
// 06 (475-599): Car drives off into Bir Landing Site
const STOPS = [
  0, 16, 32, 53, 74, 93, 111, 129, 149, 170, 187, 204, 224, 240, 251, 267, 293,
  319, 343, 370, 392, 411, 430, 448, 467, 486, 505, 525, 545, 572, 599,
]
const ANIM_SPAN = 3600
const SCROLL_SPAN = 3600

const CHAPTERS = [
  {
    id: '01',
    min: 0,
    max: 16,
    midPct: 0,
    tag: '01 / ALL-TERRAIN GRIP',
    title: 'Hill-Ready Tires & Turn',
    desc: 'High-traction grip engineered for steep Himalayan hairpins.',
    metric: '2,400M CLIMB',
  },
  {
    id: '02',
    min: 16,
    max: 28,
    midPct: 21,
    tag: '02 / FULL STANCE',
    title: 'Wide Mountain Presence',
    desc: 'Clean, inspected hill fleet ready for Bir Billing & outstation.',
    metric: '24/7 FLEET',
  },
  {
    id: '03',
    min: 28,
    max: 44,
    midPct: 35,
    tag: '03 / DOORWAY',
    title: 'Step Inside Your Ride',
    desc: 'Punctual doorstep pickups from Bir Chowgan, Kangra & Pathankot.',
    metric: 'INSTANT PICKUP',
  },
  {
    id: '04',
    min: 44,
    max: 62,
    midPct: 52,
    tag: '04 / DRIVER & COCKPIT',
    title: 'Experienced Hill Pilot',
    desc: 'Local mountain drivers who know every ridge, curve, and weather shift.',
    metric: '100% VERIFIED',
  },
  {
    id: '05',
    min: 62,
    max: 80,
    midPct: 70,
    tag: '05 / REAR CABIN',
    title: 'Spacious Valley Comfort',
    desc: 'Plush 4 & 7 seater cabins — Swift Dzire, Alto & Maruti Eeco.',
    metric: 'DZIRE • ALTO • EECO',
  },
  {
    id: '06',
    min: 80,
    max: 101,
    midPct: 92,
    tag: '06 / DRIVE OFF',
    title: 'Arriving at Bir Landing Site',
    desc: 'Direct drop-offs at Billing takeoff, Tibetan Colony & camps.',
    metric: 'BIR LANDING SITE',
  },
]

const limit = (n, a = 0, b = 1) => Math.max(a, Math.min(n, b))

function drawImageCover(ctx, img, canvasW, canvasH) {
  const imgW = img.naturalWidth || 1280
  const imgH = img.naturalHeight || 720
  const scale = Math.max(canvasW / imgW, canvasH / imgH)
  const drawW = imgW * scale
  const drawH = imgH * scale
  const dx = (canvasW - drawW) * 0.5
  const dy = (canvasH - drawH) * 0.5
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(img, dx, dy, drawW, drawH)
}

export default function ScrollFilmHero() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const progressBarRef = useRef(null)
  const seqTextRef = useRef(null)
  const pctTextRef = useRef(null)

  const [activeIdx, setActiveIdx] = useState(0)
  const [isIntro, setIsIntro] = useState(true)
  const [isFinale, setIsFinale] = useState(false)

  const activeChapter = CHAPTERS[activeIdx] || CHAPTERS[0]

  useEffect(() => {
    const canvas = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return

    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    const low = navigator.deviceMemory && navigator.deviceMemory <= 4
    const mobile = window.matchMedia('(max-width: 639px)').matches
    const radius = mobile ? (low ? 16 : 26) : (low ? 22 : 38)
    const cache = new Map()
    const pending = new Set()

    let point = 0
    let direction = 1
    let last = -1
    let lastW = 0
    let lastH = 0
    let position = 0
    let target = 0
    let clock = 0
    let raf = 0
    let disposed = false
    let prevChapterIdx = 0
    let prevIntro = true
    let prevFinale = false

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const maxIndex = STOPS.length - 1
    const stepSize = ANIM_SPAN / maxIndex

    function syncCanvasSize() {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.max(1, Math.round(rect.width * dpr))
      const h = Math.max(1, Math.round(rect.height * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        last = -1
      }
      lastW = w
      lastH = h
    }

    function paint(force = false) {
      let best = cache.has(last) ? Math.abs(point - last) : Infinity
      let pick = last
      for (const [i, img] of cache) {
        if (img && Math.abs(point - i) < best) {
          best = Math.abs(point - i)
          pick = i
        }
      }
      if ((force || pick !== last) && cache.get(pick)) {
        drawImageCover(ctx, cache.get(pick), lastW || canvas.width, lastH || canvas.height)
        last = pick
      }
    }

    function pump() {
      if (disposed) return
      const concurrentLimit = mobile ? (low ? 4 : 8) : (low ? 6 : 12)
      for (let d = 0; d <= radius * 2 && pending.size < concurrentLimit; d++) {
        const n = point + direction * (d % 2 ? 1 : -1) * Math.ceil(d / 2)
        if (n < 0 || n > 599 || cache.has(n) || pending.has(n)) continue
        pending.add(n)
        const img = new Image()
        img.decoding = 'async'
        if (n < 12) img.fetchPriority = 'high'
        img.src = `frames/${String(n).padStart(3, '0')}.webp`
        img
          .decode()
          .then(() => {
            pending.delete(n)
            if (disposed) return
            if (Math.abs(n - point) <= radius + 10) {
              cache.set(n, img)
              wake()
            }
            pump()
          })
          .catch(() => {
            pending.delete(n)
            if (disposed) return
            cache.set(n, null)
            wake()
            pump()
          })
      }
    }

    function updateDomTelemetry(p, frame) {
      const pct = Math.round((p / ANIM_SPAN) * 100)
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${pct}%`
      }
      if (seqTextRef.current) {
        seqTextRef.current.textContent = `${String(frame + 1).padStart(3, '0')} / 600`
      }
      if (pctTextRef.current) {
        pctTextRef.current.textContent = `${pct}%`
      }

      const idx = CHAPTERS.findIndex((c) => pct >= c.min && pct < c.max)
      const resolvedIdx = idx === -1 ? CHAPTERS.length - 1 : idx
      if (resolvedIdx !== prevChapterIdx) {
        prevChapterIdx = resolvedIdx
        setActiveIdx(resolvedIdx)
      }

      const nextIntro = pct < 9
      if (nextIntro !== prevIntro) {
        prevIntro = nextIntro
        setIsIntro(nextIntro)
      }

      const nextFinale = pct >= 82
      if (nextFinale !== prevFinale) {
        prevFinale = nextFinale
        setIsFinale(nextFinale)
      }
    }

    function render(p) {
      const clamped = limit(p, 0, ANIM_SPAN)
      const k = Math.min(maxIndex - 1, Math.floor(clamped / stepSize))
      const t = clamped / stepSize - k
      const n = Math.round(STOPS[k] + (STOPS[k + 1] - STOPS[k]) * t)
      if (n !== point) direction = Math.sign(n - point)
      point = n
      for (const i of cache.keys()) {
        if (Math.abs(i - point) > radius + 10) cache.delete(i)
      }
      paint()
      pump()
      updateDomTelemetry(clamped, n)
    }

    function tick(now) {
      if (disposed) return
      const dt = clock ? Math.min(33, now - clock) : 16
      clock = now
      const diff = target - position
      // Smooth cinematic glide so quick thumb flicks never feel jerky
      const tau = mobile ? 72 : 64
      const advance = diff * (1 - Math.exp(-dt / tau))

      position += advance
      if (Math.abs(target - position) < 0.5 || reduce.matches) position = target
      render(position)

      if (position !== target) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
        clock = 0
      }
    }

    function wake() {
      if (!raf && !disposed) raf = requestAnimationFrame(tick)
    }

    function getSectionScroll() {
      const rect = section.getBoundingClientRect()
      return limit(-rect.top, 0, ANIM_SPAN)
    }

    function track() {
      target = getSectionScroll()
      wake()
    }

    function handleResize() {
      syncCanvasSize()
      paint(true)
    }

    syncCanvasSize()
    position = getSectionScroll()
    target = position
    render(position)
    track()

    window.addEventListener('scroll', track, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })
    return () => {
      disposed = true
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', track)
      window.removeEventListener('resize', handleResize)
      cache.clear()
      pending.clear()
    }
  }, [])

  function jumpToChapter(midPct) {
    if (!sectionRef.current) return
    const top = sectionRef.current.offsetTop + (midPct / 100) * ANIM_SPAN
    window.scrollTo({ top, behavior: 'smooth' })
  }

  function scrollToBooking() {
    const el = document.getElementById('book-ride')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#080D12]"
      style={{ height: `calc(100dvh + ${SCROLL_SPAN}px)` }}
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#080D12]">
        {/* True Full-Bleed Cover Canvas (zero letterbox bars on mobile or desktop) */}
        <canvas
          ref={canvasRef}
          aria-label="Scroll to scrub through the 600-frame Bir Billing taxi journey"
          className="absolute inset-0 h-full w-full"
          style={{
            backgroundImage: 'url(frames/000.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            filter: 'contrast(1.07) saturate(1.12) brightness(1.02)',
            touchAction: 'pan-y',
          }}
        />

        {/* Cinematic Gradient & Spotlight Vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, transparent 28%, rgba(8,13,18,0.52) 100%), linear-gradient(180deg, rgba(8,13,18,0.72) 0%, rgba(8,13,18,0.12) 26%, rgba(8,13,18,0.15) 58%, rgba(8,13,18,0.92) 100%)',
          }}
        />

        {/* Safe Top HUD Below Fixed Navbar */}
        <div className="pointer-events-none absolute inset-x-0 top-[76px] z-10 mx-auto flex max-w-7xl items-center justify-between px-3.5 sm:top-28 sm:px-6">
          <div
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 backdrop-blur-md sm:gap-2 sm:px-3 sm:py-1.5"
            style={{
              backgroundColor: 'rgba(8,13,18,0.58)',
              borderColor: 'rgba(112,199,171,0.32)',
            }}
          >
            <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                style={{ backgroundColor: COLORS.mint }}
              />
              <span
                className="relative inline-flex h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2"
                style={{ backgroundColor: COLORS.mint }}
              />
            </span>
            <span
              className="font-mono-tech text-[9.5px] font-medium tracking-[0.14em] uppercase sm:text-[11px]"
              style={{ color: COLORS.cream }}
            >
              Bir Billing • 2,400m
            </span>
          </div>

          <div
            className="font-mono-tech inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[9.5px] tracking-[0.12em] uppercase backdrop-blur-md sm:gap-2.5 sm:px-3 sm:py-1.5 sm:text-[11px]"
            style={{
              backgroundColor: 'rgba(8,13,18,0.58)',
              borderColor: 'rgba(249,235,209,0.16)',
              color: 'rgba(249,235,209,0.84)',
            }}
          >
            <span style={{ color: COLORS.mint }}>SEQ</span>
            <span ref={seqTextRef}>001 / 600</span>
            <span className="hidden text-white/30 sm:inline">|</span>
            <span ref={pctTextRef} className="hidden sm:inline">0%</span>
          </div>
        </div>

        {/* Opening Editorial Headline (fades & scales away cleanly as user scrolls) */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-[118px] z-10 mx-auto max-w-7xl px-4 sm:top-44 sm:px-6"
          animate={{
            opacity: isIntro ? 1 : 0,
            y: isIntro ? 0 : -20,
            scale: isIntro ? 1 : 0.96,
          }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="max-w-xl">
            <div
              className="font-caption-body mb-1.5 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase sm:text-[11px]"
              style={{ color: COLORS.mint }}
            >
              <MapPin size={11} /> GOGO Tour &amp; Travel
            </div>
            <h1
              className="font-display text-[26px] font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl"
              style={{
                color: COLORS.cream,
                textShadow: '0 8px 32px rgba(0,0,0,0.7)',
              }}
            >
              HIMALAYAN ROADS.{' '}
              <span className="block sm:inline" style={{ color: COLORS.mint }}>
                ZERO LIMITS.
              </span>
            </h1>
            <p
              className="font-caption-body mt-2 max-w-sm text-[11.5px] leading-relaxed sm:mt-3 sm:max-w-md sm:text-sm"
              style={{
                color: 'rgba(249,235,209,0.85)',
                textShadow: '0 2px 12px rgba(0,0,0,0.85)',
              }}
            >
              Scroll to experience the journey — from tyre grip &amp; cockpit to your arrival at Bir Billing Landing Site.
            </p>
          </div>
        </motion.div>

        {/* Desktop Right-Side Interactive Chapter Rail */}
        <div className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex">
          {CHAPTERS.map((chap) => {
            const isActive = chap.id === activeChapter.id
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => jumpToChapter(chap.midPct)}
                className="group flex items-center gap-3 text-right transition-all"
                aria-label={`Jump to ${chap.title}`}
              >
                <span
                  className="font-mono-tech text-[10px] font-medium tracking-widest uppercase transition-all duration-300"
                  style={{
                    color: isActive ? COLORS.cream : 'rgba(249,235,209,0.4)',
                    opacity: isActive ? 1 : 0.6,
                    transform: isActive ? 'translateX(0)' : 'translateX(4px)',
                  }}
                >
                  {chap.id}
                </span>
                <span
                  className="block rounded-full transition-all duration-300"
                  style={{
                    width: isActive ? 28 : 10,
                    height: 3,
                    backgroundColor: isActive ? COLORS.mint : 'rgba(249,235,209,0.28)',
                    boxShadow: isActive ? '0 0 12px rgba(112,199,171,0.75)' : 'none',
                  }}
                />
              </button>
            )
          })}
        </div>

        {/* Bottom Choreographed Chapter HUD + Actions */}
        <div className="absolute inset-x-0 bottom-4 z-20 mx-auto max-w-7xl px-3.5 sm:bottom-8 sm:px-6">
          <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-end sm:gap-4">
            {/* Active Chapter Glass Card */}
            <div
              className="w-full max-w-lg rounded-2xl border p-3.5 backdrop-blur-xl sm:rounded-3xl sm:p-5"
              style={{
                backgroundColor: 'rgba(8,13,18,0.64)',
                borderColor: isFinale ? 'rgba(112,199,171,0.48)' : 'rgba(249,235,209,0.14)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChapter.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono-tech text-[9.5px] font-semibold tracking-[0.15em] uppercase sm:text-[11px]"
                      style={{ color: COLORS.mint }}
                    >
                      {activeChapter.tag}
                    </span>
                    <span
                      className="font-mono-tech rounded-full px-2 py-0.5 text-[9px] font-semibold tracking-wider uppercase sm:px-2.5"
                      style={{
                        backgroundColor: 'rgba(239,30,36,0.16)',
                        color: '#FF7B7F',
                        border: '1px solid rgba(239,30,36,0.35)',
                      }}
                    >
                      {activeChapter.metric}
                    </span>
                  </div>

                  <h2
                    className="font-display mt-1 text-[18px] font-bold leading-snug tracking-tight sm:mt-1.5 sm:text-2xl"
                    style={{ color: COLORS.cream }}
                  >
                    {activeChapter.title}
                  </h2>

                  <p
                    className="font-caption-body mt-1 text-[11.5px] leading-relaxed sm:text-sm"
                    style={{ color: 'rgba(249,235,209,0.78)' }}
                  >
                    {activeChapter.desc}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Action Buttons */}
              <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-4 sm:gap-2.5">
                <button
                  type="button"
                  onClick={scrollToBooking}
                  className="font-caption-body inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11.5px] font-semibold text-white transition-transform hover:-translate-y-0.5 active:scale-95 sm:px-5 sm:py-2.5 sm:text-xs"
                  style={{
                    background: `linear-gradient(120deg, ${COLORS.red}, ${COLORS.redDark})`,
                    boxShadow: '0 8px 24px rgba(239,30,36,0.42)',
                  }}
                >
                  <Navigation size={12} /> Book Ride
                </button>

                <Link
                  to="/plan-trip"
                  className="font-caption-body inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11.5px] font-semibold transition-colors hover:bg-[#70C7AB]/15 sm:px-5 sm:py-2.5 sm:text-xs"
                  style={{
                    borderColor: 'rgba(112,199,171,0.45)',
                    color: COLORS.mint,
                    textDecoration: 'none',
                  }}
                >
                  Plan Trip <ArrowUpRight size={12} />
                </Link>
              </div>
            </div>

            {/* Right Compact Scroll Cue + Mobile Chapter Dots */}
            <div className="flex items-center justify-between gap-3 px-0.5 sm:flex-col sm:items-end sm:px-0">
              <div className="flex items-center gap-1.5 lg:hidden">
                {CHAPTERS.map((c) => {
                  const isActive = c.id === activeChapter.id
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => jumpToChapter(c.midPct)}
                      aria-label={`Jump to chapter ${c.id}`}
                      className="h-1.5 rounded-full transition-all duration-300"
                      style={{
                        width: isActive ? 20 : 6,
                        backgroundColor: isActive ? COLORS.mint : 'rgba(249,235,209,0.32)',
                      }}
                    />
                  )
                })}
              </div>

              <div
                className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[9.5px] font-medium tracking-widest uppercase backdrop-blur-md sm:gap-2 sm:px-3.5 sm:py-2 sm:text-[10px]"
                style={{
                  backgroundColor: 'rgba(8,13,18,0.62)',
                  borderColor: 'rgba(249,235,209,0.14)',
                  color: COLORS.cream,
                }}
              >
                <ArrowDown
                  size={12}
                  className={isFinale ? '' : 'animate-bounce'}
                  style={{ color: COLORS.mint }}
                />
                <span>{isFinale ? 'Continue Below' : 'Scroll'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Ultra-Slim Bottom Sequence Progress Bar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[3px] bg-white/10">
          <div
            ref={progressBarRef}
            className="h-full"
            style={{
              width: '0%',
              background: `linear-gradient(90deg, ${COLORS.mint}, ${COLORS.red})`,
            }}
          />
        </div>
      </div>
    </section>
  )
}
