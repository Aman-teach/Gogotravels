import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Car, Mountain, Tent, Wind, Menu, X, ArrowUpRight,
  MessageCircle, ChevronDown, MapPin, Users,
} from 'lucide-react'

const fleetCars = [
  { name: 'Swift Dzire', seats: '4 Seater', tag: 'Comfort Sedan' },
  { name: 'Maruti Alto', seats: '4 Seater', tag: 'Budget Hills' },
  { name: 'Maruti Eeco', seats: '7 Seater', tag: 'Family & Group' },
]

const adventures = [
  { label: 'Trekking', desc: 'Guided mountain trails', to: '/trekking', icon: Mountain },
  { label: 'Camping', desc: 'Bonfire & night stays', to: '/camping', icon: Tent },
  { label: 'Paragliding', desc: 'Tandem sky adventure', to: '/paragliding', icon: Wind },
]

const taxiRoutes = [
  { label: 'Bir to Dharamshala Taxi', desc: '70 km · 2 – 2.5 hrs', to: '/taxi/bir-billing-to-dharamshala' },
  { label: 'Kangra Airport Taxi', desc: 'Gaggal to Bir · 65–70 km', to: '/taxi/kangra-airport-to-bir-billing' },
  { label: 'Delhi to Bir Billing Taxi', desc: '500–520 km · 11–13 hrs', to: '/taxi/delhi-to-bir-billing' },
  { label: 'Bir Billing Kaise Pahunche', desc: 'Bus, Flight & Taxi Guide', to: '/taxi/bir-billing-kaise-pahunche' },
  { label: 'Paragliding Bir Billing', desc: '2,400m Takeoff · 15–20 min', to: '/paragliding/bir-billing-price' },
  { label: 'Low Budget Bir Trip', desc: 'Alto, Eeco & Budget Stays', to: '/taxi/budget-bir-billing-trip' },
]

const secondaryLinks = [
  { label: 'Gallery', to: '/gallery', id: 'gallery' },
  { label: 'FAQ', to: '/faq', id: 'faq' },
  { label: 'Contact', to: '/contact', id: 'contact' },
]

const MINT = '#70C7AB'
const RED = '#EF1E24'
const CREAM = '#F9EBD1'
const SURFACE = '#0C141B'
const BEIGE = '#F5F0E6'
const BEIGE_HOVER = '#EAE3D3'
const INK = '#122D27'
const INK_MUTED = '#52655F'
const FOREST = '#1E6B55'

