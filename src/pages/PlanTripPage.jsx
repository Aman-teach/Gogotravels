import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Calendar, Users, Car, Wind, Mountain, Tent, MapPin,
  CheckCircle2, MessageCircle, Phone, Sparkles, ArrowRight,
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { FadeInUp } from '../components/MotionPrimitives'
import { COLORS, PHONE_TEL, getWhatsAppUrl } from '../data/gogoData'
import { applySeoMeta } from '../utils/seo'

const ACTIVITIES = [
  { id: 'paragliding', label: 'Tandem Paragliding (2,400m)', icon: Wind },
  { id: 'trekking', label: 'Guided Rajgundha / Peak Trek', icon: Mountain },
  { id: 'camping', label: 'Overnight Bonfire Camping + Meals', icon: Tent },
]

const VEHICLES = [
  { id: 'none', label: 'No Taxi Needed', seats: '-' },
  { id: 'alto', label: 'Maruti Alto (Budget Hills)', seats: '4 Seater' },
  { id: 'dzire', label: 'Swift Dzire (Comfort Sedan)', seats: '4 Seater' },
  { id: 'eeco', label: 'Maruti Eeco (Family & Group)', seats: '7 Seater' },
]

const PICKUPS = [
  'Bir Chowgan / Landing Site',
  'Kangra Airport (Gaggal)',
  'Pathankot Railway Station',
  'Dharamshala / McLeodganj',
  'Chandigarh / Delhi',
]

