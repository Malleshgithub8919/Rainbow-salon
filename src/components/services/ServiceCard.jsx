import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { formatServicePrice } from '../../data/services'

export default function ServiceCard({ audience, item, isClone = false }) {
  const { category, description, service } = item
  const memberPrice = service.memberPrice === null
    ? 'Regular Only'
    : formatServicePrice(service, 'member')

  return <article
    className="home-premium-service-card"
    role="group"
    aria-roledescription="slide"
    aria-label={`${category}: ${service.name}`}
    aria-hidden={isClone || undefined}
  >
    <div className="home-premium-service-icon" aria-hidden="true"><Sparkles size={19} /></div>
    <span className="home-premium-service-category">{category}</span>
    <h3>{service.name}</h3>
    <p>{description}</p>
    <div className="home-premium-service-prices">
      <div>
        <span>Regular Price</span>
        <strong>{formatServicePrice(service, 'regular')}</strong>
      </div>
      <div>
        <span>Member Price</span>
        <strong>{memberPrice}</strong>
      </div>
    </div>
    <Link
      className="home-premium-service-link"
      to={`/booking?category=${audience}&service=${encodeURIComponent(service.id)}`}
      tabIndex={isClone ? -1 : undefined}
    >
      Explore service <ArrowRight size={16} aria-hidden="true" />
    </Link>
  </article>
}
