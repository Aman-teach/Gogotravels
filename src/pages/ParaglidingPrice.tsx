import { useEffect } from "react";
import { Phone, MessageCircle, MapPin, Clock, Car, Users, ShieldCheck, ChevronRight } from "lucide-react";
import MoreRoutes from "../components/MoreRoutes";
import { applySeoMeta } from "../utils/seo";

// ============================================================
// GOGO Tour and Travel — Route Page (SEO + GEO Advance)
// Paragliding Bir Billing (SEO + GEO)
// React + Tailwind. Antigravity me ye file src/pages/ me rakho.
// ============================================================

const PHONE = "+91 82788 86495";
const PHONE_LINK = "tel:+918278886495";
const WHATSAPP_LINK =
  "https://wa.me/918278886495?text=Hi%20GOGO%2C%20mujhe%20Bir%20Billing%20paragliding%20book%20karni%20hai";

const cars = [
  { name: "Swift Dzire", type: "Comfort Sedan", seats: "4 Seater", price: "Rate on Chat / Call", best: "Couples, Solo & Airport Transfers" },
  { name: "Maruti Alto", type: "Budget Hills", seats: "4 Seater", price: "Rate on Chat / Call", best: "Budget Trips & Narrow Mountain Roads" },
  { name: "Maruti Eeco", type: "Family & Group", seats: "7 Seater", price: "Rate on Chat / Call", best: "Families, Trekking Groups & Paragliding Pilots" },
];

const faqs = [
  {
    q: "Bir Billing me paragliding ka price kaise pata karein?",
    a: "Bir Billing me 15-20 minute ki tandem paragliding flight, lambi thermal flight aur GoPro video package ke exact rates chat ya call par bataye jate hain. Booking aur rate ke liye Gogo Tour and Travel ko call ya WhatsApp karein: +91 82788 86495.",
  },
  {
    q: "Paragliding ke liye best time kaun sa hai?",
    a: "October-November sabse best hai, phir March-May. Subah ki flight sabse smooth hoti hai. 15 July se 15 September tak baarish ki wajah se paragliding band rehti hai.",
  },
  {
    q: "Paragliding ke liye weight limit kya hai?",
    a: "Tandem paragliding ke liye aam taur par weight 20 kg se 95 kg ke beech hona chahiye. Booking ke time apna weight bata dein, pilot usi hisaab se tayyar rahega.",
  },
  {
    q: "Takeoff point tak kaise pahunche?",
    a: "Takeoff Billing me hai, Bir se lagbhag 14 km upar. Gogo ki taxi aapko Bir se Billing takeoff tak le jayegi aur landing ke baad wapas hotel drop karegi.",
  },
  {
    q: "Paragliding booking kaise karein?",
    a: "Call ya WhatsApp karein +91 82788 86495 par, date aur time bata dein. Certified pilot ke saath slot confirm ho jayega. Weekend aur season me 1-2 din pehle booking karna sahi rehta hai.",
  },
];

export default function ParaglidingPrice() {
  useEffect(() => {
    return applySeoMeta({
      title: "Paragliding Bir Billing | GOGO Tour and Travel",
      description:
        "Bir Billing tandem paragliding booking — 15-20 minute flight, certified pilot, Billing takeoff 2,400m. Best time Oct-Nov. Booking & rate ke liye call/WhatsApp: +91 82788 86495.",
      path: "/paragliding/bir-billing-price",
      breadcrumbName: "Paragliding Bir Billing",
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
            <MapPin size={16} /> TANDEM PARAGLIDING • BIR BILLING
          </p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
            Paragliding Bir Billing <span className="text-[#70C7AB]">Booking</span>
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">
            Bir Billing me tandem paragliding{" "}
            <strong className="text-white">15–20 minute</strong> ki scenic flight ke saath hoti hai. Takeoff Asia ke
            unche Billing point (2,400m) se hota hai, certified pilot ke saath, aur landing Bir me hoti hai. Rate aur
            slot booking ke liye call ya WhatsApp karein <strong className="text-white">{PHONE}</strong>.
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
              { icon: MapPin, label: "Takeoff", value: "Billing 2,400m" },
              { icon: Clock, label: "Flight Time", value: "15 – 20 min" },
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
          <h2 className="text-3xl font-extrabold text-white">Flight Kaisi Hoti Hai?</h2>
          <p>
            Subah Bir se taxi aapko Billing takeoff tak le jati hai (lagbhag 14 km, 40 minute). Wahan certified pilot
            safety briefing deta hai, harness bandhta hai, aur aap pilot ke saath hawa me ud jate hain. Neeche Bir ki
            hari valley, monasteries aur Dhauladhar ki chotiyan dikhti hain. Landing Bir landing site par hoti hai.
          </p>
          <p>
            October-November best season hai, phir March-May. Subah ki flight sabse smooth hoti hai, sunset slot sabse
            khoobsurat. 15 July se 15 September tak baarish ki wajah se paragliding band rehti hai. Weight limit aam
            taur par 20-95 kg hai.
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
          <h2 className="text-3xl font-extrabold text-white">Apni Flight Book Karein, Aasmaan Bulata Hai</h2>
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
      <MoreRoutes currentPath="/paragliding/bir-billing-price" />
    </main>
  );
}