export default function PlanTripPage() {
  useEffect(() => {
    return applySeoMeta({
      title: 'Plan Trip Bir Billing | GOGO Tour and Travel',
      description:
        'Bir Billing custom trip planner — paragliding, guided trekking, mountain camping aur hill taxi ek saath plan karein aur WhatsApp ya call par quote paayein: +91 82788 86495.',
      path: '/plan-trip',
      breadcrumbName: 'Plan Trip',
    })
  }, [])

  const [travelers, setTravelers] = useState(2)
  const [days, setDays] = useState(3)
  const [startDate, setStartDate] = useState('')
  const [pickup, setPickup] = useState(PICKUPS[0])
  const [selectedActivities, setSelectedActivities] = useState(['paragliding', 'camping'])
  const [vehicleId, setVehicleId] = useState('dzire')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const toggleActivity = (id) => {
    setSelectedActivities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const selectedVehicle = VEHICLES.find((v) => v.id === vehicleId) || VEHICLES[0]

  const whatsappSummary = useMemo(() => {
    const actNames = selectedActivities
      .map((id) => ACTIVITIES.find((a) => a.id === id)?.label)
      .filter(Boolean)
      .join(', ')
    return `Hi GOGO Tour & Travel! Here is my custom Bir Billing trip plan:
• Travelers: ${travelers}
• Duration: ${days} Days
• Start Date: ${startDate || 'Flexible'}
• Pickup: ${pickup}
• Activities: ${actNames || 'None selected'}
• Taxi: ${selectedVehicle.label}
• Quote: Please share best price on WhatsApp / Call
${notes ? `• Notes: ${notes}` : ''}`
  }, [travelers, days, startDate, pickup, selectedActivities, selectedVehicle, notes])

  return (
    <div style={{ backgroundColor: COLORS.bg, color: COLORS.cream }}>
      <PageHero
        badge="Custom Itinerary Builder"
        title="Plan Your"
        highlight="Bir Billing Trip"
        subtitle="Mix and match paragliding, guided treks, riverside camping, and your preferred hill taxi — send your custom plan on WhatsApp or call us directly for the best price."
        image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=80"
        crumb="Plan Trip"
      />

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Builder Form */}
          <div className="space-y-8 lg:col-span-7">
            {/* Step 1: Group & Dates */}
            <FadeInUp className="rounded-3xl border p-6 sm:p-8" style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(249,235,209,0.1)' }}>
              <h2 className="text-xl font-bold">1. Travelers, Days &amp; Pickup</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-3">
                <div>
                  <label className="mb-2 flex items-center gap-1.5 text-xs font-medium" style={{ color: 'rgba(249,235,209,0.72)' }}>
                    <Users size={14} style={{ color: COLORS.mint }} /> Travelers
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={travelers}
                    onChange={(e) => setTravelers(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full rounded-2xl border bg-[#080D12] px-4 py-3 text-sm outline-none focus:border-[#70C7AB]"
                    style={{ borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
                  />
                </div>
                <div>
                  <label className="mb-2 flex items-center gap-1.5 text-xs font-medium" style={{ color: 'rgba(249,235,209,0.72)' }}>
                    <Sparkles size={14} style={{ color: COLORS.mint }} /> Trip Days
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={14}
                    value={days}
                    onChange={(e) => setDays(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full rounded-2xl border bg-[#080D12] px-4 py-3 text-sm outline-none focus:border-[#70C7AB]"
                    style={{ borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
                  />
                </div>
                <div>
                  <label className="mb-2 flex items-center gap-1.5 text-xs font-medium" style={{ color: 'rgba(249,235,209,0.72)' }}>
                    <Calendar size={14} style={{ color: COLORS.mint }} /> Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-2xl border bg-[#080D12] px-4 py-3 text-sm outline-none focus:border-[#70C7AB]"
                    style={{ borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="mb-2 flex items-center gap-1.5 text-xs font-medium" style={{ color: 'rgba(249,235,209,0.72)' }}>
                  <MapPin size={14} style={{ color: COLORS.mint }} /> Pickup Location
                </label>
                <select
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="w-full rounded-2xl border bg-[#080D12] px-4 py-3 text-sm outline-none focus:border-[#70C7AB]"
                  style={{ borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
                >
                  {PICKUPS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
            </FadeInUp>

            {/* Step 2: Activities */}
            <FadeInUp delay={0.08} className="rounded-3xl border p-6 sm:p-8" style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(249,235,209,0.1)' }}>
              <h2 className="text-xl font-bold">2. Select Experiences</h2>
              <div className="mt-5 grid gap-3">
                {ACTIVITIES.map((act) => {
                  const Icon = act.icon
                  const checked = selectedActivities.includes(act.id)
                  return (
                    <motion.button
                      key={act.id}
                      type="button"
                      whileHover={{ y: -2, scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => toggleActivity(act.id)}
                      className="flex cursor-pointer items-center justify-between rounded-2xl border p-4 text-left transition-colors"
                      style={{
                        backgroundColor: checked ? 'rgba(112,199,171,0.12)' : 'rgba(255,255,255,0.02)',
                        borderColor: checked ? COLORS.mint : 'rgba(249,235,209,0.1)',
                      }}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-xl"
                          style={{ backgroundColor: 'rgba(112,199,171,0.15)', color: COLORS.mint }}
                        >
                          <Icon size={18} />
                        </div>
                        <div>
                          <div className="text-sm font-semibold">{act.label}</div>
                          <div className="text-xs" style={{ color: 'rgba(249,235,209,0.6)' }}>
                            Price on Chat / Call
                          </div>
                        </div>
                      </div>
                      <CheckCircle2 size={20} style={{ color: checked ? COLORS.mint : 'rgba(249,235,209,0.2)' }} />
                    </motion.button>
                  )
                })}
              </div>
            </FadeInUp>

            {/* Step 3: Taxi */}
            <FadeInUp delay={0.14} className="rounded-3xl border p-6 sm:p-8" style={{ backgroundColor: COLORS.surface, borderColor: 'rgba(249,235,209,0.1)' }}>
              <h2 className="text-xl font-bold">3. Choose Taxi Vehicle</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {VEHICLES.map((v) => {
                  const active = vehicleId === v.id
                  return (
                    <motion.button
                      key={v.id}
                      type="button"
                      whileHover={{ y: -3, scale: 1.015 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setVehicleId(v.id)}
                      className="flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-colors"
                      style={{
                        backgroundColor: active ? 'rgba(112,199,171,0.12)' : 'rgba(255,255,255,0.02)',
                        borderColor: active ? COLORS.mint : 'rgba(249,235,209,0.1)',
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <Car size={18} style={{ color: COLORS.mint }} />
                        <span className="text-xs font-semibold" style={{ color: COLORS.mint }}>
                          {v.id !== 'none' ? 'Price on Chat / Call' : 'Optional'}
                        </span>
                      </div>
                      <div className="mt-3 text-sm font-semibold">{v.label}</div>
                      <div className="text-xs" style={{ color: 'rgba(249,235,209,0.58)' }}>
                        Capacity: {v.seats}
                      </div>
                    </motion.button>
                  )
                })}
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-xs font-medium" style={{ color: 'rgba(249,235,209,0.72)' }}>
                  Special Requests / Hotel Preference (Optional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g. Need GoPro footage, morning flight slot, or vegetarian meals..."
                  className="w-full rounded-2xl border bg-[#080D12] p-4 text-sm outline-none focus:border-[#70C7AB]"
                  style={{ borderColor: 'rgba(249,235,209,0.14)', color: COLORS.cream }}
                />
              </div>
            </FadeInUp>
          </div>

          {/* Right Live Summary */}
          <div className="lg:col-span-5">
            <FadeInUp
              delay={0.12}
              className="sticky top-28 rounded-3xl border p-6 sm:p-8"
              style={{
                background: 'linear-gradient(160deg, #0C141B 0%, #080D12 100%)',
                borderColor: 'rgba(112,199,171,0.35)',
              }}
            >
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
                Live Trip Summary
              </span>
              <h3 className="mt-2 text-2xl font-bold">Your Custom Package</h3>

              <div className="mt-6 space-y-3 border-y py-5 text-sm" style={{ borderColor: 'rgba(249,235,209,0.1)' }}>
                <div className="flex justify-between">
                  <span style={{ color: 'rgba(249,235,209,0.65)' }}>Travelers &amp; Duration</span>
                  <span className="font-semibold">{travelers} Guests • {days} Days</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'rgba(249,235,209,0.65)' }}>Pickup Point</span>
                  <span className="font-semibold">{pickup}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'rgba(249,235,209,0.65)' }}>Taxi Vehicle</span>
                  <span className="font-semibold">{selectedVehicle.label}</span>
                </div>
                <div>
                  <span style={{ color: 'rgba(249,235,209,0.65)' }}>Selected Experiences:</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedActivities.length > 0 ? (
                      selectedActivities.map((id) => {
                        const act = ACTIVITIES.find((a) => a.id === id)
                        return (
                          <span
                            key={id}
                            className="rounded-full px-3 py-1 text-xs font-medium"
                            style={{ backgroundColor: 'rgba(112,199,171,0.14)', color: COLORS.mint }}
                          >
                            {act?.label}
                          </span>
                        )
                      })
                    ) : (
                      <span className="text-xs" style={{ color: 'rgba(249,235,209,0.5)' }}>None selected</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-baseline justify-between">
                <span className="text-sm" style={{ color: 'rgba(249,235,209,0.7)' }}>Pricing</span>
                <span
                  className="text-lg font-extrabold"
                  style={{ color: COLORS.mint }}
                >
                  Chat / Call Only
                </span>
              </div>
              <p className="mt-1 text-[11px]" style={{ color: 'rgba(249,235,209,0.5)' }}>
                *All prices are shared directly on WhatsApp chat or phone call based on your dates &amp; group size.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={getWhatsAppUrl(whatsappSummary)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                  style={{ background: `linear-gradient(120deg, ${COLORS.red}, ${COLORS.redDark})`, textDecoration: 'none' }}
                >
                  <MessageCircle size={17} /> Get Price on WhatsApp
                </a>

                <a
                  href={`tel:${PHONE_TEL}`}
                  className="flex items-center justify-center gap-2 rounded-2xl border py-3.5 text-sm font-semibold transition-colors hover:bg-[#70C7AB]/15"
                  style={{ borderColor: 'rgba(112,199,171,0.45)', color: COLORS.mint, textDecoration: 'none' }}
                >
                  <Phone size={16} /> Call for Price
                </a>

                <button
                  type="button"
                  onClick={() => setSubmitted(true)}
                  className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border py-3 text-xs font-semibold transition-colors hover:bg-white/5"
                  style={{ borderColor: 'rgba(249,235,209,0.18)', color: COLORS.cream }}
                >
                  Save &amp; Request Callback <ArrowRight size={15} />
                </button>
              </div>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 rounded-2xl border p-4 text-xs"
                  style={{ backgroundColor: 'rgba(112,199,171,0.12)', borderColor: COLORS.mint, color: COLORS.cream }}
                >
                  Trip plan saved! Click <strong>Send Plan on WhatsApp</strong> above for instant slot confirmation from our Bir Billing desk.
                </motion.div>
              )}
            </FadeInUp>
          </div>
        </div>
      </section>
    </div>
  )
}
