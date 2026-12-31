import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight, Car, Mountain, Tent, Wind, ShieldCheck,
  Star, Clock, Users, Compass, MapPin, Luggage,
} from 'lucide-react'
import { COLORS, TAXI_FLEET } from '../data/gogoData'
import { applySeoMeta } from '../utils/seo'
import { FadeInUp, StaggerCard, StaggerContainer } from '../components/MotionPrimitives'
import DoorwayHero from '../components/DoorwayHero'
import ScrollHero from '../components/ScrollHero'
import BookRide from '../components/BookRide'
import ScrollServicesShowcase from '../components/ScrollServicesShowcase'

const services = [
  {
    title: 'Local and outstation taxis',
    desc: 'Reliable hill-ready cabs — Swift Dzire, Maruti Alto & 7-Seater Eeco for Bir Billing, Dharamshala, Airport & outstation.',
    to: '/taxi',
    icon: Car,
    tag: 'Taxi',
    action: 'View taxi routes',
    image: '/images/taxi-fleet-real.jpg',
    imagePos: 'object-[center_64%]',
    highlights: ['24/7 Kangra Airport & Pathankot Pickups', 'Verified Local Mountain Drivers', 'Direct Chat & Call Fare Quotes'],
  },
  {
    title: 'Tandem Paragliding',
    desc: 'Fly from Asia’s #1 paragliding site at 2,400m Billing Takeoff with certified pilots & GoPro 4K flight footage.',
    to: '/paragliding',
    icon: Wind,
    tag: 'Paragliding',
    action: 'See flight options',
    image: '/images/paragliding-real.jpg',
    imagePos: 'object-[78%_center]',
    highlights: ['Government-Certified Tandem Pilots', '15–45 Min Thermal & Acro Flights', 'Takeoff Transfer from Bir Included'],
  },
  {
    title: 'Guided Trekking',
    desc: 'Explore Rajgundha Valley, Hanumangarh Peak, and hidden waterfall trails with experienced local mountain guides.',
    to: '/trekking',
    icon: Mountain,
    tag: 'Trekking',
    action: 'Find a trek',
    image: '/images/trekking-real.jpg',
    imagePos: 'object-[center_48%]',
    highlights: ['Rajgundha, Hanumangarh & Barot Trails', 'Certified Local Mountain Guides', 'Meals, Tents & Permits Handled'],
  },
  {
    title: 'Mountain Camping',
    desc: 'Bonfire nights, stargazing, Himachali meals, and cozy alpine tents or luxury domes under the Dhauladhar sky.',
    to: '/camping',
    icon: Tent,
    tag: 'Camping',
    action: 'Explore campsites',
    image: '/images/camping-real.jpg',
    imagePos: 'object-[center_36%]',
    highlights: ['Alpine Tents & Private Luxury Domes', 'Evening Bonfire & Stargazing', 'Fresh Home-Cooked Himachali Meals'],
  },
]

// Horizontal centres of the three taxis in the original fleet photograph.
const fleetPhotoPosition = {
  'swift-dzire': '52%',
  'maruti-alto': '76%',
  'maruti-eeco': '2%',
}

const stats = [
  { value: '2,400m', label: 'Billing Takeoff Altitude' },
  { value: '1,200+', label: 'Happy Travelers' },
  { value: '100%', label: 'Certified Pilots & Drivers' },
  { value: '24/7', label: 'Local Bir Support' },
]

