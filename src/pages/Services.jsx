import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { formatServicePrice, serviceCategories } from '../data/services'
import gentsServicesPoster from '../assets/gents-services-poster.webp'
import womensServicesPoster from '../assets/women-services-poster.webp'
import storefrontCloseup from '../assets/services-banner/services-storefront-closeup.webp'
import storefrontWide from '../assets/services-banner/services-storefront-wide.webp'

const serviceBannerSlides = [
  { src: gentsServicesPoster, alt: 'Rainbow Gents Salon service menu and prices' },
  { src: womensServicesPoster, alt: 'Rainbow Women’s Salon service menu and prices' },
  { src: storefrontCloseup, alt: 'Rainbow Luxury Unisex Salon & Spa storefront at night' },
  { src: storefrontWide, alt: 'Full exterior view of Rainbow Luxury Unisex Salon & Spa' },
]

function ServicesBannerCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setReducedMotion(preference.matches)
    preference.addEventListener('change', updatePreference)
    return () => preference.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    if (paused || reducedMotion) return undefined
    const intervalId = window.setInterval(() => {
      setActiveIndex(index => (index + 1) % serviceBannerSlides.length)
    }, 1800)
    return () => window.clearInterval(intervalId)
  }, [paused, reducedMotion])

  return <div
    className="services-banner-carousel"
    role="region"
    aria-roledescription="carousel"
    aria-label="Rainbow salon service and storefront photos"
    onMouseEnter={() => setPaused(true)}
    onMouseLeave={() => setPaused(false)}
    onFocus={() => setPaused(true)}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
    }}
  >
    <div className="services-banner-track">
      {serviceBannerSlides.map((slide, index) => <div
        className={`services-banner-slide${index === activeIndex ? ' active' : ''}`}
        key={slide.src}
        aria-hidden={index !== activeIndex}
      >
        <img src={slide.src} alt={slide.alt} loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'auto'} decoding="async" draggable="false" />
      </div>)}
    </div>
    <div className="services-banner-controls" role="group" aria-label="Choose a service banner photo">
      {serviceBannerSlides.map((slide, index) => <button
        key={slide.src}
        type="button"
        aria-label={`Show banner photo ${index + 1} of ${serviceBannerSlides.length}`}
        aria-pressed={index === activeIndex}
        onClick={() => setActiveIndex(index)}
      />)}
    </div>
  </div>
}

export default function Services() {
  const [searchParams] = useSearchParams()
  const [category, setCategory] = useState(() => searchParams.get('category') === 'gents' ? 'gents' : 'women')
  const services = serviceCategories[category]
  const groups = [...new Set(services.map(service => service.category))]

  return <>
    <section className="page-hero services-page-hero">
      <div className="container services-page-hero-grid">
        <div className="services-page-hero-copy">
          <span className="eyebrow">Service menu</span>
          <h1>Find your perfect <em>ritual.</em></h1>
          <p>Browse our women’s and gents’ services, compare regular and member prices, and find the care that feels right for you.</p>
        </div>
        <ServicesBannerCarousel />
      </div>
    </section>
    <section className="section"><div className="container">
      <div className="tabs" role="tablist" aria-label="Service categories">
        <button role="tab" aria-selected={category === 'women'} className={category === 'women' ? 'active' : ''} onClick={() => setCategory('women')}>Women</button>
        <button role="tab" aria-selected={category === 'gents'} className={category === 'gents' ? 'active' : ''} onClick={() => setCategory('gents')}>Gents</button>
      </div>
      <div className="service-category-grid">
        {groups.map((group, index) => <section className="service-category" key={group}>
          <div className="service-category-heading"><span>{String(index + 1).padStart(2, '0')}</span><h2>{group}</h2></div>
          <div className="service-price-heading"><span>Service</span><span>Regular</span><span>Member</span><span className="sr-only">Booking</span></div>
          <ul className="service-list">
            {services.filter(service => service.category === group).map(service => <li className="service-row" key={service.id}>
              <span className="service-name">{service.name}</span>
              <span className="service-rate">{formatServicePrice(service, 'regular')}</span>
              <span className={service.memberPrice === null ? 'service-rate regular-only' : 'service-rate'}>
                {service.memberPrice === null ? 'Regular only' : formatServicePrice(service, 'member')}
              </span>
              <Link className="service-book-link" to={`/booking?category=${category}&service=${service.id}`} aria-label={`Request ${service.name}`}><ArrowRight size={17}/></Link>
            </li>)}
          </ul>
        </section>)}
      </div>
      <p className="pricing-note">Member rates are shown where provided; makeup and mehandi are regular-price services. Appointment periods are preferences and are manually confirmed by the salon.</p>
    </div></section>
  </>
}
