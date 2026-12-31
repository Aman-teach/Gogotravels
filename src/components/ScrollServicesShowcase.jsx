import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { COLORS } from '../data/gogoData'

function SequenceCard({ service, index, total, progress, isActive }) {
  const Icon = service.icon

  const step = 1 / total
  const start = index * step
  const end = (index + 1) * step
  const fade = step * 0.22

  const enterStart = index === 0 ? -0.05 : start - fade
  const enterEnd = index === 0 ? 0 : start + fade
  const exitStart = index === total - 1 ? 1.05 : end - fade
  const exitEnd = index === total - 1 ? 1.1 : end + fade

  const opacity = useTransform(
    progress,
    [enterStart, enterEnd, exitStart, exitEnd],
    index === 0 ? [1, 1, 1, 0] : index === total - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0]
  )

  const y = useTransform(
    progress,
    [enterStart, enterEnd, exitStart, exitEnd],
    index === 0 ? [0, 0, 0, -28] : index === total - 1 ? [36, 0, 0, 0] : [36, 0, 0, -28]
  )

  const scale = useTransform(
    progress,
    [enterStart, enterEnd, exitStart, exitEnd],
    index === 0 ? [1, 1, 1, 0.96] : index === total - 1 ? [0.96, 1, 1, 1] : [0.96, 1, 1, 0.96]
  )

  return (
    <motion.div
      style={{
        opacity,
        y,
        scale,
        zIndex: isActive ? 20 : 10 - index,
        pointerEvents: isActive ? 'auto' : 'none',
        willChange: 'transform, opacity',
      }}
      className="absolute inset-0 flex items-center justify-center"
    >
      <div
        className="flex w-full flex-col overflow-hidden rounded-3xl border lg:h-[520px] lg:flex-row"
        style={{
          backgroundColor: '#0C141B',
          borderColor: 'rgba(249, 235, 209, 0.12)',
          boxShadow: '0 32px 90px rgba(0, 0, 0, 0.68)',
        }}
      >
        {/* Full-Bleed Edge-to-Edge Photo (Zero Bars, Zero Padding) */}
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:w-[52%]">
          <img
            src={service.image}
            alt={`${service.title} in Bir Billing — GOGO Tour and Travel`}
            loading="lazy"
            className={`h-full w-full object-cover ${service.imagePos || 'object-center'}`}
          />

          {/* Seamless Gradient Blend into Editorial Panel */}
          <div
            className="pointer-events-none absolute inset-0 lg:hidden"
            style={{
              background: 'linear-gradient(180deg, rgba(8,13,18,0.12) 0%, transparent 45%, #0C141B 100%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background: 'linear-gradient(90deg, rgba(8,13,18,0.1) 0%, transparent 55%, #0C141B 100%)',
            }}
          />

          <span
            className="absolute left-4 top-4 rounded-full border px-3.5 py-1 text-[11px] font-semibold backdrop-blur-md sm:left-6 sm:top-6"
            style={{
              backgroundColor: 'rgba(8, 13, 18, 0.78)',
              borderColor: 'rgba(112, 199, 171, 0.45)',
              color: COLORS.mint,
            }}
          >
            {service.tag}
          </span>
        </div>

        {/* Luxury Editorial Content Panel */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-8 lg:p-10">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span
                  className="font-mono-tech text-xs font-semibold tracking-[0.22em]"
                  style={{ color: '#FF6B70' }}
                >
                  0{index + 1} / 0{total}
                </span>
                <span className="h-[1px] w-8 bg-white/15" />
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
                  Bir Billing
                </span>
              </div>

              <div
                className="flex h-10 w-10 items-center justify-center rounded-2xl border"
                style={{
                  backgroundColor: 'rgba(112, 199, 171, 0.1)',
                  borderColor: 'rgba(112, 199, 171, 0.25)',
                  color: COLORS.mint,
                }}
              >
                <Icon size={19} />
              </div>
            </div>

            <h3
              className="font-luxury mt-3 text-3xl font-semibold italic leading-[1.08] tracking-wide sm:mt-5 sm:text-4xl lg:text-[44px]"
              style={{ color: COLORS.cream }}
            >
              {service.title}
            </h3>

            <p
              className="font-caption-body mt-2.5 text-xs leading-relaxed sm:mt-4 sm:text-[15px]"
              style={{ color: 'rgba(249, 235, 209, 0.78)' }}
            >
              {service.desc}
            </p>

            {service.highlights && (
              <ul
                className="mt-4 hidden space-y-2.5 border-t pt-4 text-sm sm:block"
                style={{ borderColor: 'rgba(249, 235, 209, 0.08)' }}
              >
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5" style={{ color: 'rgba(249, 235, 209, 0.85)' }}>
                    <CheckCircle2 size={15} className="shrink-0" style={{ color: COLORS.mint }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-5 flex items-center gap-3 sm:mt-8">
            <Link
              to={service.to}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 sm:text-sm"
              style={{
                background: `linear-gradient(120deg, ${COLORS.red}, ${COLORS.redDark})`,
                boxShadow: '0 12px 30px rgba(239, 30, 36, 0.36)',
                textDecoration: 'none',
              }}
            >
              Explore {service.title.split(' ')[0]} <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function ScrollServicesShowcase({ services }) {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.55,
    restDelta: 0.001,
  })

  const progressWidth = useTransform(smoothProgress, [0, 1], ['25%', '100%'])

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const idx = Math.min(services.length - 1, Math.max(0, Math.floor(latest * services.length)))
    if (idx !== activeIndex) setActiveIndex(idx)
  })

  function jumpToStep(idx) {
    if (!sectionRef.current) return
    const section = sectionRef.current
    const scrollable = section.offsetHeight - window.innerHeight
    const targetPct = idx === 0 ? 0 : idx === services.length - 1 ? 1 : (idx + 0.5) / services.length
    const top = section.offsetTop + scrollable * Math.min(1, targetPct)
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{ height: `${services.length * 85}svh`, minHeight: '320svh' }}
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-center overflow-hidden px-4 pt-16 sm:px-6 sm:pt-20">
        <div className="mx-auto flex w-full max-w-7xl flex-col">
          {/* Header + Step Pills */}
          <div className="mb-4 flex flex-col justify-between gap-3 sm:mb-6 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
                Scroll Through Experiences
              </span>
              <h2 className="font-display mt-1 text-2xl font-bold sm:text-3xl">
                Everything Bir Billing, One Roof
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {services.map((srv, idx) => {
                const active = idx === activeIndex
                return (
                  <button
                    key={srv.to}
                    type="button"
                    onClick={() => jumpToStep(idx)}
                    className="rounded-full border px-3.5 py-1 text-[11px] font-semibold transition-all"
                    style={{
                      backgroundColor: active ? COLORS.red : 'rgba(12, 20, 27, 0.78)',
                      borderColor: active ? COLORS.red : 'rgba(249, 235, 209, 0.16)',
                      color: active ? '#fff' : 'rgba(249, 235, 209, 0.7)',
                      boxShadow: active ? '0 0 14px rgba(239,30,36,0.5)' : 'none',
                    }}
                  >
                    0{idx + 1}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Stacked Scroll-Driven Card Stage */}
          <div className="relative h-[68dvh] w-full sm:h-[540px]">
            {services.map((srv, idx) => (
              <SequenceCard
                key={srv.to}
                service={srv}
                index={idx}
                total={services.length}
                progress={smoothProgress}
                isActive={idx === activeIndex}
              />
            ))}
          </div>

          {/* Sleek Sequence Progress Track */}
          <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              style={{
                width: progressWidth,
                background: `linear-gradient(90deg, ${COLORS.red}, ${COLORS.mint})`,
              }}
              className="h-full rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