export default function HomePage() {
  const [vehicleId, setVehicleId] = useState(TAXI_FLEET[0].id)
  const [showFilm, setShowFilm] = useState(false)
  useEffect(() => {
    return applySeoMeta({
      title: 'Taxi Service, Paragliding, Trekking & Camping Bir Billing | GOGO Tour and Travel',
      description:
        'Bir Billing me 24/7 local taxi service (Swift Dzire, Maruti Alto, 7-seater Eeco), Kangra Airport pickup, tandem paragliding, guided trekking & mountain camping. Call/WhatsApp: +91 82788 86495.',
      path: '/',
      schemas: [
        {
          '@type': ['LocalBusiness', 'TaxiService'],
          name: 'Gogo Tour and Travel',
          url: 'https://gogotourtravles.com/',
          telephone: '+91 82788 86495',
          priceRange: 'On Call / WhatsApp',
          areaServed: [
            'Bir Billing',
            'Dharamshala',
            'McLeodganj',
            'Palampur',
            'Baijnath',
            'Kangra Airport',
            'Delhi',
            'Manali',
          ],
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Near Landing Site, Bir Chowgan',
            addressLocality: 'Bir',
            addressRegion: 'Himachal Pradesh',
            postalCode: '176077',
            addressCountry: 'IN',
          },
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
              opens: '00:00',
              closes: '23:59',
            },
          ],
        },
        {
          '@type': 'WebSite',
          name: 'Gogo Tour and Travel',
          url: 'https://gogotourtravles.com/',
        },
      ],
    })
  }, [])

  return (
    <div style={{ backgroundColor: COLORS.bg, color: COLORS.cream }}>
      <DoorwayHero />

      {/* SCROLL-DRIVEN 120-FRAME HERO (MOBILE / DESKTOP) */}
      <section className="guide-opening home-opening">
        <div className="guide-spread">
          <div className="guide-copy">
            <p className="guide-location"><MapPin size={16} /> Bir Billing, Himachal Pradesh</p>
            <h1>Bir Billing by road and sky</h1>
            <p>Ride into the hills with a local driver. Fly from Billing, walk the Rajgundha trails or spend the night under canvas.</p>
            <div className="guide-actions"><a href="#book-ride" className="guide-button">Book a taxi</a><Link to="/plan-trip">Plan a trip</Link></div>
          </div>
          <figure className="guide-plate">
            <img src="/images/gogo-alto-bir.jpg" alt="GOGO taxi beneath the snow-covered mountains in Bir" fetchPriority="high" />
            <figcaption><span>Bir, Himachal Pradesh</span><button type="button" aria-expanded={showFilm} aria-controls="bir-film" onClick={() => setShowFilm(!showFilm)}>{showFilm ? 'Close film' : 'View scroll film'}</button></figcaption>
          </figure>
        </div>
      </section>
      <div id="bir-film">{showFilm && <ScrollHero />}</div>

      <BookRide vehicleId={vehicleId} onVehicleChange={setVehicleId} />

      {/* SCROLL-DRIVEN SEQUENTIAL EXPERIENCE DECK */}
      <ScrollServicesShowcase services={services} />

      {/* STATS BAR */}
      <section className="relative z-10 mx-auto mt-10 max-w-7xl px-4 sm:px-6">
        <FadeInUp
          className="grid grid-cols-2 gap-4 rounded-3xl border p-6 backdrop-blur-xl sm:grid-cols-4"
          style={{
            backgroundColor: 'rgba(12,20,27,0.85)',
            borderColor: 'rgba(112,199,171,0.22)',
          }}
        >
          {stats.map((s) => (
            <div key={s.label} className="px-2">
              <div className="font-display text-2xl font-bold sm:text-3xl" style={{ color: COLORS.mint }}>
                {s.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm" style={{ color: 'rgba(249,235,209,0.68)' }}>
                {s.label}
              </div>
            </div>
          ))}
        </FadeInUp>
      </section>

      {/* TAXI FLEET HIGHLIGHT */}
      <section className="border-y py-20" style={{ borderColor: 'rgba(249,235,209,0.08)', backgroundColor: 'rgba(12,20,27,0.45)' }}>
        <div className="mx-auto max-w-7xl px-6">
          <FadeInUp className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
                Local drivers in Bir Billing
              </span>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Which taxi fits your trip?</h2>
            </div>
            <Link
              to="/taxi"
              className="inline-flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-80"
              style={{ color: COLORS.mint, textDecoration: 'none' }}
            >
              View All Routes &amp; Fleet <ArrowUpRight size={16} />
            </Link>
          </FadeInUp>

          <div className="divide-y divide-[#21483d]/20 overflow-hidden rounded-xl bg-[#f5f4ed] text-[#122d27]">
            {TAXI_FLEET.map(car => (
              <article key={car.id} className="grid grid-cols-[7rem_1fr] items-center gap-4 p-5 sm:grid-cols-[9rem_1fr_1fr] lg:grid-cols-[10rem_1fr_1.15fr_1fr_auto] lg:gap-6 lg:px-7">
                <div className="relative aspect-square overflow-hidden rounded-lg sm:row-span-2 lg:row-span-1">
                  <img
                    src="/images/taxi-fleet-real.jpg"
                    alt={car.name + ' in the GoGo taxi fleet'}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{
                      objectPosition: 'center 61%',
                      transform: 'scale(4.4)',
                      transformOrigin: fleetPhotoPosition[car.id] + ' 61%',
                    }}
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#346456]">{car.tag}</p>
                  <h3 className="mt-1 text-xl sm:text-2xl">{car.name}</h3>
                </div>
                <p className="col-span-2 text-base leading-relaxed sm:col-span-1">{car.idealFor}</p>
                <div className="col-span-2 flex flex-wrap gap-3 text-sm sm:col-span-1 sm:flex-col sm:gap-2">
                  <span className="inline-flex items-center gap-2"><Users size={17} />{car.seats}</span>
                  <span className="inline-flex items-center gap-2"><Luggage size={17} />{car.luggage}</span>
                </div>
                <a href="#book-ride" style={{ color: "white" }} onClick={() => setVehicleId(car.id)}
                  className="col-span-2 lg:col-span-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#164c40] px-5 text-white transition-colors hover:bg-[#246556]">
                  Choose {car.name} <ArrowUpRight size={16} />
                </a>
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm text-[#c1cfc9]">Choose a taxi to fill in your ride request. Confirm the fare by phone or WhatsApp.</p>
          <nav aria-label="Routes and travel guides" className="mt-10 grid gap-8 md:grid-cols-2">
            {[
              { title: 'Popular taxi routes', links: [
                ['Bir to Dharamshala', '/taxi/bir-billing-to-dharamshala'],
                ['Kangra Airport to Bir', '/taxi/kangra-airport-to-bir-billing'],
                ['Delhi to Bir Billing', '/taxi/delhi-to-bir-billing'],
              ] },
              { title: 'Trip planning guides', links: [
                ['Bir Billing kaise pahunche', '/taxi/bir-billing-kaise-pahunche'],
                ['Paragliding prices', '/paragliding/bir-billing-price'],
                ['Bir on a budget', '/taxi/budget-bir-billing-trip'],
              ] },
            ].map(group => (
              <div key={group.title}>
                <h3 className="mb-3 text-xl">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.links.map(([label, to]) => (
                    <Link key={to} to={to} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#70c7ab]/40 px-4 hover:bg-[#70c7ab]/15">
                      {label}<ArrowUpRight size={15} color={COLORS.mint} />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </section>

      {/* WHY GOGO + VIDEO PREVIEW */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <FadeInUp>
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
                Why Travel With GOGO
              </span>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                Born in Bir Billing. Built for Smooth Adventures.
              </h2>
              <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: 'rgba(249,235,209,0.72)' }}>
                No middlemen, no hidden mountain surcharges. From airport pickup to your tandem takeoff and riverside
                bonfire, our local team handles every detail.
              </p>
            </FadeInUp>

            <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: ShieldCheck, title: 'Verified Safety', desc: 'Licensed pilots, inspected gliders & mountain-trained drivers.' },
                { icon: Clock, title: 'On-Time Pickups', desc: 'Punctual transfers from Kangra, Pathankot & Bir Chowgan.' },
                { icon: Compass, title: 'Custom Itineraries', desc: 'Mix & match flights, treks, camps and cabs on Plan Trip.' },
                { icon: Star, title: 'Direct Chat & Call Quotes', desc: 'Honest rates shared directly on WhatsApp or call with zero surprises.' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <StaggerCard
                    key={item.title}
                    className="rounded-2xl border p-4"
                    style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(249,235,209,0.08)' }}
                  >
                    <Icon size={20} style={{ color: COLORS.mint }} />
                    <h3 className="mt-2.5 text-sm font-semibold">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: 'rgba(249,235,209,0.62)' }}>
                      {item.desc}
                    </p>
                  </StaggerCard>
                )
              })}
            </StaggerContainer>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <FadeInUp delay={0.1} className="overflow-hidden rounded-3xl border" style={{ borderColor: 'rgba(112,199,171,0.25)' }}>
              <img loading="lazy" className="h-64 w-full object-cover sm:h-80" src="/frames/260.webp" alt="GOGO Tour and Travel experienced local hill driver in Bir Billing" />
            </FadeInUp>
            <FadeInUp delay={0.2} className="mt-8 overflow-hidden rounded-3xl border" style={{ borderColor: 'rgba(112,199,171,0.25)' }}>
              <img loading="lazy" className="h-64 w-full object-cover object-center sm:h-80" src="/images/gogo-alto-bir.jpg" alt="GOGO Tour and Travel white Maruti Alto taxi with Dhauladhar mountains in Bir Billing" />
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <FadeInUp>
          <div
            className="relative overflow-hidden rounded-3xl border p-8 sm:p-12"
            style={{
              background: 'linear-gradient(120deg, rgba(112,199,171,0.16), rgba(12,20,27,0.96) 50%, rgba(239,30,36,0.16))',
              borderColor: 'rgba(112,199,171,0.3)',
            }}
          >
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold sm:text-4xl">Ready for Your Bir Billing Escape?</h2>
                <p className="mt-2 text-sm sm:text-base" style={{ color: 'rgba(249,235,209,0.75)' }}>
                  Build your custom itinerary in 60 seconds or talk directly with our local trip desk.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/plan-trip"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                  style={{ background: `linear-gradient(120deg, ${COLORS.red}, ${COLORS.redDark})`, textDecoration: 'none' }}
                >
                  Plan My Trip <ArrowUpRight size={16} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition-all hover:bg-white/10"
                  style={{ borderColor: 'rgba(249,235,209,0.3)', color: COLORS.cream, textDecoration: 'none' }}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </FadeInUp>
      </section>
    </div>
  )
}
