import { useEffect, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { COLORS } from '../data/gogoData'

const TOTAL_FRAMES = 120
const MOBILE_BREAKPOINT = 768

const getFolderForWidth = (width) => (width < MOBILE_BREAKPOINT ? 'mobile' : 'desktop')

const getFrameSrc = (folder, index) => {
  const padded = String(index).padStart(3, '0')
  return `${import.meta.env.BASE_URL}frames/${folder}/frame-${padded}.webp`
}

function getReadyImage(images, index) {
  const direct = images[index]
  if (direct && direct.complete && direct.naturalWidth > 0) return direct

  for (let offset = 1; offset < TOTAL_FRAMES; offset += 1) {
    const prev = images[index - offset]
    if (prev && prev.complete && prev.naturalWidth > 0) return prev
    const next = images[index + offset]
    if (next && next.complete && next.naturalWidth > 0) return next
  }
  return null
}

function drawCoverImage(ctx, img, width, height, alpha = 1) {
  const imgRatio = img.naturalWidth / img.naturalHeight
  const canvasRatio = width / height

  let drawWidth
  let drawHeight
  if (canvasRatio > imgRatio) {
    drawWidth = width
    drawHeight = width / imgRatio
  } else {
    drawHeight = height
    drawWidth = height * imgRatio
  }

  const offsetX = (width - drawWidth) / 2
  const offsetY = (height - drawHeight) / 2

  ctx.globalAlpha = alpha
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight)
}

