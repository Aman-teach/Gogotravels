import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, MessageCircle, ArrowUpRight, Compass } from 'lucide-react'
import { COLORS, CONTACT_EMAIL, PHONE_DISPLAY, PHONE_TEL, getWhatsAppUrl } from '../data/gogoData'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: '#060A0E',
        borderColor: 'rgba(112,199,171,0.18)',
        color: COLORS.cream,
      }}
    >
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <Link to="/" className="inline-flex items-center">
              <img src="/GoGo-transparent.png" alt="GOGO Tour & Travel" className="h-14 w-auto object-contain" />
            </Link>
            <p className="mt-4 max-w-sm text-xs leading-relaxed sm:text-sm" style={{ color: 'rgba(249,235,209,0.65)' }}>
              Bir Billing’s trusted local travel desk for hill taxis, tandem paragliding, guided Dhauladhar treks,
              and starlit mountain camping.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={getWhatsAppUrl('Hi GOGO Tour & Travel!')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2.5 text-xs font-bold tracking-wide transition-opacity duration-150 hover:opacity-90"
                style={{
                  backgroundColor: '#25D366',
                  color: '#060A0E',
                  textDecoration: 'none',
                }}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current" aria-hidden="true">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.46 18.31h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.89 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                </svg>
                <span>WhatsApp Desk</span>
              </a>
              <Link
                to="/plan-trip"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border px-4 py-2.5 text-xs font-bold tracking-wide transition-colors duration-150 hover:bg-[#1a2936]"
                style={{
                  backgroundColor: COLORS.surfaceAlt,
                  borderColor: 'rgba(249,235,209,0.22)',
                  color: COLORS.cream,
                  textDecoration: 'none',
                }}
              >
                <Compass size={15} strokeWidth={2} className="shrink-0" style={{ color: COLORS.mint }} />
                <span>Plan Trip</span>
                <ArrowUpRight size={13} strokeWidth={2.25} className="shrink-0" style={{ color: COLORS.mint }} />
              </Link>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm" style={{ color: 'rgba(249,235,209,0.72)' }}>
              <li><Link to="/taxi" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Tour, Travel &amp; Taxi</Link></li>
              <li><Link to="/paragliding" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Tandem Paragliding</Link></li>
              <li><Link to="/trekking" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Guided Trekking</Link></li>
              <li><Link to="/camping" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Mountain Camping</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
              Popular Routes
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm" style={{ color: 'rgba(249,235,209,0.72)' }}>
              <li><Link to="/taxi/bir-billing-to-dharamshala" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Bir to Dharamshala Taxi</Link></li>
              <li><Link to="/taxi/kangra-airport-to-bir-billing" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Kangra Airport Taxi</Link></li>
              <li><Link to="/taxi/delhi-to-bir-billing" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Delhi to Bir Billing Taxi</Link></li>
              <li><Link to="/taxi/bir-billing-kaise-pahunche" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Bir Billing Kaise Pahunche</Link></li>
              <li><Link to="/paragliding/bir-billing-price" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Paragliding Bir Billing</Link></li>
              <li><Link to="/taxi/budget-bir-billing-trip" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Low Budget Bir Trip</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm" style={{ color: 'rgba(249,235,209,0.72)' }}>
              <li><Link to="/" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Home</Link></li>
              <li><Link to="/gallery" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Gallery</Link></li>
              <li><Link to="/plan-trip" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Plan Trip</Link></li>
              <li><Link to="/faq" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest" style={{ color: COLORS.mint }}>
              Reach Us
            </h4>
            <ul className="mt-4 space-y-3 text-xs sm:text-sm" style={{ color: 'rgba(249,235,209,0.72)' }}>
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: COLORS.mint }} />
                <span>Near Landing Site, Bir Chowgan, Distt. Kangra, HP 176077</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="shrink-0" style={{ color: COLORS.mint }} />
                <a href={`tel:${PHONE_TEL}`} className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>{PHONE_DISPLAY}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="shrink-0" style={{ color: COLORS.mint }} />
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>{CONTACT_EMAIL}</a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 flex flex-col items-center justify-between gap-3 border-t pt-6 text-xs sm:flex-row"
          style={{ borderColor: 'rgba(249,235,209,0.08)', color: 'rgba(249,235,209,0.5)' }}
        >
          <span>© {CURRENT_YEAR} GOGO Tour &amp; Travel. All rights reserved.</span>
          <span>Bir Billing, Himachal Pradesh</span>
        </div>
      </div>
    </footer>
  )
}
