import { useEffect } from "react";
import { Phone, MessageCircle, MapPin, Clock, Car, Users, ShieldCheck, ChevronRight, Plane } from "lucide-react";
import MoreRoutes from "../components/MoreRoutes";
import { applySeoMeta } from "../utils/seo";

// ============================================================
// GOGO Tour and Travel — Route Page (SEO + GEO Advance)
// Route: Kangra Airport (Gaggal) to Bir Billing Taxi
// React + Tailwind. Antigravity me ye file src/pages/ me rakho.
// ============================================================

const PHONE = "+91 82788 86495";
const PHONE_LINK = "tel:+918278886495";
const WHATSAPP_LINK =
  "https://wa.me/918278886495?text=Hi%20GOGO%2C%20mujhe%20Kangra%20Airport%20se%20Bir%20Billing%20taxi%20book%20karni%20hai";

const cars = [
  { name: "Swift Dzire", type: "Comfort Sedan", seats: "4 Seater", price: "Rate on Chat / Call", best: "Couples, Solo & Airport Transfers" },
  { name: "Maruti Alto", type: "Budget Hills", seats: "4 Seater", price: "Rate on Chat / Call", best: "Budget Trips & Narrow Mountain Roads" },
  { name: "Maruti Eeco", type: "Family & Group", seats: "7 Seater", price: "Rate on Chat / Call", best: "Families, Trekking Groups & Paragliding Pilots" },
];

const faqs = [
  {
    q: "Kangra Airport se Bir Billing taxi me kitna time lagta hai?",
    a: "Kangra Airport (Gaggal) se Bir Billing lagbhag 65-70 km hai aur taxi se karib 2 se 2.5 ghante lagte hain. Rasta Dharamshala aur Palampur ke chai bagano se hote hue jata hai.",
  },
  {
    q: "Kangra Airport to Bir Billing taxi ka kiraya kitna hai?",
    a: "Gogo Tour and Travel me Swift Dzire, Maruti Alto aur 7-seater Maruti Eeco uplabdh hai. Airport pickup ke exact fare chat ya call par bataye jate hain — call/WhatsApp karein: +91 82788 86495.",
  },
  {
    q: "Flight late ho jaye to driver wait karega?",
    a: "Haan, booking ke time apni flight number bata dein. Gogo ka driver flight timing track karke airport par time par milega, late flight par bhi wait karega.",
  },
  {
    q: "Airport pickup booking kaise karein?",
    a: "Call ya WhatsApp karein +91 82788 86495 par, flight date aur time bata dein. Driver aapke naam ke saath arrival gate par milega. 24/7 local Bir support uplabdh hai.",
  },
  {
    q: "Kya Bir Billing se Kangra Airport drop bhi milta hai?",
    a: "Haan, Bir Billing se Kangra Airport drop bhi uplabdh hai. Flight se 4 ghante pehle nikalna sahi rehta hai taaki check-in aaram se ho jaye.",
  },
];

export default function KangraAirportToBir() {
  useEffect(() => {
    return applySeoMeta({
      title: "Kangra Airport to Bir Billing Taxi | GOGO Tour and Travel",
      description:
        "Kangra Airport (Gaggal) se Bir Billing taxi book karein. 65-70 km, 2-2.5 ghante. Swift Dzire, Alto aur 7-seater Eeco flight tracking ke saath. Airport pickup & rate ke liye call/WhatsApp: +91 82788 86495.",
      path: "/taxi/kangra-airport-to-bir-billing",
      breadcrumbName: "Kangra Airport to Bir Billing Taxi",
      schemas: [
        {
          "@type": "TaxiService",
          name: "Gogo Tour and Travel",
          url: "https://gogotourtravles.com/",
          telephone: "+91 82788 86495",
          areaServed: ["Kangra Airport", "Bir Billing", "Dharamshala", "McLeodganj", "Palampur", "Baijnath"],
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
            <Plane size={16} /> KANGRA AIRPORT → BIR BILLING TAXI
          </p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
            Kangra Airport to Bir Billing <span className="text-[#70C7AB]">Taxi</span>
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">
            Kangra Airport (Gaggal) se Bir Billing lagbhag <strong className="text-white">65–70 km</strong> hai aur
            taxi se karib <strong className="text-white">2 se 2.5 ghante</strong> lagte hain. Gogo Tour and Travel ka
            driver aapki flight track karke arrival gate par milega — Swift Dzire, Maruti Alto aur 7-seater Eeco ke
            saath. Booking ke liye call karein <strong className="text-white">{PHONE}</strong>.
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
              { icon: MapPin, label: "Distance", value: "65 – 70 km" },
              { icon: Clock, label: "Time", value: "2 – 2.5 ghante" },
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
          <h2 className="text-3xl font-extrabold text-white">Airport se Bir Billing ka Safar</h2>
          <p>
            Delhi se Kangra Airport ki flight lagbhag dedh ghante ki hoti hai. Airport se taxi Dharamshala aur Palampur
            ke chai bagano se hote hue Baijnath, phir Bir Chowgan pahunchti hai. Raste me chai-nashta ya Baijnath Shiv
            Mandir darshan ke liye rukna ho to driver ko pehle bata dein.
          </p>
          <p>
            Bir pahunchkar paragliding, trekking aur camping ki booking bhi Gogo se ho jayegi — ek hi number par poori
            trip set. Wapsi me airport drop ke liye flight se 4 ghante pehle nikalna sahi rehta hai.
          </p>
          <div className="flex items-start gap-3 rounded-2xl border border-[#70C7AB]/30 bg-[#70C7AB]/10 p-5">
            <ShieldCheck className="mt-1 shrink-0 text-[#70C7AB]" />
            <p>
              <strong className="text-white">Gogo kyun?</strong> Flight tracking ke saath on-time pickup, no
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
          <h2 className="text-3xl font-extrabold text-white">Flight Book Ho Gayi? Taxi Bhi Book Kar Lo</h2>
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
      <MoreRoutes currentPath="/taxi/kangra-airport-to-bir-billing" />
    </main>
  );
}