export default function ScrollHero() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const progressBarRef = useRef(null)
  const imagesRef = useRef([])
  const targetFrameRef = useRef(0)
  const currentFrameRef = useRef(0)
  const lastDrawnFloatRef = useRef(-1)
  const canvasSizeRef = useRef({ w: 0, h: 0, dpr: 1 })

  const [folder, setFolder] = useState(() =>
    typeof window !== 'undefined' ? getFolderForWidth(window.innerWidth) : 'desktop'
  )
  const [loadProgress, setLoadProgress] = useState({ folder: '', count: 0 })
  const [showHint, setShowHint] = useState(true)

  const loadedCount = loadProgress.folder === folder ? loadProgress.count : 0
  const loadPct = Math.round((loadedCount / TOTAL_FRAMES) * 100)
  const isLoaded = loadedCount >= TOTAL_FRAMES

  // Switch between mobile (<768px) and desktop (>=768px) frames on resize
  useEffect(() => {
    const onResize = () => {
      const nextFolder = getFolderForWidth(window.innerWidth)
      setFolder((prev) => (prev !== nextFolder ? nextFolder : prev))
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Preload & pre-decode all 120 frames for crisp, stutter-free playback
  useEffect(() => {
    let cancelled = false
    lastDrawnFloatRef.current = -1

    const loadedImages = new Array(TOTAL_FRAMES)
    imagesRef.current = loadedImages
    let completed = 0

    for (let i = 1; i <= TOTAL_FRAMES; i += 1) {
      const img = new Image()
      img.decoding = 'async'
      img.src = getFrameSrc(folder, i)

      const finish = () => {
        if (cancelled) return
        completed += 1
        setLoadProgress({ folder, count: completed })
      }

      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {}).finally(finish)
        } else {
          finish()
        }
      }
      img.onerror = finish
      loadedImages[i - 1] = img
    }

    return () => {
      cancelled = true
    }
  }, [folder])

  // Sub-frame blended cover draw at full native DPR quality
  const drawBlendedFrame = (floatIndex) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const baseIdx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.floor(floatIndex)))
    const nextIdx = Math.min(TOTAL_FRAMES - 1, baseIdx + 1)
    const frac = floatIndex - baseIdx

    const imgA = getReadyImage(imagesRef.current, baseIdx)
    if (!imgA) return
    const imgB = nextIdx !== baseIdx ? getReadyImage(imagesRef.current, nextIdx) : null

    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    if (width === 0 || height === 0) return

    if (
      canvasSizeRef.current.w !== width ||
      canvasSizeRef.current.h !== height ||
      canvasSizeRef.current.dpr !== dpr
    ) {
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvasSizeRef.current = { w: width, h: height, dpr }
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'

    drawCoverImage(ctx, imgA, width, height, 1)

    // Smooth sub-frame dissolve eliminates stepping on slow cinematic scrolls
    if (imgB && imgB !== imgA && frac > 0.01) {
      drawCoverImage(ctx, imgB, width, height, frac)
    }

    ctx.globalAlpha = 1
  }

  // Cinematic weighted lerp loop (zero React re-renders during scroll)
  useEffect(() => {
    let rafId = 0
    let lastTime = performance.now()
    let hintVisible = true

    const readTargetFromScroll = () => {
      const section = sectionRef.current
      if (!section) return
      const rect = section.getBoundingClientRect()
      const runway = section.offsetHeight - window.innerHeight
      if (runway <= 0) return

      const progress = Math.min(1, Math.max(0, -rect.top / runway))
      targetFrameRef.current = progress * (TOTAL_FRAMES - 1)

      const shouldShow = progress <= 0.05
      if (shouldShow !== hintVisible) {
        hintVisible = shouldShow
        setShowHint(shouldShow)
      }
    }

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      readTargetFromScroll()

      const diff = targetFrameRef.current - currentFrameRef.current
      if (Math.abs(diff) > 0.002) {
        // Weighted filmic ease-out damping across any refresh rate (60/120/144Hz)
        const alpha = 1 - Math.exp(-dt * 9.5)
        currentFrameRef.current += diff * alpha
      } else {
        currentFrameRef.current = targetFrameRef.current
      }

      const clamped = Math.min(TOTAL_FRAMES - 1, Math.max(0, currentFrameRef.current))
      if (Math.abs(clamped - lastDrawnFloatRef.current) > 0.002 || lastDrawnFloatRef.current === -1) {
        drawBlendedFrame(clamped)
        lastDrawnFloatRef.current = clamped
      }

      if (progressBarRef.current) {
        const smoothPct = (clamped / (TOTAL_FRAMES - 1)) * 100
        progressBarRef.current.style.width = `${Math.min(100, Math.max(0, smoothPct))}%`
      }

      rafId = window.requestAnimationFrame(tick)
    }

    const handleResize = () => {
      canvasSizeRef.current = { w: 0, h: 0, dpr: 1 }
      lastDrawnFloatRef.current = -1
    }

    window.addEventListener('resize', handleResize, { passive: true })
    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.cancelAnimationFrame(rafId)
    }
  }, [isLoaded, folder])

  return (
    <section
      ref={sectionRef}
      aria-label="GOGO Bir Billing scroll hero"
      className="relative h-[500vh] w-full"
      style={{ backgroundColor: COLORS.bg }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="block h-full w-full will-change-transform"
          style={{ backgroundColor: COLORS.bg }}
        />

        {/* Cinematic edge vignette without dulling center clarity */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, transparent 58%, rgba(8,13,18,0.42) 100%), linear-gradient(180deg, rgba(8,13,18,0.42) 0%, transparent 18%, transparent 82%, rgba(8,13,18,0.55) 100%)',
          }}
        />

        {/* Top "Scroll Karo" Hint */}
        <div
          className="pointer-events-none absolute inset-x-0 top-24 z-20 flex justify-center transition-all duration-500 sm:top-28"
          style={{
            opacity: showHint ? 1 : 0,
            transform: showHint ? 'translateY(0)' : 'translateY(-8px)',
          }}
        >
          <div
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur-md"
            style={{
              backgroundColor: 'rgba(8,13,18,0.68)',
              borderColor: 'rgba(112,199,171,0.45)',
              color: COLORS.cream,
              boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
            }}
          >
            <span>Scroll Karo</span>
            <ArrowDown size={13} className="animate-bounce" style={{ color: COLORS.mint }} />
          </div>
        </div>

        {/* Premium Loading Overlay with Percentage */}
        {!isLoaded && (
          <div
            className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 backdrop-blur-sm"
            style={{ backgroundColor: 'rgba(8,13,18,0.9)' }}
          >
            <div className="text-xs font-semibold uppercase tracking-[0.24em]" style={{ color: COLORS.mint }}>
              Loading Experience
            </div>
            <div className="text-4xl font-extrabold tabular-nums" style={{ color: COLORS.cream }}>
              {loadPct}%
            </div>
            <div className="h-1.5 w-48 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full transition-[width] duration-150"
                style={{
                  width: `${loadPct}%`,
                  background: `linear-gradient(90deg, ${COLORS.mint}, ${COLORS.red})`,
                }}
              />
            </div>
          </div>
        )}

        {/* Bottom Progress Bar */}
        <div className="pointer-events-none absolute inset-x-6 bottom-5 z-20 sm:inset-x-10">
          <div className="mx-auto max-w-4xl">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15 backdrop-blur">
              <div
                ref={progressBarRef}
                className="h-full rounded-full"
                style={{
                  width: '0%',
                  background: `linear-gradient(90deg, ${COLORS.mint}, ${COLORS.red})`,
                  boxShadow: '0 0 12px rgba(112,199,171,0.45)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
