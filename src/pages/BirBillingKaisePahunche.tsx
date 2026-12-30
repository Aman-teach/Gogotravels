import { useEffect } from "react";
import { Phone, MessageCircle, MapPin, Clock, Car, Users, ShieldCheck, ChevronRight } from "lucide-react";
import MoreRoutes from "../components/MoreRoutes";
import { applySeoMeta } from "../utils/seo";

// ============================================================
// GOGO Tour and Travel — Route Page (SEO + GEO Advance)
// Hindi Guide: Bir Billing Kaise Pahunche (SEO + GEO)
// React + Tailwind. Antigravity me ye file src/pages/ me rakho.
// ============================================================

const PHONE = "+91 82788 86495";
const PHONE_LINK = "tel:+918278886495";
const WHATSAPP_LINK =
  "https://wa.me/918278886495?text=Hi%20GOGO%2C%20mujhe%20Bir%20Billing%20trip%20ki%20booking%20karni%20hai";

const cars = [
  { name: "Swift Dzire", type: "Comfort Sedan", seats: "4 Seater", price: "Rate on Chat / Call", best: "Couples, Solo & Airport Transfers" },
  { name: "Maruti Alto", type: "Budget Hills", seats: "4 Seater", price: "Rate on Chat / Call", best: "Budget Trips & Narrow Mountain Roads" },
  { name: "Maruti Eeco", type: "Family & Group", seats: "7 Seater", price: "Rate on Chat / Call", best: "Families, Trekking Groups & Paragliding Pilots" },
];

const faqs = [
  {
    q: "Bir Billing kaise pahunche?",
    a: "Bir Billing pahunchne ke 3 tareeke hain: Delhi se raat ki Volvo bus (11-13 ghante), Delhi se Kangra Airport flight phir 65-70 km taxi (2-2.5 ghante), ya Delhi se seedhi taxi (500-520 km, 11-13 ghante). Gogo Tour and Travel ki taxi booking aur rate ke liye call ya WhatsApp karein: +91 82788 86495.",
  },
  {
    q: "Bir Billing jaane ka best time kya hai?",
    a: "October-November sabse best hai, phir March-May. 15 July se 15 September tak baarish ki wajah se paragliding band rehti hai.",
  },
  {
    q: "Bir Billing me paragliding ki booking aur rate kaise pata karein?",
    a: "15-20 minute ki tandem paragliding flight ke exact rate aur slot availability ke liye Gogo Tour and Travel ko call ya WhatsApp karein: +91 82788 86495.",
  },
  {
    q: "Bir Billing me ghumne ki jagah kaun si hain?",
    a: "Billing paragliding takeoff, Bir landing site, Tibetan monasteries, Baijnath Shiv Mandir, Palampur tea gardens, Rajgundha trek aur local cafes Bir Billing ki khaas jagah hain.",
  },
  {
    q: "Bir Billing me taxi kaise book karein?",
    a: "Call ya WhatsApp karein +91 82788 86495 par. Swift Dzire, Maruti Alto aur 7-seater Maruti Eeco local hill driver ke saath uplabdh hai — rate direct chat ya call par bataya jayega.",
  },
];

