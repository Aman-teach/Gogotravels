import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'

const ALL_ROUTES = [
  { label: 'Bir Billing to Dharamshala Taxi', desc: '70 km • 2 – 2.5 ghante', to: '/taxi/bir-billing-to-dharamshala' },
  { label: 'Kangra Airport to Bir Billing Taxi', desc: 'Gaggal Airport • 65–70 km', to: '/taxi/kangra-airport-to-bir-billing' },
  { label: 'Delhi to Bir Billing Taxi', desc: '500–520 km • 11–13 ghante', to: '/taxi/delhi-to-bir-billing' },
  { label: 'Bir Billing Kaise Pahunche', desc: 'Bus, Flight & Taxi Guide', to: '/taxi/bir-billing-kaise-pahunche' },
  { label: 'Paragliding Bir Billing', desc: '2,400m Takeoff • 15–20 min', to: '/paragliding/bir-billing-price' },
  { label: 'Low Budget Bir Billing Trip', desc: 'Alto, Eeco & Budget Stays', to: '/taxi/budget-bir-billing-trip' },
]

export default function MoreRoutes({ currentPath }) {
  const others = ALL_ROUTES.filter((r) => r.to !== currentPath)

  return (
    <section className="px-5 pb-16 pt-4 sm:px-10">
      <div className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#70C7AB]">Internal Guide &amp; Routes</p>
            <h2 className="mt-1 text-2xl font-extrabold text-white">Aur Routes &amp; Guides</h2>
          </div>
          <Link
            to="/taxi"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#70C7AB] hover:underline"
          >
            All Taxi Services <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {others.map((r) => (
            <Link
              key={r.to}
              to={r.to}
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition hover:border-[#70C7AB]/45 hover:bg-[#70C7AB]/10"
              style={{ textDecoration: 'none' }}
            >
              <div className="flex items-center gap-3">
                <MapPin size={16} className="shrink-0 text-[#70C7AB]" />
                <div>
                  <div className="text-sm font-semibold text-[#F9EBD1] group-hover:text-[#70C7AB]">{r.label}</div>
                  <div className="text-xs text-white/55">{r.desc}</div>
                </div>
              </div>
              <ArrowUpRight size={15} className="shrink-0 text-[#70C7AB]" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
