import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, MapPin } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import { WhatsAppIcon } from '../components/common/BrandIcons'
import ServicesSection from '../components/services/ServicesSection'
import { galleryItems } from '../data/gallery'
import { whatsappUrl } from '../utils/whatsapp'
import storefrontTwo from '../assets/salon-storefront-2.webp'
import homeServicesBanner from '../assets/home-banner/salon-services-banner.webp'
import rainbowWideBanner from '../assets/home-banner/rainbow-wide-banner.webp'
import salonRoom from '../assets/about-salon-room.webp'
import womenServicesPoster from '../assets/women-services-poster.webp'
import womenServicesPhotos from '../assets/women-services-photos.webp'
import gentsServicesPoster from '../assets/gents-services-poster.webp'
import salonStylingChairDetail from '../assets/gallery/salon-styling-chair-detail.webp'
import salonReception from '../assets/gallery/salon-reception.webp'

const homeBannerSlides = [
  { src: rainbowWideBanner, mobileSrc: homeServicesBanner, alt: 'Rainbow Luxury Unisex Salon & Spa full-width services banner', width: 2172, height: 724, mobileWidth: 1365, mobileHeight: 768 },
  { src: homeServicesBanner, alt: 'Rainbow salon services and salon interior banner', width: 1365, height: 768, mobileWidth: 1365, mobileHeight: 768 },
]

const womenServiceSlides = [
  { src: womenServicesPhotos, alt: "Women's bridal, hair styling, facial, waxing, threading and mehandi services" },
  { src: womenServicesPoster, alt: "Women's salon service menu poster" },
]

const gentsServiceSlides = [
  { src: salonStylingChairDetail, alt: 'Gents styling chair and mirrors inside Rainbow Luxury Unisex Salon & Spa' },
  { src: salonReception, alt: 'Rainbow Luxury Unisex Salon & Spa reception with its logo' },
  { src: gentsServicesPoster, alt: 'Gents salon service menu poster' },
]

