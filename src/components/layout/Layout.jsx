import { NavLink, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, Phone, MapPin, Clock, X } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { PHONE_NUMBER, whatsappUrl } from '../../utils/whatsapp'
import { InstagramIcon, WhatsAppIcon } from '../common/BrandIcons'
import galleryBanner from '../../assets/gallery-banner.webp'

const links = [
  ['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/gallery', 'Gallery'], ['/contact', 'Contact'], ['/booking', 'Slot Booking']
]

const pageMetadata = {
  '/': {
    title: 'Rainbow Luxury Unisex Salon & Spa | Jangareddygudem',
    description: 'Visit Rainbow Luxury Unisex Salon & Spa in Jangareddygudem for haircuts, styling, beauty treatments, makeup and relaxing spa services.',
  },
  '/about': {
    title: 'About Rainbow Luxury Unisex Salon & Spa | Jangareddygudem',
    description: 'Get to know Rainbow Luxury Unisex Salon & Spa, a welcoming local destination for hair, beauty and spa care in Jangareddygudem.',
  },
  '/services': {
    title: 'Salon, Beauty & Spa Services | Rainbow Jangareddygudem',
    description: 'Explore women’s and gents’ haircut, styling, grooming, beauty and spa services at Rainbow Luxury Unisex Salon & Spa in Jangareddygudem.',
  },
  '/gallery': {
    title: 'Salon & Spa Gallery | Rainbow Jangareddygudem',
    description: 'See the salon interiors, styling spaces, beauty products and spa experience at Rainbow Luxury Unisex Salon & Spa in Jangareddygudem.',
  },
  '/contact': {
    title: 'Contact & Location | Rainbow Salon Jangareddygudem',
    description: 'Find Rainbow Luxury Unisex Salon & Spa on Aswaraopeta Road, opposite HP Petrol Bunk, Jangareddygudem. Open daily from 7 AM to 10 PM.',
  },
  '/booking': {
    title: 'Request an Appointment | Rainbow Salon Jangareddygudem',
    description: 'Request a salon or spa appointment at Rainbow Luxury Unisex Salon & Spa in Jangareddygudem. The team will confirm your request on WhatsApp.',
  },
}

export default function Layout({ children }) {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  useEffect(() => { setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }, [location.pathname])
  useEffect(() => {
    const metadata = pageMetadata[location.pathname] || {
      title: 'Page Not Found | Rainbow Luxury Unisex Salon & Spa',
      description: 'The page you are looking for could not be found. Visit Rainbow Luxury Unisex Salon & Spa in Jangareddygudem.',
    }
    const imageUrl = new URL(galleryBanner, window.location.origin).href
    document.title = metadata.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', metadata.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', metadata.description)
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', imageUrl)
    document.querySelector('meta[property="og:image:alt"]')?.setAttribute('content', 'Rainbow Luxury Unisex Salon & Spa salon, beauty and spa services banner')
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', metadata.title)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', metadata.description)
    document.querySelector('meta[name="twitter:image"]')?.setAttribute('content', imageUrl)
  }, [location.pathname])
  return (
    <>
      <header className="header">
        <div className="nav-shell">
          <NavLink to="/" className="brand" aria-label="Rainbow Luxury home">
            <img className="brand-logo" src="/images/rainbow-logo.webp" alt="" fetchPriority="high" decoding="async" />
          </NavLink>
          <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
            {links.map(([to,label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
          </nav>
          <div className="nav-actions">
            <button className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
              {theme === 'light' ? <Moon size={18}/> : <Sun size={18}/>}
            </button>
            <a className="button nav-book" href={whatsappUrl('Hello, I would like to book an appointment at Rainbow Luxury Salon & Spa.')} target="_blank" rel="noreferrer"><WhatsAppIcon size={16} className="whatsapp-brand-icon" />Book now</a>
            <button className="icon-button menu-button" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand-column">
            <NavLink to="/" className="brand footer-brand" aria-label="Rainbow Luxury home">
              <img className="brand-logo footer-brand-logo" src="/images/rainbow-logo.webp" alt="" loading="lazy" decoding="async" />
            </NavLink>
            <p className="footer-brand-name">Rainbow Luxury Unisex Salon &amp; Spa</p>
            <p className="footer-tagline">Luxury hair, beauty &amp; spa experiences in Jangareddygudem.</p>
          </div>
          <section className="footer-location">
            <h3>Visit us</h3>
            <p><MapPin size={18} /><span>Aswaraopeta Road, opposite HP Petrol Bunk<br />Jangareddygudem, Andhra Pradesh 534447</span></p>
          </section>
          <section className="footer-contact">
            <h3>Contact</h3>
            <a className="footer-contact-link" href="tel:+919640737233"><Phone size={18} className="call-brand-icon" /><span>{PHONE_NUMBER}</span></a>
            <p className="footer-hours"><Clock size={18} /><span>Open daily · 7:00 AM – 10:00 PM</span></p>
            <a className="footer-contact-link" href="https://www.instagram.com/rainbow_unisex_salon_jrg?knvt=ZGQ5c2hyY25zeDE5" target="_blank" rel="noreferrer"><InstagramIcon size={18} className="instagram-brand-icon" /><span>Follow us on Instagram</span></a>
          </section>
        </div>
        <div className="footer-bottom container">
          <span>© {new Date().getFullYear()} Rainbow Luxury Unisex Salon & Spa</span>
          <span>Women-owned • LGBTQ+ friendly</span>
        </div>
      </footer>
      <a className="floating-call" href="tel:+919640737233" aria-label="Call Rainbow Luxury Salon & Spa at 09640 73733"><Phone size={24} /></a>
      <a className="floating-whatsapp" href={whatsappUrl('Hello, I would like to know more about Rainbow Luxury Salon & Spa.')} target="_blank" rel="noreferrer" aria-label="Contact us on WhatsApp"><WhatsAppIcon size={27} className="whatsapp-brand-icon" /><span>WhatsApp</span></a>
    </>
  )
}