export default function Navbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [routesOpen, setRoutesOpen] = useState(false)
  const lastY = useRef(0)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const routesDropdownRef = useRef<HTMLDivElement>(null)

  const pathname = location.pathname
  const servicePaths = ['/taxi', '/trekking', '/camping', '/paragliding']
  const serviceActive = servicePaths.includes(pathname)
  const routeActive = taxiRoutes.some((r) => r.to === pathname)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setHidden(y > 420 && y > lastY.current && !menuOpen)
      lastY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [menuOpen])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdownOpen(false)
      if (routesDropdownRef.current && !routesDropdownRef.current.contains(e.target as Node)) setRoutesOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const closeAll = () => { setMenuOpen(false); setDropdownOpen(false); setRoutesOpen(false) }

  const navLinkClass = (isActive: boolean) =>
    `relative inline-flex items-center gap-1 px-3 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 ${
      isActive ? 'text-[#70C7AB]' : 'text-[#F9EBD1]/85 hover:text-[#F9EBD1]'
    }`

  const activeBar = (isActive: boolean) =>
    isActive ? (
      <span
        className="pointer-events-none absolute inset-x-3 bottom-0 h-[2px]"
        style={{ backgroundColor: MINT }}
      />
    ) : null

  return (
    <>
      <style>{`
        @keyframes gogo-drop { from { opacity: 0; transform: translate(-50%, 6px); } to { opacity: 1; transform: translate(-50%, 0); } }
        .gogo-dropdown { animation: gogo-drop 160ms ease-out both; }
      `}</style>

      <header
        className="travel-header fixed inset-x-0 top-0 z-50 border-b transition-transform duration-300"
        style={{
          transform: hidden ? 'translateY(-100%)' : 'translateY(0)',
          backgroundColor: scrolled ? 'rgba(8,13,18,0.96)' : '#080D12',
          borderColor: scrolled ? 'rgba(249,235,209,0.1)' : 'rgba(249,235,209,0.06)',
          backdropFilter: scrolled ? 'blur(12px)' : undefined,
        }}
      >
        {/* Subtle top info strip */}
        <div
          className="overflow-hidden border-b transition-all duration-200"
          style={{
            maxHeight: scrolled ? 0 : 32,
            opacity: scrolled ? 0 : 1,
            borderColor: scrolled ? 'transparent' : 'rgba(249,235,209,0.06)',
          }}
        >
          <div
            className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-[11px] tracking-wide"
            style={{ color: 'rgba(249,235,209,0.58)' }}
          >
            <span className="flex items-center gap-1.5">
              <MapPin size={11} style={{ color: MINT }} />
              Bir Billing, Himachal Pradesh
            </span>
            <span className="hidden sm:inline">
              Taxi &nbsp;·&nbsp; Trekking &nbsp;·&nbsp; Camping &nbsp;·&nbsp; Paragliding
            </span>
          </div>
        </div>

        {/* Main navigation bar */}
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6"
          style={{ height: scrolled ? 64 : 72 }}
        >
          {/* Logo */}
          <Link to="/" aria-label="Gogo Tour and Travel home" className="flex shrink-0 items-center">
            <img
              src="/GoGo-transparent.png"
              alt="GOGO Tour and Travel"
              className={`w-auto object-contain transition-all duration-200 ${scrolled ? 'h-10' : 'h-12'}`}
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            <Link
              to="/"
              className={navLinkClass(pathname === '/')}
              style={{ textDecoration: 'none' }}
            >
              Home
              {activeBar(pathname === '/')}
            </Link>

            {/* Services dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((p) => !p)}
                className={`${navLinkClass(serviceActive || dropdownOpen)} cursor-pointer`}
              >
                Services
                <ChevronDown size={14} className={`transition-transform duration-150 ${dropdownOpen ? 'rotate-180' : ''}`} />
                {activeBar(serviceActive || dropdownOpen)}
              </button>

              {dropdownOpen && (
                <div className="gogo-dropdown absolute left-1/2 top-full w-[540px] pt-3">
                  <div
                    className="grid grid-cols-12 overflow-hidden rounded-xl border shadow-2xl"
                    style={{
                      backgroundColor: BEIGE,
                      borderColor: 'rgba(18,45,39,0.14)',
                      boxShadow: '0 24px 48px rgba(0,0,0,0.38)',
                    }}
                  >
                    <div className="col-span-7 border-r p-4" style={{ borderColor: 'rgba(18,45,39,0.1)' }}>
                      <div className="mb-2 flex items-center justify-between px-2">
                        <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: FOREST }}>
                          Taxi Fleet
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: INK_MUTED }}>
                          Local &amp; Outstation
                        </span>
                      </div>
                      <div className="flex flex-col">
                        {fleetCars.map((car) => (
                          <Link
                            key={car.name}
                            to="/taxi"
                            onClick={() => setDropdownOpen(false)}
                            className="group flex items-center justify-between rounded-lg px-2.5 py-2.5 transition-colors hover:bg-[#EAE3D3]"
                            style={{ textDecoration: 'none' }}
                          >
                            <div className="flex items-center gap-3">
                              <Car size={16} strokeWidth={2} style={{ color: FOREST }} className="shrink-0" />
                              <div>
                                <div className="text-[13px] font-bold" style={{ color: INK }}>{car.name}</div>
                                <div className="text-[11px]" style={{ color: INK_MUTED }}>{car.tag}</div>
                              </div>
                            </div>
                            <span className="flex items-center gap-1 text-[11px] font-medium" style={{ color: INK_MUTED }}>
                              <Users size={12} /> {car.seats}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-5 flex flex-col justify-between p-4">
                      <div>
                        <div className="mb-2 px-2 text-[11px] font-bold uppercase tracking-widest" style={{ color: INK_MUTED }}>
                          Experiences
                        </div>
                        <div className="flex flex-col">
                          {adventures.map((s) => {
                            const Icon = s.icon
                            const isCurrent = pathname === s.to
                            return (
                              <Link
                                key={s.label}
                                to={s.to}
                                onClick={() => setDropdownOpen(false)}
                                className="flex items-center gap-3 rounded-lg px-2.5 py-2.5 transition-colors hover:bg-[#EAE3D3]"
                                style={{
                                  textDecoration: 'none',
                                  backgroundColor: isCurrent ? BEIGE_HOVER : 'transparent',
                                }}
                              >
                                <Icon size={16} strokeWidth={2} style={{ color: FOREST }} className="shrink-0" />
                                <div>
                                  <div className="text-[13px] font-bold" style={{ color: isCurrent ? FOREST : INK }}>
                                    {s.label}
                                  </div>
                                  <div className="text-[11px]" style={{ color: INK_MUTED }}>{s.desc}</div>
                                </div>
                              </Link>
                            )
                          })}
                        </div>
                      </div>

                      <Link
                        to="/plan-trip"
                        onClick={() => setDropdownOpen(false)}
                        className="mt-3 flex items-center justify-between border-t px-2.5 pt-3 text-[12px] font-bold transition-opacity hover:opacity-75"
                        style={{ borderColor: 'rgba(18,45,39,0.1)', color: FOREST, textDecoration: 'none' }}
                      >
                        <span>Plan Your Trip</span>
                        <ArrowUpRight size={14} strokeWidth={2.25} />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Routes dropdown */}
            <div
              ref={routesDropdownRef}
              className="relative"
              onMouseEnter={() => setRoutesOpen(true)}
              onMouseLeave={() => setRoutesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setRoutesOpen((p) => !p)}
                className={`${navLinkClass(routeActive || routesOpen)} cursor-pointer`}
              >
                Routes
                <ChevronDown size={14} className={`transition-transform duration-150 ${routesOpen ? 'rotate-180' : ''}`} />
                {activeBar(routeActive || routesOpen)}
              </button>

              {routesOpen && (
                <div className="gogo-dropdown absolute left-1/2 top-full w-[310px] pt-3">
                  <div
                    className="overflow-hidden rounded-xl border p-2 shadow-2xl"
                    style={{
                      backgroundColor: BEIGE,
                      borderColor: 'rgba(18,45,39,0.14)',
                      boxShadow: '0 24px 48px rgba(0,0,0,0.38)',
                    }}
                  >
                    <div className="px-3 pb-1.5 pt-2 text-[11px] font-bold uppercase tracking-widest" style={{ color: FOREST }}>
                      Popular Taxi Routes
                    </div>
                    <div className="flex flex-col divide-y" style={{ borderColor: 'rgba(18,45,39,0.08)' }}>
                      {taxiRoutes.map((r) => {
                        const isCurrent = pathname === r.to
                        return (
                          <Link
                            key={r.to}
                            to={r.to}
                            onClick={() => setRoutesOpen(false)}
                            className="group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-[#EAE3D3]"
                            style={{
                              textDecoration: 'none',
                              backgroundColor: isCurrent ? BEIGE_HOVER : 'transparent',
                              borderColor: 'rgba(18,45,39,0.08)',
                            }}
                          >
                            <div className="min-w-0">
                              <div className="truncate text-[13px] font-bold" style={{ color: isCurrent ? FOREST : INK }}>
                                {r.label}
                              </div>
                              <div className="text-[11px]" style={{ color: INK_MUTED }}>
                                {r.desc}
                              </div>
                            </div>
                            <ArrowUpRight
                              size={14}
                              strokeWidth={2.25}
                              className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              style={{ color: isCurrent ? FOREST : 'rgba(18,45,39,0.45)' }}
                            />
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {secondaryLinks.map((l) => (
              <Link
                key={l.id}
                to={l.to}
                className={navLinkClass(pathname === l.to)}
                style={{ textDecoration: 'none' }}
              >
                {l.label}
                {activeBar(pathname === l.to)}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden shrink-0 items-center gap-4 lg:flex">
            <Link
              to="/plan-trip"
              className="whitespace-nowrap py-2 text-[13px] font-semibold transition-colors hover:opacity-80"
              style={{
                color: pathname === '/plan-trip' ? MINT : CREAM,
                textDecoration: 'none',
              }}
            >
              Plan Trip
            </Link>
            <a
              href="https://wa.me/918278886495"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-[13px] font-bold transition-colors duration-150 hover:bg-[#1FB858]"
              style={{ backgroundColor: '#25D366', color: '#060A0E', textDecoration: 'none' }}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current" aria-hidden="true">
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.46 18.31h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.89 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
              </svg>
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-md border lg:hidden"
            style={{ backgroundColor: SURFACE, borderColor: 'rgba(249,235,209,0.16)', color: CREAM }}
          >
            <Menu size={20} />
          </button>
        </nav>
      </header>

      {/* Mobile backdrop + drawer */}
      <div
        onClick={closeAll}
        className={`fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-200 lg:hidden ${menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}
      />
      <aside
        aria-hidden={!menuOpen}
        className={`fixed right-0 top-0 z-50 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto border-l p-6 shadow-2xl transition-transform duration-250 lg:hidden ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ backgroundColor: '#080D12', borderColor: 'rgba(249,235,209,0.12)' }}
      >
        <div className="mb-5 flex items-center justify-between border-b pb-4" style={{ borderColor: 'rgba(249,235,209,0.1)' }}>
          <img src="/GoGo-transparent.png" alt="GOGO Tour and Travel" className="h-10 w-auto object-contain" />
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeAll}
            className="flex h-9 w-9 items-center justify-center rounded-md border"
            style={{ backgroundColor: SURFACE, borderColor: 'rgba(249,235,209,0.16)', color: CREAM }}
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-0.5" aria-label="Mobile navigation">
          {[
            { label: 'Home', to: '/' },
            { label: 'Gallery', to: '/gallery' },
            { label: 'Plan Trip', to: '/plan-trip' },
            { label: 'FAQ', to: '/faq' },
            { label: 'Contact', to: '/contact' },
          ].map((l) => (
            <Link
              key={l.label}
              to={l.to}
              onClick={closeAll}
              className="rounded-md px-3 py-2.5 text-base font-semibold transition-colors hover:bg-white/[0.05]"
              style={{
                color: pathname === l.to ? MINT : CREAM,
                textDecoration: 'none',
              }}
            >
              {l.label}
            </Link>
          ))}

          <div className="mt-5 border-t pt-4 text-[11px] font-semibold uppercase tracking-widest" style={{ borderColor: 'rgba(249,235,209,0.08)', color: MINT }}>
            Taxi Fleet
          </div>
          {fleetCars.map((car) => (
            <Link
              key={car.name}
              to="/taxi"
              onClick={closeAll}
              className="flex items-center justify-between rounded-md px-3 py-2.5 transition-colors hover:bg-white/[0.05]"
              style={{ textDecoration: 'none' }}
            >
              <span className="flex items-center gap-2.5 text-sm font-medium" style={{ color: CREAM }}>
                <Car size={15} style={{ color: MINT }} /> {car.name}
              </span>
              <span className="text-[11px]" style={{ color: 'rgba(249,235,209,0.5)' }}>{car.seats}</span>
            </Link>
          ))}

          <div className="mt-4 border-t pt-4 text-[11px] font-semibold uppercase tracking-widest" style={{ borderColor: 'rgba(249,235,209,0.08)', color: MINT }}>
            Routes
          </div>
          {taxiRoutes.map((r) => (
            <Link
              key={r.to}
              to={r.to}
              onClick={closeAll}
              className="flex items-center justify-between rounded-md px-3 py-2 transition-colors hover:bg-white/[0.05]"
              style={{ textDecoration: 'none' }}
            >
              <span className="text-sm font-medium" style={{ color: pathname === r.to ? MINT : CREAM }}>
                {r.label}
              </span>
              <ArrowUpRight size={14} style={{ color: 'rgba(249,235,209,0.4)' }} />
            </Link>
          ))}

          <div className="mt-4 border-t pt-4 text-[11px] font-semibold uppercase tracking-widest" style={{ borderColor: 'rgba(249,235,209,0.08)', color: MINT }}>
            Experiences
          </div>
          {adventures.map((s) => {
            const Icon = s.icon
            return (
              <Link
                key={s.label}
                to={s.to}
                onClick={closeAll}
                className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-white/[0.05]"
                style={{ color: pathname === s.to ? MINT : CREAM, textDecoration: 'none' }}
              >
                <Icon size={15} style={{ color: MINT }} />
                <span>{s.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="mt-6 flex flex-col gap-2.5 border-t pt-4" style={{ borderColor: 'rgba(249,235,209,0.1)' }}>
          <Link
            to="/contact"
            onClick={closeAll}
            className="flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold"
            style={{ backgroundColor: RED, color: '#fff', textDecoration: 'none' }}
          >
            Book Now <ArrowUpRight size={16} strokeWidth={2.25} />
          </Link>
          <a
            href="https://wa.me/918278886495"
            target="_blank"
            rel="noreferrer"
            onClick={closeAll}
            className="flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold"
            style={{ backgroundColor: '#25D366', color: '#060A0E', textDecoration: 'none' }}
          >
            <MessageCircle size={16} strokeWidth={2.25} /> Chat on WhatsApp
          </a>
        </div>
      </aside>
    </>
  )
}
