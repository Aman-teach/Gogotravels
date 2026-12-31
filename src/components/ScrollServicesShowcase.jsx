import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'

export default function ScrollServicesShowcase({ services }) {
  const [selected, setSelected] = useState(0)
  const [paused, setPaused] = useState(false)
  const service = services[selected]

  useEffect(() => {
    if (paused || services.length <= 1) return
    const timer = setInterval(() => {
      setSelected((prev) => (prev + 1) % services.length)
    }, 2000)
    return () => clearInterval(timer)
  }, [selected, paused, services.length])

  return (
    <section
      aria-labelledby="experiences-title"
      className="mx-auto max-w-7xl px-5 pb-6 pt-20 sm:px-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <h2 id="experiences-title" className="text-3xl sm:text-5xl">Explore Bir Billing</h2>
      <div role="group" aria-label="Choose an experience" className="my-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {services.map(({ icon: Icon, tag, to }, index) => (
          <button key={to} type="button" aria-pressed={selected === index} aria-controls="experience-detail"
            onClick={() => setSelected(index)}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-2 text-sm transition-colors hover:bg-white/10 aria-pressed:border-[#90d2ba] aria-pressed:bg-[#90d2ba] aria-pressed:text-[#08271e] sm:px-6">
            <Icon size={18} aria-hidden="true" /> {tag}
          </button>
        ))}
      </div>
      <article id="experience-detail" aria-live="polite" aria-atomic="true"
        className="grid overflow-hidden rounded-xl bg-[#12241f] lg:grid-cols-[1.15fr_1fr]">
        <img src={service.image} alt={service.title + ' in Bir Billing'} loading="lazy"
          className={'h-56 w-full object-cover sm:h-80 lg:h-full lg:max-h-[510px] ' + service.imagePos} />
        <div className="flex flex-col items-start justify-center gap-5 px-6 py-8 sm:p-12">
          <h3 className="text-3xl leading-tight sm:text-4xl">{service.title}</h3>
          <p className="leading-relaxed text-[#d2ddd8]">{service.desc}</p>
          <ul className="grid gap-3 text-sm">
            {service.highlights.map(item => (
              <li key={item} className="flex items-center gap-3">
                <Check size={17} color="#90d2ba" aria-hidden="true" />{item}
              </li>
            ))}
          </ul>
          <Link to={service.to} className="mt-2 inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-[#90d2ba] px-6 transition-colors hover:bg-[#ace3cf]" style={{ color: '#08271e' }}>
            {service.action} <ArrowUpRight size={18} />
          </Link>
        </div>
      </article>
    </section>
  )
}
