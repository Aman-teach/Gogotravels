import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Navigation } from 'lucide-react'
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
    tag: '01 • TYRE GRIP',
    title: 'All-Terrain Control',
    desc: 'High-traction hill grip for steep Himalayan hairpins.',
  },
  {
    id: '02',
    min: 16,
    max: 28,
    midPct: 21,
    tag: '02 • STANCE',
    title: 'Built for the Hills',
    desc: 'Inspected mountain fleet ready for Bir Billing & outstation.',
  },
  {
    id: '03',
    min: 28,
    max: 44,
    midPct: 35,
    tag: '03 • DOORWAY',
    title: 'Step Inside',
    desc: 'Punctual pickups from Bir Chowgan, Kangra & Pathankot.',
  },
  {
    id: '04',
    min: 44,
    max: 62,
    midPct: 52,
    tag: '04 • COCKPIT',
    title: 'Expert Hill Pilot',
    desc: 'Verified local drivers who know every ridge and weather turn.',
  },
  {
    id: '05',
    min: 62,
    max: 80,
    midPct: 70,
    tag: '05 • CABIN',
    title: 'Valley Comfort',
    desc: 'Spacious 4 & 7 seater Swift Dzire, Alto & Maruti Eeco.',
  },
  {
    id: '06',
    min: 80,
    max: 101,
    midPct: 92,
    tag: '06 • ARRIVAL',
    title: 'Bir Landing Site',
    desc: 'Direct drop-offs at Billing takeoff, Tibetan Colony & camps.',
  },
]

const limit = (n, a = 0, b = 1) => Math.max(a, Math.min(n, b))

function drawImageCover(ctx, img, canvasW, canvasH, isMobile) {
  const imgW = img.naturalWidth || 1280
  const imgH = img.naturalHeight || 720
  const scale = Math.max(canvasW / imgW, canvasH / imgH)
  const drawW = imgW * scale
  const drawH = imgH * scale
  const dx = (canvasW - drawW) * 0.5
  const dy = (canvasH - drawH) * 0.5
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = isMobile ? 'medium' : 'high'
  ctx.drawImage(img, dx, dy, drawW, drawH)
}