export default function BirBillingKaisePahunche() {
  useEffect(() => {
    return applySeoMeta({
      title: "Bir Billing Kaise Pahunche | GOGO Tour and Travel",
      description:
        "Bir Billing kaise pahunche: Delhi se Volvo bus 11-13 ghante, Kangra Airport flight + 65-70 km taxi, ya seedhi taxi 500-520 km. Best time Oct-Nov. Taxi booking & rate ke liye call/WhatsApp: +91 82788 86495.",
      path: "/taxi/bir-billing-kaise-pahunche",
      breadcrumbName: "Bir Billing Kaise Pahunche",
      schemas: [
        {
          "@type": "TaxiService",
          name: "Gogo Tour and Travel",
          url: "https://gogotourtravles.com/",
          telephone: "+91 82788 86495",
          areaServed: ["Bir Billing", "Delhi", "Dharamshala", "Kangra Airport", "Palampur", "Baijnath"],
          address: {
            "@type": "PostalAddress",
            streetAddress: "Near Landing Site, Bir Chowgan",
            addressLocality: "Bir",
            addressRegion: "Himachal Pradesh",
            postalCode: "176077",
            addressCountry: "IN",
          },
        },
        {
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ],
    });
  }, []);

  return (
    <main className="min-h-screen bg-[#0A0F14] font-[Poppins] text-[#F9EBD1]">
      <section className="relative overflow-hidden px-5 pt-28 pb-14 sm:px-10">
        <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#70C7AB]/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#EF1E24]/15 blur-3xl" />
        <div className="relative mx-auto max-w-5xl">
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold tracking-widest text-[#70C7AB]">
            <MapPin size={16} /> BIR BILLING GUIDE • HINDI ME
          </p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
            Bir Billing Kaise Pahunche <span className="text-[#70C7AB]">Taxi</span>
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">
            Bir Billing pahunchne ke <strong className="text-white">3 tareeke</strong> hain — Delhi se raat ki Volvo
            bus, Kangra Airport ki flight ke baad taxi, ya Delhi se seedhi taxi. Sabse aaramdayak hai apni taxi:
            ghar se pickup, raste me break, seedha Bir Chowgan drop. Gogo Tour and Travel ki booking ke liye call
            karein <strong className="text-white">{PHONE}</strong>.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PHONE_LINK} className="flex items-center gap-2 rounded-full bg-[#EF1E24] px-6 py-3 font-bold text-white shadow-lg shadow-red-900/40 transition hover:scale-[1.03]">
              <Phone size={18} /> Call for Booking
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-[#0A0F14] shadow-lg transition hover:scale-[1.03]">
              <MessageCircle size={18} /> WhatsApp Booking
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: MapPin, label: "Delhi se", value: "500 – 520 km" },
              { icon: Clock, label: "Best Time", value: "Oct – Nov" },
              { icon: Car, label: "Cars", value: "Dzire / Alto / Eeco" },
              { icon: Users, label: "Seats", value: "4 – 7 Seater" },
            ].map((f) => (
              <div key={f.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <f.icon className="mb-2 text-[#70C7AB]" size={20} />
                <p className="text-xs uppercase tracking-wider text-white/60">{f.label}</p>
                <p className="font-bold text-white">{f.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-extrabold">Apni Car Chunein</h2>
          <p className="mt-2 text-white/70">Teeno car local hill driver ke saath, saaf-suthri aur pahad-ready.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {cars.map((car) => (
              <article key={car.name} className="group rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-[#70C7AB]/50">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#70C7AB]">{car.type} • {car.seats}</p>
                <h3 className="mt-2 text-2xl font-bold text-white">{car.name}</h3>
                <p className="mt-1 text-sm text-white/70">{car.best}</p>
                <p className="mt-4 text-sm font-semibold text-[#70C7AB]">{car.price}</p>
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="mt-5 flex items-center justify-center gap-1 rounded-full bg-[#70C7AB] px-5 py-2.5 font-bold text-[#0A0F14] transition group-hover:bg-[#8fd8bf]">
                  Book {car.name} <ChevronRight size={16} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-10">
        <div className="mx-auto max-w-5xl space-y-6 leading-relaxed text-white/85">
          <h2 className="text-3xl font-extrabold text-white">Teen Tareeke, Ek Manzil — Bir Billing</h2>
          <p>
            1) Bus: Delhi ISBT Kashmere Gate ya Majnu Ka Tila se raat ki Volvo, 11-13 ghante, subah Bir ya Baijnath.
            2) Flight: Delhi se Kangra Airport (Gaggal) dedh ghante ki flight, phir 65-70 km taxi, 2-2.5 ghante.
            3) Taxi: Delhi se seedhi cab 500-520 km, 11-13 ghante, ghar se pickup aur raste me apni marzi ke break.
          </p>
          <p>
            Bir pahunchkar paragliding, trekking, camping aur local sightseeing ki booking bhi Gogo se ho jayegi — ek hi
            number par poori trip set. October-November best season hai, 15 July se 15 September paragliding band
            rehti hai.
          </p>
          <div className="flex items-start gap-3 rounded-2xl border border-[#70C7AB]/30 bg-[#70C7AB]/10 p-5">
            <ShieldCheck className="mt-1 shrink-0 text-[#70C7AB]" />
            <p>
              <strong className="text-white">Gogo kyun?</strong> Local Bir team, experienced hill driver, no
              middleman, no hidden charges. Local Bir Billing team, 24/7 support.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-extrabold">Aksar Puche Jane Wale Sawal</h2>
          <div className="mt-8 space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-white/10 bg-white/5 p-5 open:border-[#70C7AB]/40">
                <summary className="cursor-pointer font-bold text-white">{f.q}</summary>
                <p className="mt-3 leading-relaxed text-white/80">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 pt-6 sm:px-10">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-[#123B2F] to-[#0A0F14] p-8 text-center ring-1 ring-[#70C7AB]/30">
          <h2 className="text-3xl font-extrabold text-white">Bir Billing Trip Plan Karein? Humse Baat Karein</h2>
          <p className="mt-2 text-white/75">Near Landing Site, Bir Chowgan, Distt. Kangra, HP 176077</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={PHONE_LINK} className="flex items-center gap-2 rounded-full bg-[#EF1E24] px-7 py-3 font-bold text-white transition hover:scale-[1.03]">
              <Phone size={18} /> {PHONE}
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3 font-bold text-[#0A0F14] transition hover:scale-[1.03]">
              <MessageCircle size={18} /> WhatsApp Karein
            </a>
          </div>
        </div>
      </section>
      <MoreRoutes currentPath="/taxi/bir-billing-kaise-pahunche" />
    </main>
  );
}