const homeGalleryItems = galleryItems.filter(item => item.showOnHome)
const mapLocationQuery = encodeURIComponent('Rainbow Luxury Unisex Salon & Spa, Aswaraopeta Road, opposite HP Petrol Bunk, Jangareddygudem, Andhra Pradesh 534447')
const mapEmbedUrl = `https://www.google.com/maps?q=${mapLocationQuery}&output=embed`
const mapDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapLocationQuery}`

function HomeBannerCarousel() {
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
      setActiveIndex(index => (index + 1) % homeBannerSlides.length)
    }, 1800)
    return () => window.clearInterval(intervalId)
  }, [paused, reducedMotion])

  const activeSlide = homeBannerSlides[activeIndex]

  return <section className="home-banner-section">
    <div
      className="home-banner-carousel"
      style={{
        '--banner-image': `url("${activeSlide.src}")`,
        '--banner-aspect-ratio': `${activeSlide.width} / ${activeSlide.height}`,
        '--banner-mobile-aspect-ratio': `${activeSlide.mobileWidth || activeSlide.width} / ${activeSlide.mobileHeight || activeSlide.height}`,
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Rainbow salon home banners"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
    >
      <div className="home-banner-slides">
        {homeBannerSlides.map((slide, index) => <picture
          className={`home-banner-slide${index === activeIndex ? ' active' : ''}`}
          key={slide.src}
          aria-hidden={index !== activeIndex}
        >
          {slide.mobileSrc && <source media="(max-width: 600px)" srcSet={slide.mobileSrc} />}
          <img
            src={slide.src}
            alt={slide.alt}
            draggable="false"
            loading={index === 0 ? 'eager' : 'lazy'}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            decoding="async"
          />
        </picture>)}
      </div>
      <div className="home-banner-controls" role="group" aria-label="Choose a home banner">
        {homeBannerSlides.map((slide, index) => <button
          key={slide.src}
          type="button"
          aria-label={`Show home banner ${index + 1} of ${homeBannerSlides.length}`}
          aria-pressed={index === activeIndex}
          onClick={() => setActiveIndex(index)}
        />)}
      </div>
    </div>
  </section>
}

function ServiceImagesCarousel({ slides, label }) {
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
      setActiveIndex(index => (index + 1) % slides.length)
    }, 1800)
    return () => window.clearInterval(intervalId)
  }, [paused, reducedMotion, slides])

  return <div
    className="home-service-category-media home-service-image-carousel"
    role="region"
    aria-roledescription="carousel"
    aria-label={`${label} photos`}
    onMouseEnter={() => setPaused(true)}
    onMouseLeave={() => setPaused(false)}
    onFocus={() => setPaused(true)}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
    }}
  >
    <div className="home-service-carousel-track" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
      {slides.map((slide, index) => <div className="home-service-carousel-slide" key={slide.src} aria-hidden={index !== activeIndex}>
        <img src={slide.src} alt={slide.alt} loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'auto'} decoding="async" />
      </div>)}
    </div>
    <div className="home-service-carousel-controls" role="group" aria-label={`Choose a ${label} image`}>
      {slides.map((slide, index) => <button
        key={slide.src}
        type="button"
        aria-label={`Show ${label} image ${index + 1} of ${slides.length}`}
        aria-pressed={index === activeIndex}
        onClick={() => setActiveIndex(index)}
      />)}
    </div>
  </div>
}

export default function Home() {
  return <>
    <HomeBannerCarousel />
    <section className="section home-video-section">
      <div className="container">
        <SectionHeading eyebrow="Inside Rainbow" title="A glimpse of the salon" />
        <div className="home-video-frame">
          <video
            className="home-video"
            controls
            playsInline
            preload="metadata"
            poster={storefrontTwo}
            aria-label="Video tour of Rainbow Luxury Unisex Salon & Spa"
          >
            <source src="/videos/salon-tour.mp4" type="video/mp4" />
            Your browser does not support embedded video.
          </video>
        </div>
      </div>
    </section>
    <section className="section home-about-section">
      <div className="container home-about-grid">
        <div className="home-about-copy">
          <span className="eyebrow">Get to know us</span>
          <h2>About Us</h2>
          <p>Rainbow Luxury Unisex Salon & Spa is a welcoming place in Jangareddygudem for hair, grooming, beauty and spa care.</p>
          <p>From everyday styling to a special occasion, we listen to what you want and help make each visit relaxed and personal.</p>
        </div>
        <img
          className="home-about-image"
          src={salonRoom}
          alt="Interior of Rainbow Luxury Unisex Salon & Spa, with styling chairs and mirrors"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
    <section className="section home-services-section">
      <div className="container">
        <SectionHeading eyebrow="Explore our menu" title="Services" text="Find the right hair, beauty and grooming services for you." />
        <div className="home-service-categories">
          <article className="home-service-category">
            <ServiceImagesCarousel slides={womenServiceSlides} label="women's services" />
            <div className="home-service-category-copy">
              <span className="eyebrow">Hair · Beauty · Spa</span>
              <h3>Women's Services</h3>
              <p>Explore haircuts, styling, colour, facials, waxing, threading, makeup and relaxing spa services.</p>
              <div className="home-service-links">
                <Link to="/services?category=women" className="text-link">Explore women's services <ArrowRight size={16} /></Link>
                <a href={womenServicesPoster} target="_blank" rel="noreferrer" className="text-link">View full women's menu <ArrowRight size={16} /></a>
              </div>
            </div>
          </article>
          <article className="home-service-category">
            <ServiceImagesCarousel slides={gentsServiceSlides} label="gents services" />
            <div className="home-service-category-copy">
              <span className="eyebrow">Hair · Beard · Grooming</span>
              <h3>Gents Services</h3>
              <p>Choose from haircuts, beard grooming, hair colour, facials, massage and other grooming services.</p>
              <div className="home-service-links">
                <Link to="/services?category=gents" className="text-link">Explore gents services <ArrowRight size={16} /></Link>
                <a href={gentsServicesPoster} target="_blank" rel="noreferrer" className="text-link">View full gents menu <ArrowRight size={16} /></a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
    <ServicesSection audience="women" />
    <ServicesSection audience="gents" />
    <section className="section home-gallery-section">
      <div className="container">
        <SectionHeading
          eyebrow="Our gallery"
          title="A look inside Rainbow"
          text="Explore our salon, spa spaces and the details that make every visit special."
        />
        <div className="home-gallery-grid" aria-label="Rainbow salon and spa photos">
          {homeGalleryItems.map(item => <figure className="home-gallery-item" key={item.id}>
            <div className="home-gallery-image-frame">
              <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
            </div>
            <figcaption>{item.title}</figcaption>
          </figure>)}
        </div>
        <div className="home-gallery-action">
          <Link className="home-gallery-view-all" to="/gallery">View full gallery <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
    <section className="section home-location-section">
      <div className="container">
        <SectionHeading eyebrow="Visit us" title="Find Rainbow on the map" text="Plan your visit to Rainbow Luxury Unisex Salon & Spa in Jangareddygudem." />
        <div className="home-location-grid">
          <div className="home-location-map">
            <iframe
              title="Rainbow Luxury Unisex Salon & Spa on Google Maps"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="home-location-details">
            <span className="eyebrow">Rainbow Luxury Unisex Salon & Spa</span>
            <h3>We look forward to welcoming you.</h3>
            <div className="home-location-address">
              <MapPin size={20} aria-hidden="true" />
              <p>Aswaraopeta Road, opposite HP Petrol Bunk,<br />Jangareddygudem, Andhra Pradesh 534447</p>
            </div>
            <div className="home-location-hours">
              <Clock size={18} aria-hidden="true" />
              <span>Open daily · 7:00 AM – 10:00 PM</span>
            </div>
            <a className="button home-location-directions" href={mapDirectionsUrl} target="_blank" rel="noreferrer">
              Open directions in Google Maps <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
    <section className="section hours-section"><div className="container hours-grid"><div><span className="eyebrow">Plan your visit</span><h2>Open every day,<br/>until 10:00 PM.</h2><p><Clock size={18}/> Monday – Sunday · 7:00 AM – 10:00 PM</p></div><div className="booking-panel"><h3>Ready for your next look?</h3><p>Send a request and the salon team will confirm through WhatsApp.</p><a className="button" href={whatsappUrl('Hello, I would like to book an appointment at Rainbow Luxury Salon & Spa.')} target="_blank" rel="noreferrer"><WhatsAppIcon size={18} className="whatsapp-brand-icon" />Request appointment</a></div></div></section>
  </>
}