export default function ScrollFilmHero() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const progressBarRef = useRef(null)

  const [activeIdx, setActiveIdx] = useState(0)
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
    let lastCssW = 0
    let lastCssH = 0
    let position = 0
    let target = 0
    let clock = 0
    let raf = 0
    let disposed = false
    let prevChapterIdx = 0
    let prevFinale = false

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const maxIndex = STOPS.length - 1
    const stepSize = ANIM_SPAN / maxIndex

    function syncCanvasSize(force = false) {
      const rect = canvas.getBoundingClientRect()
      // Ignore small height-only changes caused by mobile browser address bar collapsing/expanding
      if (!force && rect.width === lastCssW && Math.abs(rect.height - lastCssH) < 120) {
        return false
      }
      lastCssW = rect.width
      lastCssH = rect.height
      const dpr = mobile ? Math.min(window.devicePixelRatio || 1, 1.5) : Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.max(1, Math.round(rect.width * dpr))
      const h = Math.max(1, Math.round(rect.height * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        last = -1
      }
      lastW = w
      lastH = h
      return true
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
        drawImageCover(ctx, cache.get(pick), lastW || canvas.width, lastH || canvas.height, mobile)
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
        img.src = `/frames/${String(n).padStart(3, '0')}.webp`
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

    function updateDomTelemetry(p) {
      const pct = Math.round((p / ANIM_SPAN) * 100)
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${pct}%`
      }

      const idx = CHAPTERS.findIndex((c) => pct >= c.min && pct < c.max)
      const resolvedIdx = idx === -1 ? CHAPTERS.length - 1 : idx
      if (resolvedIdx !== prevChapterIdx) {
        prevChapterIdx = resolvedIdx
        setActiveIdx(resolvedIdx)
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
      updateDomTelemetry(clamped)
    }

    function tick(now) {
      if (disposed) return
      const dt = clock ? Math.min(33, now - clock) : 16
      clock = now
      const diff = target - position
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
      if (syncCanvasSize()) {
        paint(true)
      }
    }

    syncCanvasSize(true)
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
      style={{ height: `calc(100svh + ${SCROLL_SPAN}px)` }}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#080D12]">
        {/* Full-Bleed HD Cover Canvas */}
        <canvas
          ref={canvasRef}
          aria-label="Scroll to scrub through the 600-frame Bir Billing taxi journey"
          className="absolute inset-0 h-full w-full"
          style={{
            backgroundImage: 'url(/frames/000.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            filter: 'contrast(1.07) saturate(1.12) brightness(1.02)',
            touchAction: 'pan-y',
          }}
        />

        {/* Subtle Red + Dark Edge Vignette (Center 100% Open & Clear) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 14% 88%, rgba(239,30,36,0.26), transparent 44%), linear-gradient(180deg, rgba(8,13,18,0.45) 0%, transparent 22%, transparent 56%, rgba(8,13,18,0.92) 100%)',
          }}
        />

        {/* Desktop Right-Side Minimal Red Chapter Rail */}
        <div className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-2.5 lg:flex">
          {CHAPTERS.map((chap) => {
            const isActive = chap.id === activeChapter.id
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => jumpToChapter(chap.midPct)}
                className="group flex items-center gap-2.5 transition-all"
                aria-label={`Jump to ${chap.title}`}
              >
                <span
                  className="font-mono-tech text-[10px] font-semibold tracking-widest transition-opacity"
                  style={{
                    color: isActive ? '#FF5257' : 'rgba(249,235,209,0.35)',
                    opacity: isActive ? 1 : 0.65,
                  }}
                >
                  {chap.id}
                </span>
                <span
                  className="block rounded-full transition-all duration-300"
                  style={{
                    width: isActive ? 26 : 8,
                    height: 3,
                    backgroundColor: isActive ? COLORS.red : 'rgba(249,235,209,0.28)',
                    boxShadow: isActive ? '0 0 12px rgba(239,30,36,0.85)' : 'none',
                  }}
                />
              </button>
            )
          })}
        </div>

        {/* Ultra-Clean Borderless Bottom Caption + Red CTA */}
        <div className="absolute inset-x-0 bottom-5 z-20 mx-auto max-w-7xl px-4 sm:bottom-8 sm:px-6">
          <div className="flex items-end justify-between gap-3 sm:gap-4">
            {/* Floating Luxury Editorial Caption (Visible & Crisp on Mobile + Desktop) */}
            <div className="max-w-[270px] sm:max-w-lg" style={{ textShadow: '0 4px 26px rgba(0,0,0,0.92)' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChapter.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="border-l-[2.5px] pl-3 sm:border-l-[3px] sm:pl-4"
                  style={{ borderColor: COLORS.red, willChange: 'transform, opacity' }}
                >
                  <div
                    className="font-mono-tech text-[9.5px] font-medium tracking-[0.22em] uppercase sm:text-[11px]"
                    style={{ color: '#FF757A' }}
                  >
                    {activeChapter.tag}
                  </div>
                  <h1
                    className="font-luxury mt-0.5 text-[27px] font-semibold italic leading-[1.06] tracking-wide sm:text-[44px]"
                    style={{ color: COLORS.cream }}
                  >
                    {activeChapter.title}
                  </h1>
                  <p
                    className="font-caption-body mt-1.5 text-[12.5px] font-normal leading-snug sm:mt-2 sm:text-[15px] sm:leading-relaxed"
                    style={{ color: 'rgba(249,235,209,0.88)' }}
                  >
                    {activeChapter.desc}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-2.5 flex items-center gap-2 sm:mt-3.5 sm:gap-2.5">
                <button
                  type="button"
                  onClick={scrollToBooking}
                  className="font-caption-body inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-white transition-transform hover:-translate-y-0.5 active:scale-95 sm:px-5 sm:py-2.5 sm:text-xs"
                  style={{
                    background: `linear-gradient(120deg, ${COLORS.red}, ${COLORS.redDark})`,
                    boxShadow: '0 8px 26px rgba(239,30,36,0.48)',
                  }}
                >
                  <Navigation size={11} /> Book Ride
                </button>

                <Link
                  to="/plan-trip"
                  className="font-caption-body hidden items-center gap-1 rounded-full border px-5 py-2.5 text-xs font-semibold backdrop-blur-md transition-colors hover:bg-white/10 sm:inline-flex"
                  style={{
                    borderColor: 'rgba(249,235,209,0.28)',
                    backgroundColor: 'rgba(8,13,18,0.42)',
                    color: COLORS.cream,
                    textDecoration: 'none',
                  }}
                >
                  Plan Trip <ArrowUpRight size={12} />
                </Link>
              </div>
            </div>

            {/* Right Minimal Scroll Cue + Red Active Dots */}
            <div className="flex flex-col items-end gap-2">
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
                        width: isActive ? 18 : 6,
                        backgroundColor: isActive ? COLORS.red : 'rgba(249,235,209,0.32)',
                        boxShadow: isActive ? '0 0 8px rgba(239,30,36,0.8)' : 'none',
                      }}
                    />
                  )
                })}
              </div>

              <div
                className="font-mono-tech pointer-events-none inline-flex items-center gap-1.5 text-[10px] font-medium tracking-widest uppercase"
                style={{
                  color: 'rgba(249,235,209,0.85)',
                  textShadow: '0 2px 10px rgba(0,0,0,0.85)',
                }}
              >
                <ArrowDown
                  size={12}
                  className={isFinale ? '' : 'animate-bounce'}
                  style={{ color: COLORS.red }}
                />
                <span>{isFinale ? 'Continue' : 'Scroll'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sleek Red-to-Mint Bottom Sequence Progress Bar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[3px] bg-white/10">
          <div
            ref={progressBarRef}
            className="h-full"
            style={{
              width: '0%',
              background: `linear-gradient(90deg, ${COLORS.red}, #FF4D52 60%, ${COLORS.mint})`,
              boxShadow: '0 0 12px rgba(239,30,36,0.75)',
            }}
          />
        </div>
      </div>
    </section>
  )
}
