import { Link } from 'react-router-dom'

export default function PageHero({ badge, title, highlight, subtitle, image, crumb, ctaLabel, ctaTo = '/contact' }) {
  return (
    <section className="guide-opening">
      <div className="guide-spread">
        <div className="guide-copy">
          <nav className="guide-crumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span>{crumb || title}</nav>
          <h1>{title} {highlight}</h1>
          <p>{subtitle}</p>
          {ctaLabel && <div className="guide-actions"><Link className="guide-button" to={ctaTo}>{ctaLabel}</Link><Link to="/plan-trip">Customize trip</Link></div>}
        </div>
        <figure className="guide-plate"><img src={image} alt="" />{badge && <figcaption>{badge}</figcaption>}</figure>
      </div>
    </section>
  )
}
