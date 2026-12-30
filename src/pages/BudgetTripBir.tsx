import { useEffect } from "react";
import { Phone, MessageCircle, MapPin, Clock, Car, Users, ShieldCheck, ChevronRight, Wallet } from "lucide-react";
import MoreRoutes from "../components/MoreRoutes";
import { applySeoMeta } from "../utils/seo";

const PHONE = "+91 82788 86495";
const PHONE_LINK = "tel:+918278886495";
const WHATSAPP_LINK =
  "https://wa.me/918278886495?text=Hi%20GOGO%2C%20mujhe%20low%20budget%20Bir%20Billing%20trip%20plan%20karni%20hai";

const cars = [
  { name: "Maruti Alto", type: "Best for Low Budget", seats: "4 Seater", price: "Rate on Chat / Call", best: "Solo, Couples & Pocket-Friendly Mountain Trips" },
  { name: "Swift Dzire", type: "Comfort Sedan", seats: "4 Seater", price: "Rate on Chat / Call", best: "Small Friends Group & Airport Transfers" },
  { name: "Maruti Eeco", type: "Group Saver", seats: "7 Seater", price: "Rate on Chat / Call", best: "College Groups & Families (Per-Head Best Value)" },
];

const faqs = [
  {
    q: "Low budget me Bir Billing trip kaise plan karein?",
    a: "Low budget Bir Billing trip ke liye Maruti Alto ya group me 7-seater Maruti Eeco taxi best rehti hai, saath me Rajgundha/Billing sunset camp stay aur morning tandem paragliding slot. Custom low-budget package ke liye call ya WhatsApp karein: +91 82788 86495.",
  },
  {
    q: "Students aur solo travelers ke liye budget cab option hai?",
    a: "Haan, solo aur couples ke liye Maruti Alto sabse pocket-friendly hill cab hai, aur 5-7 doston ke group ke liye Maruti Eeco per-person sabse sasti padti hai.",
  },
  {
    q: "Budget trip me kya-kya cover ho sakta hai?",
    a: "Aapke budget ke hisaab se local pickup/drop, Billing takeoff transfer, tandem paragliding, Gunehar waterfall trek aur bonfire camping + meals ek hi package me set ho sakte hain.",
  },
  {
    q: "Delhi se low budget me Bir Billing kaise pahunche?",
    a: "Delhi ISBT / Majnu Ka Tila se overnight Volvo bus lekar Bir ya Baijnath utrein, aur wahan se Gogo ki local pickup cab lein. Group me hain to Delhi se seedhi 7-seater Eeco bhi budget-friendly rehti hai.",
  },
  {
    q: "Low budget Bir Billing package ka exact rate kaise milega?",
    a: "Dates, travelers ki sankhya aur activities ke hisaab se best budget rate hum direct WhatsApp chat ya call par share karte hain: +91 82788 86495.",
  },
];

export default function BudgetTripBir() {
  useEffect(() => {
    return applySeoMeta({
      title: "Low Budget Bir Billing Trip & Taxi | GOGO Tour and Travel",
      description:
        "Low budget Bir Billing trip plan karein — pocket-friendly Maruti Alto & group Eeco taxi, budget camping, trekking aur tandem paragliding. Best deal ke liye call/WhatsApp: +91 82788 86495.",
      path: "/taxi/budget-bir-billing-trip",
      breadcrumbName: "Low Budget Bir Billing Trip",
      schemas: [
        {
          "@type": "TaxiService",
          name: "Gogo Tour and Travel",
          url: "https://gogotourtravles.com/",
          telephone: "+91 82788 86495",
          areaServed: ["Bir Billing", "Baijnath", "Palampur", "Dharamshala", "Rajgundha", "Kangra Airport"],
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
            <Wallet size={16} /> LOW BUDGET BIR BILLING TRIP &amp; TAXI
          </p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
            Low Budget Bir Billing <span className="text-[#70C7AB]">Trip</span>
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">
            Kam budget me <strong className="text-white">Bir Billing ghumna</strong> ab aasan hai — solo travelers,
            students aur friends group ke liye pocket-friendly <strong className="text-white">Maruti Alto</strong> aur{" "}
            <strong className="text-white">7-seater Maruti Eeco</strong> taxi, bonfire camping aur paragliding slots.
            Apne budget ke hisaab se best deal ke liye call ya WhatsApp karein{" "}
            <strong className="text-white">{PHONE}</strong>.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PHONE_LINK} className="flex items-center gap-2 rounded-full bg-[#EF1E24] px-6 py-3 font-bold text-white shadow-lg shadow-red-900/40 transition hover:scale-[1.03]">
              <Phone size={18} /> Call for Budget Quote
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-[#0A0F14] shadow-lg transition hover:scale-[1.03]">
              <MessageCircle size={18} /> WhatsApp Budget Plan
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: Car, label: "Budget Cab", value: "Maruti Alto / Eeco" },
              { icon: Clock, label: "Ideal Trip", value: "2 – 3 Days" },
              { icon: MapPin, label: "Best Spots", value: "Bir, Billing & Waterfall" },
              { icon: Users, label: "Best For", value: "Solo, Students & Groups" },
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
          <h2 className="text-3xl font-extrabold">Budget Friendly Cars</h2>
          <p className="mt-2 text-white/70">Local Bir Billing drivers, zero middleman, direct chat/call rate.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {cars.map((car) => (
              <article key={car.name} className="group rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-[#70C7AB]/50">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#70C7AB]">{car.type} • {car.seats}</p>
                <h3 className="mt-2 text-2xl font-bold text-white">{car.name}</h3>
                <p className="mt-1 text-sm text-white/70">{car.best}</p>
                <p className="mt-4 text-sm font-semibold text-[#70C7AB]">{car.price}</p>
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="mt-5 flex items-center justify-center gap-1 rounded-full bg-[#70C7AB] px-5 py-2.5 font-bold text-[#0A0F14] transition group-hover:bg-[#8fd8bf]">
                  Ask {car.name} Rate <ChevronRight size={16} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-10">
        <div className="mx-auto max-w-5xl space-y-6 leading-relaxed text-white/85">
          <h2 className="text-3xl font-extrabold text-white">Kam Budget Me Bir Billing Kaise Enjoy Karein?</h2>
          <p>
            1) Travel smart: Overnight bus se Bir ya Baijnath aayein aur local transfers ke liye Maruti Alto use karein.
            2) Group savings: 5–7 log saath hain to 7-seater Maruti Eeco per person sabse sasti padti hai.
            3) Combo booking: Paragliding, Gunehar Waterfall walk aur overnight bonfire camp + meals ek saath book
            karne par extra middleman margin bach jata hai.
          </p>
          <div className="flex items-start gap-3 rounded-2xl border border-[#70C7AB]/30 bg-[#70C7AB]/10 p-5">
            <ShieldCheck className="mt-1 shrink-0 text-[#70C7AB]" />
            <p>
              <strong className="text-white">Gogo kyun?</strong> Direct local Bir Billing team — koi agent commission
              nahi. Apna budget bataiye, hum best itinerary WhatsApp ya call par set kar denge.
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

      <section className="px-5 pb-16 pt-6 sm:px-10">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-[#123B2F] to-[#0A0F14] p-8 text-center ring-1 ring-[#70C7AB]/30">
          <h2 className="text-3xl font-extrabold text-white">Apna Budget Batayein, Trip Hum Set Karenge</h2>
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

      <MoreRoutes currentPath="/taxi/budget-bir-billing-trip" />
    </main>
  );
}
